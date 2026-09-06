# South Hotel - To'liq O'rnatish Qo'llanmasi

## ✅ Bajarilgan Ishlar

### 1. Frontend
- ✅ Galereya to'ldirildi (38 ta lokal rasm)
- ✅ Rang sxemasi tuzatildi (Ko'k → Qora + Gold)
- ✅ Hero swiper background tuzatildi
- ✅ Reviews sahifasi layout tuzatildi
- ✅ Karta (Google Maps) to'g'rilandi + fullscreen knopka
- ✅ Telegram integratsiya tayyorlandi
- ✅ Header textlar tuzatildi
- ✅ Booking search form dizayni yangilandi

### 2. Backend API (Yangi Yaratildi)
- ✅ User authentication (Register/Login)
- ✅ Telefon raqam validatsiyasi (+998XXXXXXXXX)
- ✅ Booking yaratish
- ✅ Telegram Bot integratsiyasi
- ✅ Admin API (bronlar, xonalar CRUD)
- ✅ MongoDB models (User, Room, Booking)

## 📦 O'rnatish

### 1. MongoDB O'rnatish
```bash
# Windows uchun:
# https://www.mongodb.com/try/download/community dan yuklab oling
# Yoki Chocolatey orqali:
choco install mongodb

# MongoDB ni ishga tushiring:
mongod
```

### 2. Backend O'rnatish
```bash
cd server
npm install

# .env faylni yarating:
cp .env.example .env

# .env faylni tahrirlang va quyidagilarni kiriting:
# - MONGODB_URI
# - JWT_SECRET
# - TELEGRAM_BOT_TOKEN (BotFather dan)
# - TELEGRAM_CHAT_ID (@SouthHotelTashkent)

# Serverni ishga tushiring:
npm run dev
```

### 3. Telegram Bot Sozlash

1. **Bot yaratish:**
   - Telegram da @BotFather ni oching
   - `/newbot` buyrug'ini yuboring
   - Bot nomini kiriting: `South Hotel Bot`
   - Username kiriting: `southhotel_bot`
   - Token ni nusxalang va `.env` ga qo'ying

2. **Kanal yaratish:**
   - Telegram da yangi kanal yarating: `South Hotel Tashkent`
   - Kanal username: `@SouthHotelTashkent`
   - Bot ni kanalga admin qiling

3. **Tekshirish:**
   - Bron qiling
   - Telegram kanalda xabar kelishi kerak

### 4. Frontend O'rnatish
```bash
# Ildiz papkada:
npm install

# .env faylni tahrirlang:
VITE_TELEGRAM_BOT_TOKEN=your_bot_token
VITE_TELEGRAM_CHAT_ID=@SouthHotelTashkent
VITE_API_URL=http://localhost:3000/api

# Ishga tushiring:
npm run dev
```

## 🔧 Telefon Raqam Formati

Barcha telefon raqamlar **O'zbekiston formati**da bo'lishi kerak:

✅ To'g'ri: `+998901234567`
❌ Noto'g'ri: `998901234567`, `+7 900 123 45 67`, `901234567`

## 🎯 API Endpoints

### Auth
- `POST /api/auth/register` - Ro'yxatdan o'tish
- `POST /api/auth/login` - Kirish
- `GET /api/auth/me` - Joriy foydalanuvchi

### Bookings
- `POST /api/bookings` - Bron qilish (Telegram ga yuboriladi)
- `GET /api/bookings/my-bookings` - Mening bronlarim
- `GET /api/bookings/:id` - Bron ma'lumotlari
- `PATCH /api/bookings/:id/cancel` - Bekor qilish

### Admin
- `GET /api/admin/bookings` - Barcha bronlar
- `PATCH /api/admin/bookings/:id` - Bron statusini o'zgartirish
- `GET /api/admin/rooms` - Barcha xonalar
- `POST /api/admin/rooms` - Yangi xona yaratish (rasm yuklash bilan)
- `PUT /api/admin/rooms/:id` - Xonani tahrirlash
- `DELETE /api/admin/rooms/:id` - Xonani o'chirish
- `GET /api/admin/stats` - Statistika

## 📸 Admin - Yangi Xona Qo'shish

Admin panel orqali yangi xona qo'shish:

```javascript
// Form data
{
  title_uz: "Deluxe Xona",
  title_ru: "Делюкс Номер",
  title_en: "Deluxe Room",
  description_uz: "Keng va zamonaviy xona",
  description_ru: "Просторный и современный номер",
  description_en: "Spacious and modern room",
  price: 500000,
  capacity_adults: 2,
  capacity_children: 1,
  beds: "1 King",
  size: 35,
  amenities: ["wifi", "tv", "minibar", "ac"],
  category: "deluxe",
  images: [File, File, File] // multipart/form-data
}
```

## 🎨 Dizayn Xususiyatlari

- **Asosiy ranglar:**
  - Background: `#1a1a2e` (qora)
  - Gold accent: `#fdc500`
  - Booking button: `#87CEEB` (och havo)

- **Telegram xabar formati:**
  - Bron ID
  - Xona ma'lumotlari
  - Mijoz ma'lumotlari
  - Sanalar va narx
  - Maxsus so'rovlar

## 🚀 Keyingi Qadamlar (Tavsiya)

1. **Admin Panel Frontend** yaratish
2. **To'lov tizimi** qo'shish (Click, Payme)
3. **Email xabarnomalar**
4. **Xona kalendari** (band kunlarni ko'rsatish)
5. **Statistika dashboard**
6. **PDF chek** generatsiya qilish

## ❓ Savol-Javoblar

**Q: Telegram bot ishlamayapti?**
A: `.env` faylda `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` to'g'ri kiritilganini tekshiring.

**Q: MongoDB ulanmayapti?**
A: `mongod` servisi ishga tushgan ekanligini tekshiring.

**Q: Telefon raqam noto'g'ri format xatosi?**
A: Faqat `+998XXXXXXXXX` formatida kiriting.

**Q: Admin panel qayerda?**
A: Frontend admin panel hali yaratilmagan. Backend API tayyor, frontend qismini yaratish kerak.

## 📞 Aloqa

Muammolar yoki savollar bo'lsa, issue oching yoki pull request yuboring.
