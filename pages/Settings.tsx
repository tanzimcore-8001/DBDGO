import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Moon, Shield, User, HelpCircle, ChevronRight, LogOut, Smartphone, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  // Mock state for toggles
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sms: true
  });
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button 
      onClick={onChange}
      className={`w-12 h-7 rounded-full transition-colors duration-200 ease-in-out relative ${checked ? 'bg-orange-600' : 'bg-slate-200'}`}
    >
      <div className={`w-5 h-5 bg-white rounded-full shadow-sm absolute top-1 transition-transform duration-200 ${checked ? 'left-6' : 'left-1'}`} />
    </button>
  );

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="min-h-screen bg-slate-50 pt-24 pb-28"
    >
        {/* Header */}
        <div className="px-6 mb-8 flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow-sm text-slate-600 active:scale-95 transition-transform">
                <ChevronLeft size={24} />
            </button>
            <h1 className="text-2xl font-black text-slate-900">Settings</h1>
        </div>

        <div className="px-4 space-y-6">
            
            {/* Profile Card */}
            <Link to="/profile" className="block">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-4 active:scale-[0.98] transition-transform cursor-pointer">
                    <div className="w-16 h-16 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-xl font-bold shadow-lg shadow-slate-900/20">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1">
                        <h2 className="text-lg font-bold text-slate-900">{user?.name || 'Guest User'}</h2>
                        <p className="text-slate-500 text-sm">{user?.email || 'Sign in to manage profile'}</p>
                    </div>
                    <div className="p-2 text-orange-600 bg-orange-50 rounded-xl">
                        <ChevronRight size={20} />
                    </div>
                </div>
            </Link>

            {/* Preferences Group */}
            <div>
                <h3 className="px-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Preferences</h3>
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-4 flex items-center justify-between border-b border-slate-50">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Smartphone size={20} /></div>
                            <span className="font-bold text-slate-700">Push Notifications</span>
                        </div>
                        <Toggle checked={notifications.push} onChange={() => setNotifications({...notifications, push: !notifications.push})} />
                    </div>
                    <div className="p-4 flex items-center justify-between border-b border-slate-50">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-50 text-purple-600 rounded-xl"><Mail size={20} /></div>
                            <span className="font-bold text-slate-700">Email Updates</span>
                        </div>
                        <Toggle checked={notifications.email} onChange={() => setNotifications({...notifications, email: !notifications.email})} />
                    </div>
                    <div className="p-4 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 text-slate-600 rounded-xl"><Moon size={20} /></div>
                            <span className="font-bold text-slate-700">Dark Mode</span>
                        </div>
                        <Toggle checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
                    </div>
                </div>
            </div>

            {/* Security Group */}
            <div>
                <h3 className="px-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Security</h3>
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-4 flex items-center justify-between border-b border-slate-50">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-50 text-green-600 rounded-xl"><Shield size={20} /></div>
                            <span className="font-bold text-slate-700">Face ID Login</span>
                        </div>
                        <Toggle checked={biometric} onChange={() => setBiometric(!biometric)} />
                    </div>
                    <button className="w-full p-4 flex items-center justify-between active:bg-slate-50 transition-colors text-left">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-50 text-orange-600 rounded-xl"><User size={20} /></div>
                            <span className="font-bold text-slate-700">Change Password</span>
                        </div>
                        <ChevronRight size={18} className="text-slate-300" />
                    </button>
                </div>
            </div>

             {/* Support Group */}
             <div>
                <h3 className="px-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Support</h3>
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <button 
                        onClick={() => navigate('/support')}
                        className="w-full p-4 flex items-center justify-between active:bg-slate-50 transition-colors text-left border-b border-slate-50"
                    >
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl"><HelpCircle size={20} /></div>
                            <span className="font-bold text-slate-700">Help Center</span>
                        </div>
                        <ChevronRight size={18} className="text-slate-300" />
                    </button>
                    <button className="w-full p-4 flex items-center justify-between active:bg-slate-50 transition-colors text-left">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-pink-50 text-pink-600 rounded-xl"><Shield size={20} /></div>
                            <span className="font-bold text-slate-700">Privacy Policy</span>
                        </div>
                        <ChevronRight size={18} className="text-slate-300" />
                    </button>
                </div>
            </div>

            {/* Logout */}
             <button 
                onClick={handleLogout}
                className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
             >
                <LogOut size={20} /> Sign Out
             </button>
             
             <div className="text-center pt-4">
                <p className="text-xs text-slate-400">App Version 2.4.0 (Build 2023.10)</p>
             </div>

        </div>
    </motion.div>
  );
};

export default Settings;