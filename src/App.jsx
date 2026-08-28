import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';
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
import NotFound from './pages/NotFound';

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
        <Route path="/gallery"         element={<Gallery />}        />
        <Route path="/about"           element={<About />}          />
        <Route path="/contact"         element={<Contact />}        />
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
          <AppLayout />
        </BookingProvider>
      </AuthProvider>
    </LangProvider>
  </BrowserRouter>
);

export default App;
