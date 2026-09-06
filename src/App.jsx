import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
import { AdminProvider } from './context/AdminContext';
import { LangProvider } from './context/LangContext';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTop from './components/common/BackToTop';

// Pages
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import RoomDetailsPage from './pages/RoomDetails';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Booking from './pages/Booking';
import BookingSuccess from './pages/BookingSuccess';
import Profile from './pages/Profile';
import MarryMe from './pages/MarryMe';
import Facilities from './pages/Facilities';
import Restaurant from './pages/Restaurant';
import Reviews from './pages/Reviews';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import Reservations from './pages/admin/Reservations';
import AdminGuests from './pages/admin/AdminGuests';
import AdminRestaurant from './pages/admin/AdminRestaurant';
import AdminGallery from './pages/admin/AdminGallery';
import AdminSettings from './pages/admin/AdminSettings';
import AdminLogout from './pages/admin/AdminLogout';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const AppLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <div className="flex-1">
      <Routes>
        <Route path="/"                element={<Home />}           />
        <Route path="/rooms"           element={<Rooms />}          />
        <Route path="/rooms/:id"       element={<RoomDetailsPage />}/>
        <Route path="/facilities"      element={<Facilities />}     />
        <Route path="/restaurant"      element={<Restaurant />}     />
        <Route path="/reviews"         element={<Reviews />}        />
        <Route path="/gallery"         element={<Gallery />}        />
        <Route path="/about"           element={<About />}          />
        <Route path="/contact"         element={<Contact />}        />
        <Route path="/marry-me"        element={<MarryMe />}        />
        <Route path="/login"           element={<Login />}          />
        <Route path="/register"        element={<Register />}       />
        <Route path="/booking"         element={<Booking />}        />
        <Route path="/booking/success" element={<BookingSuccess />} />
        <Route path="/booking/:roomId" element={<Booking />}        />
        <Route path="/profile"         element={<Profile />}        />
        <Route path="*"                element={<NotFound />}       />
      </Routes>
    </div>
    <Footer />
    <BackToTop />
    <ScrollToTop />
  </div>
);

const App = () => (
  <BrowserRouter>
    <LangProvider>
      <AuthProvider>
        <BookingProvider>
          <AdminProvider>
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="reservations" element={<Reservations />} />
                <Route path="guests" element={<AdminGuests />} />
                <Route path="restaurant" element={<AdminRestaurant />} />
                <Route path="gallery" element={<AdminGallery />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="logout" element={<AdminLogout />} />
              </Route>

              {/* Public Routes */}
              <Route path="*" element={<AppLayout />} />
            </Routes>
          </AdminProvider>
        </BookingProvider>
      </AuthProvider>
    </LangProvider>
  </BrowserRouter>
);

export default App;
