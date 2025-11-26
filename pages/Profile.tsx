import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Briefcase, Save, X, ChevronLeft, Camera, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        company: user.company || ''
      });
    } else {
        navigate('/login');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API delay
    setTimeout(() => {
      updateProfile({
        name: formData.name,
        email: formData.email,
        company: formData.company
      });
      setIsSaving(false);
      setIsEditing(false);
    }, 1000);
  };

  const handleCancel = () => {
    if (user) {
        setFormData({
            name: user.name || '',
            email: user.email || '',
            company: user.company || ''
        });
    }
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-slate-50 pt-24 pb-20"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
            <button 
                onClick={() => navigate(-1)} 
                className="p-2 bg-white rounded-full shadow-sm text-slate-600 active:scale-95 transition-transform hover:bg-slate-100"
            >
                <ChevronLeft size={24} />
            </button>
            <h1 className="text-2xl font-black text-slate-900">My Profile</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Avatar Card */}
            <div className="col-span-1">
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
                    <div className="relative mb-4 group cursor-pointer">
                        <div className="w-32 h-32 bg-slate-900 text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-xl shadow-slate-900/20">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="absolute bottom-0 right-0 bg-orange-600 text-white p-2 rounded-full border-4 border-white shadow-sm group-hover:scale-110 transition-transform">
                            <Camera size={16} />
                        </div>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
                    <p className="text-slate-500 text-sm mb-4">{user.company || 'Individual Account'}</p>
                    <div className="w-full pt-4 border-t border-slate-50">
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Member Since</p>
                        <p className="text-sm font-bold text-slate-700">October 2023</p>
                    </div>
                </div>
            </div>

            {/* Details Form */}
            <div className="col-span-1 md:col-span-2">
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">Account Details</h3>
                        {!isEditing && (
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="text-sm font-bold text-orange-600 hover:text-orange-700 transition-colors"
                            >
                                Edit Profile
                            </button>
                        )}
                    </div>
                    
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Full Name</label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <User size={20} />
                                </div>
                                <input 
                                    type="text"
                                    disabled={!isEditing}
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className={`w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all font-medium text-slate-900 ${
                                        isEditing 
                                        ? 'bg-white border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20' 
                                        : 'bg-slate-50 border-transparent'
                                    }`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Mail size={20} />
                                </div>
                                <input 
                                    type="email"
                                    disabled={!isEditing}
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className={`w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all font-medium text-slate-900 ${
                                        isEditing 
                                        ? 'bg-white border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20' 
                                        : 'bg-slate-50 border-transparent'
                                    }`}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Company Name</label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Briefcase size={20} />
                                </div>
                                <input 
                                    type="text"
                                    disabled={!isEditing}
                                    value={formData.company}
                                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                                    className={`w-full pl-12 pr-4 py-3 rounded-xl border outline-none transition-all font-medium text-slate-900 ${
                                        isEditing 
                                        ? 'bg-white border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20' 
                                        : 'bg-slate-50 border-transparent'
                                    }`}
                                />
                            </div>
                        </div>

                        {isEditing && (
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex gap-4 pt-4"
                            >
                                <button 
                                    type="button"
                                    onClick={handleCancel}
                                    disabled={isSaving}
                                    className="flex-1 py-3 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                                >
                                    <X size={18} /> Cancel
                                </button>
                                <button 
                                    type="submit"
                                    disabled={isSaving}
                                    className="flex-1 py-3 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-slate-900/20"
                                >
                                    {isSaving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Save Changes
                                </button>
                            </motion.div>
                        )}
                    </form>
                </div>
            </div>

        </div>
      </div>
    </motion.div>
  );
};

export default Profile;