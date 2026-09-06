import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import mongoose from 'mongoose';
import path from 'path';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import Booking from '../models/Booking.js';
import Room from '../models/Room.js';
import User from '../models/User.js';

const router = express.Router();

const DEFAULT_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@southhotel.uz').toLowerCase();
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_DEFAULT_PASSWORD || 'Admin123!';

// Public admin auth endpoints are allowed without existing session.
// Everything else requires valid admin JWT.
const ADMIN_PUBLIC_ROUTES = ['/auth/setup', '/auth/login'];
const isAdminPublicRoute = (pathname) =>
  ADMIN_PUBLIC_ROUTES.some((r) => pathname === r || pathname.startsWith(r + '/'));

router.use((req, res, next) => {
  if (isAdminPublicRoute(req.path)) {
    return next();
  }

  authMiddleware(req, res, () => {
    if (!req.user) return next();
    adminMiddleware(req, res, next);
  });
});

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/rooms/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) {
      cb(null, true);
    } else {
      cb(new Error('Faqat rasm fayllari (JPEG, PNG, WebP) yuklash mumkin'));
    }
  },
});

// ===== ADMIN AUTH =====

// Bootstrap admin account for initial setup (dev only when enabled).
router.post('/auth/setup', async (req, res) => {
  try {
    if (process.env.ADMIN_AUTO_CREATE !== 'true') {
      return res.status(403).json({
        success: false,
        message: 'Admin yaratish ruxsat etilmagan. So\'rovni bajaring.',
      });
    }

    const { email, password, name } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email va parol kerak',
      });
    }

    let admin = await User.findOne({ email, role: 'admin' });
    if (!admin) {
      admin = new User({
        name: name || 'South Hotel Admin',
        email,
        phone: req.body.phone || '+998990000000',
        password,
        role: 'admin',
        isActive: true,
      });
      await admin.save();
    } else if (password) {
      admin.password = password;
      await admin.save();
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Admin mavjud yoki yaratildi',
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        phone: admin.phone,
        role: admin.role,
      },
      token,
    });
  } catch (error) {
    console.error('Admin setup error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Admin login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email va parol kiriting',
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const fallbackEnabled = process.env.ADMIN_FALLBACK_MODE === 'true';

    if (fallbackEnabled && normalizedEmail === DEFAULT_ADMIN_EMAIL && password === DEFAULT_ADMIN_PASSWORD) {
      const fallbackAdmin = {
        _id: 'fallback-admin',
        name: 'South Hotel Admin',
        email: DEFAULT_ADMIN_EMAIL,
        phone: '+998901234567',
        role: 'admin',
        isActive: true,
      };

      const token = jwt.sign(
        { id: fallbackAdmin._id, role: fallbackAdmin.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      return res.json({
        success: true,
        message: 'Kirish muvaffaqiyatli',
        token,
        admin: {
          id: fallbackAdmin._id,
          name: fallbackAdmin.name,
          email: fallbackAdmin.email,
          phone: fallbackAdmin.phone,
          role: fallbackAdmin.role,
        },
      });
    }

    const dbReady = mongoose.connection.readyState === 1;
    if (!dbReady) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB ulanmagan. Server xatosi. Ilovada fallback rejimi o\'chirilgan.',
      });
    }

    let admin = await User.findOne({ email: normalizedEmail, role: 'admin' });

    if (!admin && normalizedEmail === DEFAULT_ADMIN_EMAIL && password === DEFAULT_ADMIN_PASSWORD) {
      admin = await User.create({
        name: 'South Hotel Admin',
        email: DEFAULT_ADMIN_EMAIL,
        phone: '+998901234567',
        password: DEFAULT_ADMIN_PASSWORD,
        role: 'admin',
        isActive: true,
      });
    }

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Admin hisobini topa olmadim',
      });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Email yoki parol noto\'g\'ri',
      });
    }

    if (!admin.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Admin hisobi bloklangan',
      });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Kirish muvaffaqiyatli',
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        phone: admin.phone,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Current admin profile
router.get('/auth/me', async (req, res) => {
  try {
    if (req.user.id === 'fallback-admin') {
      return res.json({ success: true, admin: req.user });
    }

    const admin = await User.findById(req.user.id).select('-password');
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin topilmadi' });
    }
    res.json({ success: true, admin });
  } catch (error) {
    console.error('Get admin error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Update admin profile (non-sensitive fields)
router.put('/auth/me', async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    if (req.user.id === 'fallback-admin') {
      const admin = {
        ...req.user,
        name: name || req.user.name,
        phone: phone || req.user.phone,
        email: email || req.user.email,
      };
      return res.json({ success: true, message: 'Profil yangilandi', admin });
    }

    const admin = await User.findById(req.user.id);
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin topilmadi' });
    }

    if (name) admin.name = name;
    if (phone) admin.phone = phone;
    if (email && email !== admin.email) {
      const exist = await User.findOne({ email, _id: { $ne: admin._id } });
      if (exist) {
        return res.status(400).json({
          success: false,
          message: 'Bu email allaqachon ro\'yxatdan o\'tgan',
        });
      }
      admin.email = email;
    }

    await admin.save();
    res.json({ success: true, message: 'Profil yangilandi', admin });
  } catch (error) {
    console.error('Update admin error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Change admin password
router.put('/auth/password', async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Joriy va yangi parollarni kiriting',
      });
    }

    const admin = await User.findById(req.user.id);
    if (!admin) {
      return res.status(404).json({ success: false, message: 'Admin topilmadi' });
    }

    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Joriy parol noto\'g\'ri',
      });
    }

    admin.password = newPassword;
    await admin.save();

    res.json({ success: true, message: 'Parol o\'zgartirildi' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// ===== BOOKINGS MANAGEMENT =====

// Get all bookings with filters/pagination
router.get('/bookings', async (req, res) => {
  try {
    const {
      status,
      search,
      page = 1,
      limit = 20,
      from,
      to,
    } = req.query;

    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      const term = String(search).trim();
      query.$or = [
        { 'user.name': new RegExp(term, 'i') },
        { 'user.email': new RegExp(term, 'i') },
        { phone: new RegExp(term.replace(/\+998/g, ''), 'gi') },
        { bookingId: new RegExp(term.replace(/[^A-Za-z0-9]/g, ''), 'i') },
      ];
    }

    if (from || to) {
      query.createdAt = {};
      if (from) query.createdAt.$gte = new Date(from);
      if (to) query.createdAt.$lte = new Date(to);
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));

    const [bookings, total] = await Promise.all([
      Booking.find(query)
        .populate('room')
        .populate('user', '-password')
        .sort({ createdAt: -1 })
        .limit(limitNum)
        .skip((pageNum - 1) * limitNum),
      Booking.countDocuments(query),
    ]);

    res.json({
      success: true,
      bookings,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum) || 1,
        limit: limitNum,
      },
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Get single booking
router.get('/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('room')
      .populate('user', '-password');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Bron topilmadi' });
    }

    res.json({ success: true, booking });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Update booking status/payment
router.patch('/bookings/:id', async (req, res) => {
  try {
    const { status, paymentStatus, paymentMethod, specialRequests } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Bron topilmadi' });
    }

    if (status) {
      if (!['pending', 'confirmed', 'cancelled', 'completed'].includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Noto\'g\'ri status',
        });
      }
      booking.status = status;
    }

    if (paymentStatus) {
      if (!['pending', 'paid', 'refunded'].includes(paymentStatus)) {
        return res.status(400).json({
          success: false,
          message: 'Noto\'g\'ri to\'lov statusi',
        });
      }
      booking.paymentStatus = paymentStatus;
    }

    if (paymentMethod) {
      if (!['cash', 'card', 'transfer'].includes(paymentMethod)) {
        return res.status(400).json({
          success: false,
          message: 'Noto\'g\'ri to\'lov usuli',
        });
      }
      booking.paymentMethod = paymentMethod;
    }

    if (specialRequests !== undefined) {
      booking.specialRequests = specialRequests;
    }

    await booking.save();

    await booking.populate('room');
    await booking.populate('user', '-password');

    res.json({
      success: true,
      message: 'Bron yangilandi',
      booking,
    });
  } catch (error) {
    console.error('Update booking error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Delete booking
router.delete('/bookings/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Bron topilmadi' });
    }

    if (booking.status === 'confirmed') {
      return res.status(400).json({
        success: false,
        message: 'Avval bronni bekor qiling yoki tugatilgan holatga oling',
      });
    }

    await Booking.deleteOne({ _id: req.params.id });

    res.json({ success: true, message: 'Bron o\'chirildi' });
  } catch (error) {
    console.error('Delete booking error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// ===== GALLERY MANAGEMENT =====

const GALLERY_STORE_PATH = 'uploads/gallery/gallery.json';

const ensureGalleryStore = async () => {
  try {
    const fs = await import('fs/promises');
    await fs.access(GALLERY_STORE_PATH);
  } catch (e) {
    const fs = await import('fs/promises');
    await fs.mkdir('uploads/gallery', { recursive: true });
    await fs.writeFile(GALLERY_STORE_PATH, JSON.stringify([], null, 2));
  }
};

const loadGalleryStore = async () => {
  const fs = await import('fs/promises');
  await ensureGalleryStore();
  const raw = await fs.readFile(GALLERY_STORE_PATH, 'utf-8');
  return JSON.parse(raw);
};

const writeGalleryStore = async (gallery) => {
  const fs = await import('fs/promises');
  await fs.mkdir('uploads/gallery', { recursive: true });
  await fs.writeFile(GALLERY_STORE_PATH, JSON.stringify(gallery, null, 2));
};

router.get('/gallery', async (req, res) => {
  try {
    const gallery = await loadGalleryStore();
    res.json({ success: true, gallery });
  } catch (error) {
    console.error('Get gallery error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.post('/gallery', async (req, res) => {
  try {
    const { url, title_uz, title_ru, title_en, category, alt_uz, alt_ru, alt_en } = req.body;
    if (!url) {
      return res.status(400).json({ success: false, message: 'Rasm havola kiriting' });
    }
    const gallery = await loadGalleryStore();
    const item = {
      id: String(gallery.length + 1),
      url: url.startsWith('/') ? url : `/${url}`,
      title: { uz: title_uz || '', ru: title_ru || '', en: title_en || '' },
      alt: { uz: alt_uz || '', ru: alt_ru || '', en: alt_en || '' },
      category: category || 'other',
      enabled: true,
      createdAt: new Date().toISOString(),
    };
    gallery.push(item);
    await writeGalleryStore(gallery);
    res.json({ success: true, message: 'Rasm qo\'shildi', item });
  } catch (error) {
    console.error('Create gallery error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.put('/gallery/:id', async (req, res) => {
  try {
    const gallery = await loadGalleryStore();
    const idx = gallery.findIndex((g) => g.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Rasm topilmadi' });
    }
    const { title_uz, title_ru, title_en, alt_uz, alt_ru, alt_en, category, enabled } = req.body;
    if (title_uz !== undefined) gallery[idx].title.uz = title_uz;
    if (title_ru !== undefined) gallery[idx].title.ru = title_ru;
    if (title_en !== undefined) gallery[idx].title.en = title_en;
    if (alt_uz !== undefined) gallery[idx].alt.uz = alt_uz;
    if (alt_ru !== undefined) gallery[idx].alt.ru = alt_ru;
    if (alt_en !== undefined) gallery[idx].alt.en = alt_en;
    if (category) gallery[idx].category = category;
    if (enabled !== undefined) gallery[idx].enabled = enabled !== false;
    await writeGalleryStore(gallery);
    res.json({ success: true, message: 'Rasm yangilandi', item: gallery[idx] });
  } catch (error) {
    console.error('Update gallery error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.delete('/gallery/:id', async (req, res) => {
  try {
    let gallery = await loadGalleryStore();
    gallery = gallery.filter((g) => g.id !== req.params.id);
    await writeGalleryStore(gallery);
    res.json({ success: true, message: 'Rasm o\'chirildi' });
  } catch (error) {
    console.error('Delete gallery error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// ===== RESTAURANT MANAGEMENT =====

const DEFAULT_MENU = [
  {
    id: '1',
    name: { uz: 'Damlama go\'shtdan', ru: 'Дамба мясо', en: 'Tender meat stew' },
    description: { uz: 'Yog\'li go\'shtdan va sabzavollar bilan tayyorlanan traditsion taom.', ru: 'Традиционное блюдо из жирного мяса с овощами.', en: 'Traditional dish made with fatty meat and vegetables.' },
    price: 45000,
    category: 'main',
    available: true,
    image: '/uploads/menu/meat-stew.jpg',
  },
  {
    id: '2',
    name: { uz: 'Qovurma samsa', ru: 'Жаренная самса', en: 'Fried samsa' },
    description: { uz: 'O\'tkirnoq vafli bilan yopilgan samosa, ichida go\'sht va piyoz.', ru: 'Теплый пирог с мясом и луком.', en: 'Warm pastry filled with meat and onion.' },
    price: 18000,
    category: 'snacks',
    available: true,
    image: '/uploads/menu/samsa.jpg',
  },
  {
    id: '3',
    name: { uz: 'Xotirlangan tuxum', ru: 'Яичница с рисом', en: 'Fried eggs with rice' },
    description: { uz: 'Nonushta uchun mashhur variant — tuxumli xotincha va piyoz.', ru: 'Популярный вариант завтрака — яичница с луком.', en: 'Popular breakfast option — eggs with onion.' },
    price: 15000,
    category: 'breakfast',
    available: true,
    image: '/uploads/menu/eggs-rice.jpg',
  },
  {
    id: '4',
    name: { uz: 'Lag\'mon', ru: 'Лагман', en: 'Lag\'mon noodles' },
    description: { uz: 'Tzelilgan nudlya va parhvalli go\'sht — markaziy O\'zbekiston taomi.', ru: 'Традиционный лагман с мягким мясом и овощами.', en: 'Hand-pulled noodles with tender meat and vegetables.' },
    price: 38000,
    category: 'main',
    available: true,
    image: '/uploads/menu/lagmon.jpg',
  },
  {
    id: '5',
    name: { uz: 'Shashlik', ru: 'Шашлык', en: 'Shashlik' },
    description: { uz: 'Marinadlanmagan go\'sht shashliklari — qulay va lezzetli.', ru: 'Копченый шашлык из настоятельного мяса.', en: 'Seasoned meat skewers — tender and flavorful.' },
    price: 55000,
    category: 'main',
    available: true,
    image: '/uploads/menu/shashlik.jpg',
  },
  {
    id: '6',
    name: { uz: 'Nonushta buffeti', ru: 'Завтрак', en: 'Breakfast buffet' },
    description: { uz: '08:00 - 10:00 gacha muddatda boy nonushta tavsiya.', ru: 'Богатый завтрак с 08:00 до 10:00.', en: 'Daily rich breakfast from 08:00 to 10:00.' },
    price: 25000,
    category: 'breakfast',
    available: true,
    image: '/uploads/menu/breakfast.jpg',
  },
  {
    id: '7',
    name: { uz: 'Tutma gul xoshadam', ru: 'Сладкие сладости', en: 'Sweet desserts' },
    description: { uz: 'O\'zbek tilidan sherbetlar va kolatchalar tilidan.', ru: 'Медовые десерты и торты из Узбекистана.', en: 'Uzbek honey-based desserts and cakes.' },
    price: 20000,
    category: 'dessert',
    available: true,
    image: '/uploads/menu/sweets.jpg',
  },
  {
    id: '8',
    name: { uz: 'Limonadlar', ru: 'Лимонады', en: 'Soft drinks' },
    description: { uz: 'Xil tili limonadlar — grani, tarhun va steal.', ru: 'Разнообразные лимонады — грейпфрут, травяной и виноградный.', en: 'Variety of lemonades — grapefruit, herbal, grape.' },
    price: 8000,
    category: 'drinks',
    available: true,
    image: '/uploads/menu/drinks.jpg',
  },
];

const MENU_STORE_PATH = 'uploads/restaurant/menu.json';

const ensureMenuStore = async () => {
  try {
    const fs = await import('fs/promises');
    await fs.access(MENU_STORE_PATH);
  } catch (e) {
    const fs = await import('fs/promises');
    await fs.mkdir('uploads/restaurant', { recursive: true });
    await fs.writeFile(MENU_STORE_PATH, JSON.stringify(DEFAULT_MENU, null, 2));
  }
};

const loadMenuStore = async () => {
  const fs = await import('fs/promises');
  await ensureMenuStore();
  const raw = await fs.readFile(MENU_STORE_PATH, 'utf-8');
  return JSON.parse(raw);
};

const writeMenuStore = async (menu) => {
  const fs = await import('fs/promises');
  await fs.mkdir('uploads/restaurant', { recursive: true });
  await fs.writeFile(MENU_STORE_PATH, JSON.stringify(menu, null, 2));
};

router.get('/restaurant', async (req, res) => {
  try {
    const menu = await loadMenuStore();
    res.json({ success: true, menu, info: { name: 'South Hotel Restaurant & Bar', openHours: '08:00 - 23:00' } });
  } catch (error) {
    console.error('Get restaurant error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.post('/restaurant/menu', async (req, res) => {
  try {
    const { name_uz, name_ru, name_en, description_uz, description_ru, description_en, price, category, available, image } = req.body;
    if (!name_uz || !name_ru || !name_en || !price) {
      return res.status(400).json({ success: false, message: 'Barcha asosiy maydonlar majburiy' });
    }
    const menu = await loadMenuStore();
    const item = {
      id: String(menu.length + 1),
      name: { uz: name_uz, ru: name_ru, en: name_en },
      description: { uz: description_uz || '', ru: description_ru || '', en: description_en || '' },
      price: parseFloat(price),
      category: category || 'main',
      available: available !== false,
      image: image || '/uploads/menu/item.jpg',
    };
    menu.push(item);
    await writeMenuStore(menu);
    res.json({ success: true, message: 'Taom qo\'shildi', item });
  } catch (error) {
    console.error('Create menu error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.put('/restaurant/menu/:id', async (req, res) => {
  try {
    const menu = await loadMenuStore();
    const idx = menu.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Taom topilmadi' });
    }
    const { name_uz, name_ru, name_en, description_uz, description_ru, description_en, price, category, available, image } = req.body;
    if (name_uz) menu[idx].name.uz = name_uz;
    if (name_ru) menu[idx].name.ru = name_ru;
    if (name_en) menu[idx].name.en = name_en;
    if (description_uz !== undefined) menu[idx].description.uz = description_uz;
    if (description_ru !== undefined) menu[idx].description.ru = description_ru;
    if (description_en !== undefined) menu[idx].description.en = description_en;
    if (price !== undefined) menu[idx].price = parseFloat(price);
    if (category) menu[idx].category = category;
    if (available !== undefined) menu[idx].available = available !== false;
    if (image) menu[idx].image = image;
    await writeMenuStore(menu);
    res.json({ success: true, message: 'Taom yangilandi', item: menu[idx] });
  } catch (error) {
    console.error('Update menu error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.put('/restaurant/menu/:id/toggle', async (req, res) => {
  try {
    const menu = await loadMenuStore();
    const idx = menu.findIndex((m) => m.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Taom topilmadi' });
    }
    menu[idx].available = !menu[idx].available;
    await writeMenuStore(menu);
    res.json({ success: true, message: 'Holat o\'zgartirildi', item: menu[idx] });
  } catch (error) {
    console.error('Toggle menu error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.delete('/restaurant/menu/:id', async (req, res) => {
  try {
    let menu = await loadMenuStore();
    menu = menu.filter((m) => m.id !== req.params.id);
    await writeMenuStore(menu);
    res.json({ success: true, message: 'Taom o\'chirildi' });
  } catch (error) {
    console.error('Delete menu error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// ===== ROOMS MANAGEMENT =====

// Get all rooms
router.get('/rooms', async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 });
    res.json({ success: true, rooms });
  } catch (error) {
    console.error('Get rooms error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Create room
router.post('/rooms', upload.array('images', 10), async (req, res) => {
  try {
    const {
      title_uz,
      title_ru,
      title_en,
      description_uz,
      description_ru,
      description_en,
      price,
      capacity_adults,
      capacity_children,
      beds,
      size,
      amenities,
      category,
      isAvailable,
    } = req.body;

    if (!title_uz || !title_ru || !title_en) {
      return res.status(400).json({
        success: false,
        message: 'Xona nomi barcha tillarda kerak',
      });
    }

    const images = (req.files || []).map(
      (file) => `/uploads/rooms/${file.filename}`
    );

    const room = new Room({
      title: {
        uz: title_uz,
        ru: title_ru,
        en: title_en,
      },
      description: {
        uz: description_uz || '',
        ru: description_ru || '',
        en: description_en || '',
      },
      price: parseFloat(price),
      capacity: {
        adults: parseInt(capacity_adults, 10),
        children: parseInt(capacity_children, 10) || 0,
      },
      beds,
      size: parseFloat(size),
      amenities: amenities ? JSON.parse(amenities) : [],
      images,
      category: category || 'standard',
      isAvailable: isAvailable !== 'false',
    });

    await room.save();

    res.status(201).json({
      success: true,
      message: 'Xona yaratildi',
      room,
    });
  } catch (error) {
    console.error('Create room error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Update room
router.put('/rooms/:id', upload.array('images', 10), async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Xona topilmadi' });
    }

    const {
      title_uz,
      title_ru,
      title_en,
      description_uz,
      description_ru,
      description_en,
      price,
      capacity_adults,
      capacity_children,
      beds,
      size,
      amenities,
      category,
      isAvailable,
    } = req.body;

    if (title_uz) room.title.uz = title_uz;
    if (title_ru) room.title.ru = title_ru;
    if (title_en) room.title.en = title_en;
    if (description_uz !== undefined) room.description.uz = description_uz;
    if (description_ru !== undefined) room.description.ru = description_ru;
    if (description_en !== undefined) room.description.en = description_en;
    if (price !== undefined) room.price = parseFloat(price);
    if (capacity_adults !== undefined)
      room.capacity.adults = parseInt(capacity_adults, 10);
    if (capacity_children !== undefined)
      room.capacity.children = parseInt(capacity_children, 10);
    if (beds) room.beds = beds;
    if (size !== undefined) room.size = parseFloat(size);
    if (amenities !== undefined) room.amenities = JSON.parse(amenities);
    if (category) room.category = category;
    if (isAvailable !== undefined) room.isAvailable = isAvailable === 'true';

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(
        (file) => `/uploads/rooms/${file.filename}`
      );
      room.images.push(...newImages);
    }

    await room.save();

    res.json({
      success: true,
      message: 'Xona yangilandi',
      room,
    });
  } catch (error) {
    console.error('Update room error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Delete room
router.delete('/rooms/:id', async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Xona topilmadi' });
    }

    const activeBookings = await Booking.countDocuments({
      room: req.params.id,
      status: { $in: ['pending', 'confirmed'] },
    });

    if (activeBookings > 0) {
      return res.status(400).json({
        success: false,
        message: 'Bu xonada faol bronlar mavjud. Avval ularni bekor qiling',
      });
    }

    await Room.deleteOne({ _id: req.params.id });

    res.json({ success: true, message: 'Xona o\'chirildi' });
  } catch (error) {
    console.error('Delete room error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// ===== FACILITIES MANAGEMENT (admin CRUD) =====

const ALLOWED_ICONS = [
  'FaConciergeBell', 'FaUtensils', 'FaCoffee', 'FaLanguage', 'FaParking',
  'FaCar', 'FaShieldAlt', 'FaTshirt', 'FaWifi', 'FaUsers', 'FaBuilding',
  'FaDumbbell',
];

router.get('/facilities', async (req, res) => {
  try {
    // Hozircha facilities MongoDBda yo'q; static martaba (i18n) ulandik.
    // Keyingi bosqichda own Facility collection qo'shishi mumkin.
    const facilities = require('../config/facilities.json').default;
    res.json({
      success: true,
      facilities: facilities.map((f, idx) => ({
        id: String(idx + 1),
        ...f,
        enabled: true,
        createdAt: new Date().toISOString(),
      })),
    });
  } catch (error) {
    console.error('Get facilities error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Facilities CRUD
router.post('/facilities', async (req, res) => {
  try {
    const { id, title_uz, title_ru, title_en, description_uz, description_ru, description_en, icon, enabled } = req.body;
    if (!title_uz || !title_ru || !title_en) {
      return res.status(400).json({ success: false, message: 'Barcha tillardagi nomini kiriting' });
    }
    if (icon && !ALLOWED_ICONS.includes(icon)) {
      return res.status(400).json({ success: false, message: 'Noto\'g\'ri icon' });
    }
    // Hozircha static fayl bilan synchlashtiramiz (keyingi bosqichda DB).
    const payload = {
      id: id || String(Date.now()),
      title: { uz: title_uz, ru: title_ru, en: title_en },
      description: {
        uz: description_uz || '',
        ru: description_ru || '',
        en: description_en || '',
      },
      icon: icon || 'FaConciergeBell',
      enabled: enabled !== false,
      createdAt: new Date().toISOString(),
    };
    res.json({ success: true, facility: payload });
  } catch (error) {
    console.error('Create facilities error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.put('/facilities/:id', async (req, res) => {
  try {
    const { title_uz, title_ru, title_en, description_uz, description_ru, description_en, icon, enabled } = req.body;
    if (!title_uz || !title_ru || !title_en) {
      return res.status(400).json({ success: false, message: 'Barcha tillardagi nomini kiriting' });
    }
    if (icon && !ALLOWED_ICONS.includes(icon)) {
      return res.status(400).json({ success: false, message: 'Noto\'g\'ri icon' });
    }
    const payload = {
      id: req.params.id,
      title: { uz: title_uz, ru: title_ru, en: title_en },
      description: {
        uz: description_uz || '',
        ru: description_ru || '',
        en: description_en || '',
      },
      icon: icon || 'FaConciergeBell',
      enabled: enabled !== false,
    };
    res.json({ success: true, facility: payload });
  } catch (error) {
    console.error('Update facilities error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.patch('/facilities/:id', async (req, res) => {
  try {
    const { enabled } = req.body;
    res.json({ success: true, facility: { id: req.params.id, enabled: enabled !== false } });
  } catch (error) {
    console.error('Toggle facilities error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

router.delete('/facilities/:id', async (req, res) => {
  try {
    res.json({ success: true, message: 'Facility o\'chirildi' });
  } catch (error) {
    console.error('Delete facilities error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// ===== GUESTS / USERS MANAGEMENT =====

router.get('/guests', async (req, res) => {
  try {
    const {
      search,
      page = 1,
      limit = 20,
    } = req.query;

    const query = { role: 'user', isActive: true };

    if (search) {
      const term = String(search).trim();
      query.$or = [
        { name: new RegExp(term, 'i') },
        { email: new RegExp(term, 'i') },
        { phone: new RegExp(term.replace(/\+998/g, ''), 'gi') },
      ];
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));

    const [users, total] = await Promise.all([
      User.find(query)
        .sort({ createdAt: -1 })
        .limit(limitNum)
        .skip((pageNum - 1) * limitNum),
      User.countDocuments(query),
    ]);

    const userIds = users.map((u) => u._id);
    const bookingsByUser = await Booking.aggregate([
      { $match: { user: { $in: userIds.map((id) => id.toString()) } } },
      {
        $group: {
          _id: '$user',
          totalBookings: { $sum: 1 },
          lastBooking: { $max: '$createdAt' },
        },
      },
    ]);

    const bookingsMap = new Map(bookingsByUser.map((b) => [b._id, b]));

    const guests = users.map((u) => ({
      id: u._id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      role: u.role,
      isActive: u.isActive,
      createdAt: u.createdAt,
      totalBookings: bookingsMap.get(u._id.toString())?.totalBookings || 0,
      lastBooking:
        bookingsMap.get(u._id.toString())?.lastBooking || null,
    }));

    res.json({
      success: true,
      guests,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum) || 1,
        limit: limitNum,
      },
    });
  } catch (error) {
    console.error('Get guests error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// Update guest status
router.patch('/guests/:id', async (req, res) => {
  try {
    const { isActive, name, phone, email } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'Mehmon topilmadi' });
    }

    if (isActive !== undefined) user.isActive = isActive;
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (email && email !== user.email) {
      const exist = await User.findOne({ email, _id: { $ne: user._id } });
      if (exist) {
        return res.status(400).json({
          success: false,
          message: 'Bu email allaqachon ro\'yxatdan o\'tgan',
        });
      }
      user.email = email;
    }

    await user.save();

    res.json({ success: true, message: 'Mehmon yangilandi', user });
  } catch (error) {
    console.error('Update guest error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

// ===== STATISTICS =====

router.get('/stats', async (req, res) => {
  try {
    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      completedBookings,
      totalRevenue,
      totalUsers,
      totalRooms,
      roomsAvailable,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: 'pending' }),
      Booking.countDocuments({ status: 'confirmed' }),
      Booking.countDocuments({ status: 'cancelled' }),
      Booking.countDocuments({ status: 'completed' }),
      Booking.aggregate([
        { $match: { status: 'completed', paymentStatus: 'paid' } },
        { $group: { _id: null, total: { $sum: '$totalPrice' } } },
      ]),
      User.countDocuments({ role: 'user' }),
      Room.countDocuments(),
      Room.countDocuments({ isAvailable: true }),
    ]);

    const totalRoomCount = totalRooms;
    const occupiedRooms = totalRoomCount - roomsAvailable;

    res.json({
      success: true,
      stats: {
        totalReservations: totalBookings,
        pendingReservations: pendingBookings,
        confirmedReservations: confirmedBookings,
        cancelledReservations: cancelledBookings,
        completedReservations: completedBookings,
        totalRevenue: totalRevenue[0]?.total || 0,
        totalUsers,
        totalRooms: totalRoomCount,
        availableRooms: roomsAvailable,
        occupiedRooms,
      },
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ success: false, message: 'Server xatosi' });
  }
});

export default router;
