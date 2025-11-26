import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Booking from './pages/Booking';
import PortServices from './pages/PortServices'; 
import Fleet from './pages/Fleet';
import Tracking from './pages/Tracking';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import InternalDashboard from './pages/InternalDashboard';
import LiveDelivery from './pages/LiveDelivery';
import Settings from './pages/Settings';
import Support from './pages/Support';
import Profile from './pages/Profile';
import GenericPage from './pages/GenericPage';
import Gallery from './pages/Gallery';
import OurGuarantee from './pages/OurGuarantee';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import BookingDetails from './pages/BookingDetails';
import Careers from './pages/Careers';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/booking-details/:bookingId" element={<BookingDetails />} />
              <Route path="/reservations" element={<GenericPage type="reservations" />} />
              <Route path="/page/:slug" element={<GenericPage />} />
              <Route path="/port-services" element={<PortServices />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/guarantee" element={<OurGuarantee />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/internal-dashboard" element={<InternalDashboard />} />
              <Route path="/dashboard/live/:id" element={<LiveDelivery />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/support" element={<Support />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </AnimatePresence>
        </Layout>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;