# SARYO — Frontend / UI Developer

## Role

Saryo is the **UI/Frontend developer** responsible for the entire visual layer of the Grand Hotel Saryo website.

---

## Responsibilities

### Pages & Sections

- **Navbar** — desktop navigation, sticky scroll behavior, logo, auth buttons
- **Mobile Menu** — animated slide-in panel with nav links and auth actions
- **Footer** — hotel info, quick links, services, contact info, social links
- **Home Page** — full landing page composition
- **Hero** — full-screen hero with background image, headline, CTAs, stats
- **Booking Search UI** — check-in, check-out, guests, search button
- **Featured Rooms** — grid of room cards for homepage
- **Services** — service cards with icons and descriptions
- **About Hotel** — hotel story, images, highlights
- **Testimonials** — carousel with ratings, avatars, comments
- **Gallery Preview** — image grid with hover effects for homepage
- **Rooms Page** — page header, filter/sort UI, room grid
- **Room Cards** — image, name, price, capacity, rating, CTA
- **Room Details Page** — image gallery, room info, amenities, booking sidebar
- **Gallery Page** — full gallery with lightbox/modal, categories
- **About Page** — full about page with story, stats, team, CTA
- **Contact Page** — contact form UI, address, phone, email, map section
- **NotFound Page** — 404 page with CTA to go home

### Design System

- **index.css** — CSS custom properties, animations, utility classes
- **Typography** — Playfair Display (headings), Inter (body)
- **Color palette** — dark neutral primary, gold accent, warm surfaces
- **Animations** — fade, slide, scale, hover, float, shimmer
- **Glass effects** — frosted glass backgrounds
- **Responsive design** — all breakpoints from 320px to 1440px+

### Reusable UI Components

- **Button** — primary, secondary, outline, ghost, danger variants
- **Input** — with labels, icons, password toggle, error states
- **Modal** — overlay + content with close button
- **Loader** — spinner, skeleton, page loader, card skeleton
- **EmptyState** — icon, title, description, action button

---

## Owned Files

```
src/components/common/      — Button, Input, Modal, Loader, EmptyState
src/components/layout/       — Navbar, MobileMenu, Footer
src/components/home/         — Hero, BookingSearch, FeaturedRooms, Services, AboutHotel, GalleryPreview, Testimonials
src/components/rooms/        — RoomCard, RoomDetails, RoomFilters, RoomAmenities
src/pages/Home.jsx
src/pages/Rooms.jsx
src/pages/RoomDetails.jsx
src/pages/Gallery.jsx
src/pages/About.jsx
src/pages/Contact.jsx
src/pages/NotFound.jsx
src/index.css
src/data/services.js
src/data/testimonials.js
src/data/gallery.js
public/
```

---

## DO NOT Modify

Unless coordinating with Nur:

- `src/context/AuthContext.jsx`
- `src/context/BookingContext.jsx`
- `src/hooks/useAuth.js`
- `src/hooks/useBooking.js`
- `src/utils/validation.js`
- `src/utils/dateUtils.js`
- `src/utils/formatPrice.js`
- `src/components/auth/`
- `src/components/booking/`
- `src/pages/Login.jsx`
- `src/pages/Register.jsx`
- `src/pages/Booking.jsx`
- `src/pages/BookingSuccess.jsx`
- `src/pages/Profile.jsx`

---

## UI Quality Standards

### The website MUST be:

- **Premium** — looks like a real luxury hotel website
- **Elegant** — refined typography, spacing, color palette
- **Modern** — glass effects, subtle animations, dark theme
- **Clean** — no clutter, strong visual hierarchy
- **Responsive** — works perfectly at all breakpoints
- **Fast** — no unnecessary animations, optimized images
- **Accessible** — semantic HTML, proper labels, focus states

### AVOID:

- Excessive gradients or random color combinations
- Huge unnecessary animations that distract users
- Clutter or poor spacing
- Generic "template" appearance
- Broken layout at any screen size
- Missing hover/focus states
- Hard-coded text sizes (use design system)

---

## Git Workflow

```bash
# Create branch
git checkout -b saryo

# Commit convention
git commit -m "feat(ui): description"
git commit -m "style(ui): description"
git commit -m "fix(ui): description"

# Push
git push -u origin saryo
```

---

## Responsive Breakpoints

Test at these widths:

| Width | Device |
|---|---|
| 320px | Small mobile |
| 375px | iPhone SE |
| 425px | Large mobile |
| 768px | Tablet |
| 1024px | Small desktop |
| 1280px | Desktop |
| 1440px+ | Large desktop |

No horizontal overflow, no broken images, no overlapping text, no unusable buttons.
