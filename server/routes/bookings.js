import express from 'express';
import { body, validationResult } from 'express-validator';
import TelegramBot from 'node-telegram-bot-api';
import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import User from '../models/User.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Initialize Telegram Bot
const bot = process.env.TELEGRAM_BOT_TOKEN
  ? new TelegramBot(process.env.TELEGRAM_BOT_TOKEN)
  : null;

// Validation
const bookingValidation = [
  body('roomId').notEmpty().withMessage('Xona ID majburiy'),
  body('checkIn').isISO8601().withMessage('Kirish sanasi noto\'g\'ri'),
  body('checkOut').isISO8601().withMessage('Chiqish sanasi noto\'g\'ri'),
  body('phone')
    .matches(/^\+998\d{9}$/)
    .withMessage('Telefon +998XXXXXXXXX formatida'),
];

// Send Telegram notification
async function sendTelegramNotification(booking, room, user) {
  if (!bot || !process.env.TELEGRAM_CHAT_ID) {
    console.warn('Telegram bot not configured');
    return false;
  }

  try {
    const message = `
🏨 *YANGI BRON QILISH*

📋 *Bron ID:* ${booking.bookingId}

🛏 *Xona:* ${room.title.uz}
💰 *Narx:* ${booking.totalPrice.toLocaleString()} so'm
⭐️ *Kechalar:* ${booking.nights} kecha

📅 *Kirish:* ${new Date(booking.checkIn).toLocaleDateString('uz-UZ')}
📅 *Chiqish:* ${new Date(booking.checkOut).toLocaleDateString('uz-UZ')}

👥 *Mehmonlar:* ${booking.guests.adults} kattalar${
      booking.guests.children > 0 ? `, ${booking.guests.children} bolalar` : ''
    }

👤 *Mijoz:*
Ism: ${user.name}
Tel: ${booking.phone}
Email: ${user.email}

${booking.specialRequests ? `📝 *Maxsus so'rovlar:*\n${booking.specialRequests}` : ''}

✅ *Status:* Yangi bron
    `.trim();

    await bot.sendMessage(process.env.TELEGRAM_CHAT_ID, message, {
      parse_mode: 'Markdown',
    });

    return true;
  } catch (error) {
    console.error('Telegram notification error:', error);
    return false;
  }
}

// Create booking (Allow guests without login)
router.post('/', bookingValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { roomId, checkIn, checkOut, guests, phone, specialRequests, guestInfo } = req.body;

    // Get user from token or create guest user
    let userId = req.user?.id;
    
    if (!userId) {
      // Guest user - temporary user yaratamiz
      const User = (await import('../models/User.js')).default;
      const guestUser = new User({
        name: guestInfo?.name || 'Guest User',
        email: guestInfo?.email || `guest${Date.now()}@temp.com`,
        phone: phone,
        password: 'temp-password-' + Date.now(),
        role: 'user',
      });
      await guestUser.save();
      userId = guestUser._id;
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkInDate < today) {
      return res.status(400).json({
        success: false,
        message: 'Kirish sanasi bugundan katta bo\'lishi kerak',
      });
    }

    if (checkOutDate <= checkInDate) {
      return res.status(400).json({
        success: false,
        message: 'Chiqish sanasi kirish sanasidan katta bo\'lishi kerak',
      });
    }

    // Find room
    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Xona topilmadi' });
    }

    if (!room.isAvailable) {
      return res.status(400).json({ success: false, message: 'Xona mavjud emas' });
    }

    // Calculate nights and price
    const nights = Math.ceil(
      (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)
    );
    const totalPrice = room.price * nights;

    // Create booking
    const booking = new Booking({
      user: userId,
      room: roomId,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      nights,
      guests: {
        adults: guests.adults || 1,
        children: guests.children || 0,
      },
      totalPrice,
      phone,
      specialRequests: specialRequests || '',
    });

    await booking.save();

    // Get user for telegram notification
    const user = await User.findById(userId);

    // Send Telegram notification
    const notified = await sendTelegramNotification(
      booking,
      room,
      user
    );
    if (notified) {
      booking.telegramNotified = true;
      await booking.save();
    }

    // Populate room and user details
    await booking.populate('room');
    await booking.populate('user', '-password');

    res.status(201).json({
      success: true,
      message: 'Bron muvaffaqiyatli yaratildi',
      booking,
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi: ' + error.message });
  }
});

// Get user bookings
router.get('/my-bookings', authMiddleware, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('room')
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Get booking by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('room')
      .populate('user', '-password');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Bron topilmadi' });
    }

    // Check if user owns the booking or is admin
    if (
      booking.user._id.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ success: false, message: 'Ruxsat berilmagan' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Cancel booking
router.patch('/:id/cancel', authMiddleware, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Bron topilmadi' });
    }

    if (booking.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Ruxsat berilmagan' });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Bron allaqachon bekor qilingan',
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ success: true, message: 'Bron bekor qilindi', booking });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

export default router;
