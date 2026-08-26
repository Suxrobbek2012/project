# NUR — Functionality / Logic Developer

## Role

Nur is the **functionality/logic developer** responsible for all authentication, booking, data management, validation, and state logic.

---

## Responsibilities

### Authentication

- **Register** — form with name, email, phone, password, confirmPassword
- **Login** — form with email, password
- **Logout** — clear auth state, remove from localStorage
- **Auth State** — persist user session via localStorage
- **Protected Routes** — redirect unauthenticated users to login
- **AuthContext** — user, isAuthenticated, login(), register(), logout(), updateProfile()

### Booking

- **Room Search Logic** — filter rooms by dates, guests, type, price
- **Room Filters** — type, price range, capacity
- **Room Sorting** — price low→high, price high→low, rating, size
- **Date Selection** — check-in/check-out with validation
- **Guest Selector** — adults, children with +/- controls, capacity limits
- **Booking State** — selected room, dates, guests, special requests
- **Booking Calculation** — nights × price + extra guest fees
- **Booking Form** — multi-step form with progress indicator
- **Booking Confirmation** — save booking, generate booking ID
- **BookingContext** — booking state, setRoom(), setDates(), setGuests(), confirmBooking()

### User

- **Profile Page** — user info, upcoming bookings, past bookings, booking status
- **Booking History** — list of all user bookings with status badges
- **Cancel Booking** — change booking status to cancelled

### Validation

- **Email validation** — regex pattern
- **Phone validation** — regex pattern
- **Password validation** — minimum 6 characters
- **Name validation** — minimum 2 characters
- **Booking validation** — dates, guests, room selection
- **Payment validation** — card number, holder, expiry, CVV
- **Login form validation** — email + password required
- **Register form validation** — all fields + password confirmation

### State Management

- **Loading states** — spinners during async operations
- **Error states** — human-readable error messages
- **Empty states** — "no rooms found", "no bookings", etc.
- **Success states** — booking confirmed, login successful

---

## Owned Files

```
src/context/AuthContext.jsx
src/context/BookingContext.jsx
src/hooks/useAuth.js
src/hooks/useBooking.js
src/utils/validation.js
src/utils/dateUtils.js
src/utils/formatPrice.js
src/components/auth/ProtectedRoute.jsx
src/components/booking/BookingForm.jsx
src/components/booking/BookingSummary.jsx
src/components/booking/DateSelector.jsx
src/components/booking/GuestSelector.jsx
src/components/booking/PaymentForm.jsx
src/pages/Login.jsx
src/pages/Register.jsx
src/pages/Booking.jsx
src/pages/BookingSuccess.jsx
src/pages/Profile.jsx
src/data/rooms.js
```

---

## DO NOT Modify

Unless coordinating with Saryo:

- `src/components/common/` — Button, Input, Modal, Loader, EmptyState
- `src/components/layout/` — Navbar, MobileMenu, Footer
- `src/components/home/` — Hero, BookingSearch, FeaturedRooms, Services, etc.
- `src/components/rooms/` — RoomCard, RoomDetails, RoomFilters, RoomAmenities
- `src/pages/Home.jsx`
- `src/pages/Gallery.jsx`
- `src/pages/About.jsx`
- `src/pages/Contact.jsx`
- `src/index.css`
- `public/`

---

## Data Architecture

### Auth (localStorage)

```
hotel_user   → current logged-in user (JSON)
hotel_users  → array of all registered users (JSON)
```

### Bookings (localStorage)

```
hotel_bookings → array of all bookings (JSON)
```

### Booking Object Structure

```js
{
  id: "BK-1234567890",
  userId: 123,
  roomId: 2,
  roomName: "Deluxe Xona",
  roomImage: "https://...",
  checkIn: "2024-12-20",
  checkOut: "2024-12-23",
  adults: 2,
  children: 0,
  nights: 3,
  totalPrice: 660,
  specialRequests: "",
  status: "confirmed", // confirmed | pending | cancelled | completed
  createdAt: "2024-12-15T10:30:00.000Z",
  paymentMethod: "**** 1234"
}
```

### Booking Statuses

| Status | Meaning |
|---|---|
| `confirmed` | Booking is active and confirmed |
| `pending` | Booking is being processed |
| `cancelled` | Booking was cancelled by user |
| `completed` | Stay has been completed |

---

## Validation Rules

| Field | Rule |
|---|---|
| Name | Required, min 2 characters |
| Email | Required, valid email format |
| Phone | Required, 9-15 digits |
| Password | Required, min 6 characters |
| Confirm Password | Must match password |
| Check-in | Required, not in the past |
| Check-out | Required, after check-in |
| Guests | At least 1 adult |
| Card Number | 16 digits |
| Card Holder | Required, min 2 characters |
| Expiry | MM/YY format |
| CVV | 3-4 digits |

---

## Git Workflow

```bash
# Create branch
git checkout -b nur

# Commit convention
git commit -m "feat(auth): description"
git commit -m "feat(booking): description"
git commit -m "fix(validation): description"

# Push
git push -u origin nur
```

---

## Error Handling

Every user-facing operation must handle:

1. **Loading** — show spinner or skeleton
2. **Success** — show confirmation or redirect
3. **Error** — show human-readable error message
4. **Empty** — show empty state with helpful message

Never leave a broken UI. Never show raw error objects to users.
