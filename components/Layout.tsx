



import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Truck, Menu, X, ChevronRight, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, LayoutDashboard, LogOut, Anchor, User, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { ChatBot } from './ChatBot';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const isAuthPage = location.pathname === '/login';
  const isInternalDashboard = location.pathname === '/internal-dashboard';

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  if (isAuthPage) {
    return <>{children}</>;
  }

  // Hide standard layout for the immersive internal dashboard
  if (isInternalDashboard) {
    return <>{children}</>;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Port Services', path: '/port-services' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Track', path: '/tracking' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      
      {/* --- NEW Top Navigation Bar --- */}
      <header 
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/80 backdrop-blur-lg shadow-sm py-3"
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-orange-600 text-white p-2 rounded-xl transition-transform duration-300 group-hover:-rotate-12">
                <Truck size={24} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900">
                DBD<span className="text-orange-600">GO</span>
              </span>
            </Link>

            {/* Desktop Navigation (Centered) */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className={`text-sm font-bold transition-colors hover:text-orange-600 flex items-center gap-1.5 ${
                    location.pathname === link.path ? 'text-orange-600' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-2">
                  <Link to="/dashboard" className="flex items-center gap-3 bg-slate-100 hover:bg-slate-200 transition-colors px-4 py-2 rounded-full">
                      <User size={18} className="text-slate-600" />
                      <span className="text-sm font-bold text-slate-800">{user.name}</span>
                  </Link>
                  <button onClick={handleLogout} title="Sign Out" className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                      <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="text-sm font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-5 py-2.5 rounded-xl transition-colors">
                  Sign In
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* --- Mobile Menu Overlay --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6 pb-10">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className={`text-2xl font-bold border-b border-slate-100 pb-4 flex items-center gap-3 ${
                    link.name === 'Port Services' ? 'text-blue-800' : 'text-slate-900'
                  }`}
                >
                  {link.name === 'Port Services' && <Anchor className="text-blue-600" />}
                  {link.name === 'Gallery' && <Camera className="text-purple-600" />}
                  {link.name}
                </Link>
              ))}
              <div className="mt-4 space-y-4">
                {user ? (
                   <>
                      <Link to="/dashboard" className="w-full bg-slate-100 p-4 rounded-xl flex items-center gap-3 font-bold text-slate-900">
                        <LayoutDashboard size={20} /> Dashboard
                      </Link>
                      <button onClick={handleLogout} className="w-full bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 font-bold">
                        <LogOut size={20} /> Sign Out
                      </button>
                   </>
                ) : (
                   <>
                      <Link to="/login" className="block w-full bg-slate-100 text-center py-4 rounded-xl font-bold text-slate-900">
                        Sign In
                      </Link>
                      <Link to="/booking" className="block w-full bg-orange-600 text-center py-4 rounded-xl font-bold text-white">
                        Book Now
                      </Link>
                   </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Main Content --- */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* --- Global AI Chat Bot --- */}
      <ChatBot />

      {/* --- New Premium Glassmorphism Footer --- */}
      <footer className="relative pt-32 pb-12 overflow-hidden bg-[#050505]">
          {/* Ambient Background Glows */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
          
          {/* Glass Container */}
          <div className="relative z-10 mx-4 sm:mx-8 lg:mx-auto max-w-7xl bg-white/[0.03] backdrop-blur-2xl border border-white/5 rounded-[3rem] p-12 lg:p-16 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20">
                  
                  {/* Column 1: Brand */}
                  <div className="space-y-6">
                      <Link to="/" className="flex items-center gap-3 group w-fit">
                          <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-3 rounded-2xl shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform duration-500">
                              <Truck size={28} strokeWidth={2} />
                          </div>
                          <div>
                              <span className="text-3xl font-black tracking-tighter text-white">DBD<span className="text-orange-500">GO</span></span>
                              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold mt-0.5">Logistics Reimagined</p>
                          </div>
                      </Link>
                      <p className="text-white/50 leading-relaxed font-light">
                          The world's only platform giving you 100% real-time control. Premium fleet, professional drivers, zero excuses.
                      </p>
                      <div className="flex gap-4 pt-4">
                          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                              <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-orange-600 hover:border-orange-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_15px_rgba(249,115,22,0.5)]">
                                  <Icon size={18} />
                              </a>
                          ))}
                      </div>
                  </div>

                  {/* Column 2: Quick Links */}
                  <div>
                      <h4 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
                          <span className="w-1 h-6 bg-orange-500 rounded-full"></span> Quick Links
                      </h4>
                      <ul className="space-y-4">
                          {[
                              { name: 'Our Fleet', path: '/fleet' },
                              { name: 'Gallery', path: '/gallery' },
                              { name: 'Port Services', path: '/port-services' },
                              { name: 'Track Shipment', path: '/tracking' },
                              { name: 'Our Guarantee', path: '/guarantee' },
                              { name: 'About Us', path: '/about' },
                              { name: 'Careers', path: '/careers' },
                          ].map((link, i) => (
                              <li key={i}>
                                  <Link to={link.path} className="group flex items-center gap-2 text-white/60 hover:text-white transition-colors w-fit">
                                      <ChevronRight size={14} className="text-orange-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                                      <span className="relative">
                                          {link.name}
                                          <span className="absolute left-0 bottom-0 w-0 h-px bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                                      </span>
                                  </Link>
                              </li>
                          ))}
                      </ul>
                  </div>

                  {/* Column 3: Services */}
                  <div>
                      <h4 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
                          <span className="w-1 h-6 bg-blue-500 rounded-full"></span> Services
                      </h4>
                      <ul className="space-y-4">
                          {['Dry Van Transport', 'Refrigerated Cargo', 'Port Drayage', 'Last Mile Delivery', 'Expedited Shipping'].map((item, i) => (
                              <li key={i} className="text-white/60 hover:text-blue-400 transition-colors cursor-default flex items-center gap-3 group">
                                  <div className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-blue-500 transition-colors"></div>
                                  {item}
                              </li>
                          ))}
                      </ul>
                  </div>

                  {/* Column 4: Contact */}
                  <div>
                      <h4 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
                          <span className="w-1 h-6 bg-green-500 rounded-full"></span> Contact Us
                      </h4>
                      <ul className="space-y-6">
                          <li className="flex items-start gap-4 group">
                              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                  <MapPin size={20} />
                              </div>
                              <div>
                                  <span className="block text-xs font-bold text-white/40 uppercase tracking-wider mb-1">Headquarters</span>
                                  <span className="text-white/80">123 Logistics Way,<br/>Newark, NJ 07114</span>
                              </div>
                          </li>
                          <li className="flex items-start gap-4 group">
                              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                  <Phone size={20} />
                              </div>
                              <div>
                                  <span className="block text-xs font-bold text-white/40 uppercase tracking-wider mb-1">Phone</span>
                                  <span className="text-white/80">+1 (555) 123-4567</span>
                              </div>
                          </li>
                          <li className="flex items-start gap-4 group">
                              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                                  <Mail size={20} />
                              </div>
                              <div>
                                  <span className="block text-xs font-bold text-white/40 uppercase tracking-wider mb-1">Email</span>
                                  <span className="text-white/80">dispatch@dbdgo.com</span>
                              </div>
                          </li>
                      </ul>
                  </div>
              </div>

              {/* Bottom Bar */}
              <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-2">
                      <p className="text-white/40 text-sm font-medium">© 2025 DBD. All rights reserved.</p>
                      <div className="h-px w-12 bg-gradient-to-r from-transparent via-orange-500 to-transparent animate-pulse"></div>
                  </div>
                  
                  <div className="flex gap-8">
                      <Link to="/support" className="text-sm text-white/40 hover:text-white transition-colors relative group">
                          Privacy Policy
                          <span className="absolute left-0 bottom-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                      </Link>
                      <Link to="/support" className="text-sm text-white/40 hover:text-white transition-colors relative group">
                          Terms of Service
                          <span className="absolute left-0 bottom-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                      </Link>
                  </div>
              </div>
          </div>
      </footer>
    </div>
  );
};

export default Layout;