# South Hotel Backend API

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Create `.env` file
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/south-hotel
JWT_SECRET=your-super-secret-jwt-key
TELEGRAM_BOT_TOKEN=your_bot_token_from_botfather
TELEGRAM_CHAT_ID=@SouthHotelTashkent
FRONTEND_URL=http://localhost:5173
```

### 3. Install MongoDB
Download and install MongoDB from https://www.mongodb.com/try/download/community

### 4. Get Telegram Bot Token
1. Open Telegram and search for @BotFather
2. Send `/newbot` command
3. Follow instructions to create your bot
4. Copy the token and paste in `.env`
5. Add your bot to @SouthHotelTashkent channel as admin

### 5. Run Server
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Auth
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login
- GET `/api/auth/me` - Get current user

### Bookings
- POST `/api/bookings` - Create booking (sends to Telegram)
- GET `/api/bookings/my-bookings` - Get user bookings
- GET `/api/bookings/:id` - Get booking by ID
- PATCH `/api/bookings/:id/cancel` - Cancel booking

### Admin (Next Steps)
- GET `/api/admin/bookings` - Get all bookings
- PATCH `/api/admin/bookings/:id` - Update booking status
- POST `/api/admin/rooms` - Create new room
- PUT `/api/admin/rooms/:id` - Update room
- DELETE `/api/admin/rooms/:id` - Delete room

## Features Completed
✅ User registration with phone validation (+998XXXXXXXXX)
✅ User login with JWT authentication
✅ Create bookings
✅ Telegram notification on new booking
✅ View user bookings
✅ Cancel bookings
✅ Gallery images fixed (38 local images)

## Next Steps (To Complete)
1. Create admin routes (rooms CRUD, booking management)
2. Create admin panel frontend
3. Add image upload for rooms (multer)
4. Add payment integration
5. Add booking calendar/availability check
6. Add email notifications

## Phone Number Format
All phone numbers must be in format: `+998XXXXXXXXX`
Example: `+998901234567`
