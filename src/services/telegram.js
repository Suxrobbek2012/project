// Telegram Bot API Service
const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

/**
 * Send booking notification to Telegram
 * @param {Object} booking - Booking details
 * @returns {Promise<Object>} Response from Telegram API
 */
export const sendBookingToTelegram = async (booking) => {
  try {
    const {
      bookingId,
      room,
      checkIn,
      checkOut,
      nights,
      adults,
      children,
      totalPrice,
      user,
      phone,
      specialRequests,
    } = booking;

    // Format message
    const message = `
🏨 *YANGI BRON QILISH*

📋 *Bron ID:* ${bookingId}

🛏 *Xona:* ${room.title}
💰 *Narx:* ${totalPrice.toLocaleString()} so'm
⭐️ *Kechalar:* ${nights} kecha

📅 *Kirish:* ${new Date(checkIn).toLocaleDateString('uz-UZ', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    })}
📅 *Chiqish:* ${new Date(checkOut).toLocaleDateString('uz-UZ', { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    })}

👥 *Mehmonlar:* ${adults} kattalar${children > 0 ? `, ${children} bolalar` : ''}

👤 *Mijoz:*
Ism: ${user.name}
Tel: ${phone}
Email: ${user.email || 'Ko\'rsatilmagan'}

${specialRequests ? `📝 *Maxsus so'rovlar:*\n${specialRequests}` : ''}

✅ *Status:* Yangi bron
    `.trim();

    // Send to Telegram
    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'Markdown',
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Telegram API error');
    }

    return await response.json();
  } catch (error) {
    console.error('Telegram notification error:', error);
    // Don't throw - booking should succeed even if notification fails
    return { success: false, error: error.message };
  }
};

/**
 * Send payment confirmation to Telegram
 */
export const sendPaymentConfirmation = async (booking, paymentDetails) => {
  try {
    const message = `
💳 *TO'LOV TASDIQLANDI*

📋 *Bron ID:* ${booking.bookingId}
💰 *Summa:* ${booking.totalPrice.toLocaleString()} so'm
📱 *To'lov turi:* ${paymentDetails.method}

✅ *To'landi*
    `.trim();

    const response = await fetch(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'Markdown',
        }),
      }
    );

    return await response.json();
  } catch (error) {
    console.error('Telegram payment notification error:', error);
    return { success: false, error: error.message };
  }
};
