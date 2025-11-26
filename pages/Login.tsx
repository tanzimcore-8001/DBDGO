import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, Truck, Loader2, Briefcase, Phone, MapPin, Building, CreditCard, Wallet, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [step, setStep] = useState(1); // 1: Personal, 2: Company, 3: Wallet
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Registration Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    address1: '',
    address2: '',
    
    // Step 2: Company
    companyName: '',
    companyType: 'Logistics',
    employees: '1-10',
    ownerName: '',
    ceoName: '',
    headquarters: '',
    role: '',

    // Step 3: Wallet
    walletName: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(prev => prev + 1);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API registration
    setTimeout(() => {
      setIsLoading(false);
      login({
        id: Date.now().toString(),
        firstName: formData.firstName,
        lastName: formData.lastName,
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.phone,
        addressLine1: formData.address1,
        addressLine2: formData.address2,
        company: formData.companyName,
        companyType: formData.companyType,
        employeeCount: formData.employees,
        ownerName: formData.ownerName,
        ceoName: formData.ceoName,
        headquarters: formData.headquarters,
        role: 'user',
        walletBalance: 433.49, // FREE BONUS
        walletId: `DBD-W-${Math.floor(100000 + Math.random() * 900000)}`
      });
      navigate('/dashboard');
    }, 2000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Hardcoded Admin Check
    if (formData.email === 'admin@dbdgo.com' && formData.password === 'TanzimCore @ 9073') {
        setTimeout(() => {
            setIsLoading(false);
            login({
                id: 'admin-001',
                firstName: 'Tanzim',
                lastName: 'Ahmed',
                name: 'Tanzim Ahmed',
                email: 'admin@dbdgo.com',
                phone: '000-000-0000',
                company: 'DBD Group',
                role: 'admin',
                walletBalance: 999999.99
            });
            navigate('/internal-dashboard');
        }, 1500);
        return;
    }

    // Standard User Login
    setTimeout(() => {
      setIsLoading(false);
      login({
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        name: 'John Doe',
        email: formData.email,
        phone: '555-0123',
        company: 'Logistics Inc.',
        role: 'user',
        walletBalance: 1250.00
      });
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-20 flex bg-slate-50">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-slate-900">
        <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10 }}
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" 
            className="absolute inset-0 w-full h-full object-cover opacity-50"
            alt="Login Background"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent" />
        
        <div className="absolute bottom-20 left-12 max-w-lg text-white z-10">
            <div className="bg-orange-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-orange-600/20">
                <Truck size={24} />
            </div>
            <h2 className="text-4xl font-bold mb-4">DBDGO Registration</h2>
            <p className="text-slate-300 text-lg mb-6">Join the only platform with Real-Time Control.</p>
            
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 inline-block">
                <p className="text-xs font-bold text-orange-400 uppercase mb-1">New User Bonus</p>
                <p className="text-2xl font-black text-white">$433.49 <span className="text-sm font-normal text-slate-300">Free Wallet Credit</span></p>
            </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 overflow-y-auto">
        <div className="w-full max-w-lg">
            
            {/* Toggle Login/Register */}
            <div className="flex justify-center mb-8">
                <div className="bg-white p-1 rounded-full shadow-sm border border-slate-200 inline-flex">
                    <button 
                        onClick={() => setIsLogin(true)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${isLogin ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
                    >
                        Sign In
                    </button>
                    <button 
                        onClick={() => setIsLogin(false)}
                        className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${!isLogin ? 'bg-orange-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
                    >
                        Register
                    </button>
                </div>
            </div>

            <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-100">
                
                {isLogin ? (
                    // --- LOGIN FORM ---
                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="text-center mb-6">
                            <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
                            <p className="text-slate-500 text-sm">Access your dashboard & wallet.</p>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email</label>
                            <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="you@company.com" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Password</label>
                            <input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none" placeholder="••••••••" />
                        </div>
                        <button disabled={isLoading} className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
                            {isLoading ? <Loader2 className="animate-spin" /> : 'Sign In'}
                        </button>
                    </form>
                ) : (
                    // --- REGISTRATION WIZARD ---
                    <form onSubmit={step === 3 ? handleRegister : handleNext} className="space-y-6">
                        {/* Progress Steps */}
                        <div className="flex justify-between mb-8 relative">
                            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -z-10 -translate-y-1/2 rounded-full"></div>
                            {[1, 2, 3].map(s => (
                                <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all ${step >= s ? 'bg-orange-600 border-orange-600 text-white' : 'bg-white border-slate-200 text-slate-400'}`}>
                                    {step > s ? <CheckCircle2 size={16} /> : s}
                                </div>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            
                            {/* STEP 1: PERSONAL INFO */}
                            {step === 1 && (
                                <motion.div key="step1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900 mb-4">Personal Information</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">First Name</label>
                                            <input type="text" required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Last Name</label>
                                            <input type="text" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                                        <input type="tel" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                                        <input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address Line 1</label>
                                        <input type="text" required value={formData.address1} onChange={e => setFormData({...formData, address1: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address Line 2 (Optional)</label>
                                        <input type="text" value={formData.address2} onChange={e => setFormData({...formData, address2: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                </motion.div>
                            )}

                            {/* STEP 2: COMPANY INFO */}
                            {step === 2 && (
                                <motion.div key="step2" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900 mb-4">Company Details</h3>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Company Name</label>
                                        <input type="text" required value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Type</label>
                                            <select value={formData.companyType} onChange={e => setFormData({...formData, companyType: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500">
                                                <option>Logistics</option>
                                                <option>Retail</option>
                                                <option>Construction</option>
                                                <option>Manufacturing</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Employees</label>
                                            <select value={formData.employees} onChange={e => setFormData({...formData, employees: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500">
                                                <option>1-10</option>
                                                <option>11-50</option>
                                                <option>50+</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Owner Name</label>
                                        <input type="text" required value={formData.ownerName} onChange={e => setFormData({...formData, ownerName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">CEO Name</label>
                                        <input type="text" required value={formData.ceoName} onChange={e => setFormData({...formData, ceoName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Headquarters (City/State)</label>
                                        <input type="text" required value={formData.headquarters} onChange={e => setFormData({...formData, headquarters: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-orange-500" />
                                    </div>
                                </motion.div>
                            )}

                            {/* STEP 3: WALLET SETUP */}
                            {step === 3 && (
                                <motion.div key="step3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="space-y-4">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">Wallet Setup</h3>
                                    <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex items-center gap-3 mb-4">
                                        <div className="bg-orange-100 p-2 rounded-full text-orange-600"><Wallet size={20} /></div>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">Activate DBD Wallet</p>
                                            <p className="text-xs text-slate-500">Add a payment method to receive your <span className="text-orange-600 font-bold">$433.49</span> bonus.</p>
                                        </div>
                                    </div>
                                    
                                    {/* Mock Card Input */}
                                    <div className="bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden mb-6">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
                                        <div className="flex justify-between items-center mb-8">
                                            <CreditCard size={24} />
                                            <span className="font-mono text-xs opacity-70">SECURE PAYMENT</span>
                                        </div>
                                        <div className="mb-6">
                                            <input 
                                                type="text" 
                                                placeholder="0000 0000 0000 0000" 
                                                className="w-full bg-transparent text-2xl font-mono placeholder-white/30 outline-none"
                                                maxLength={19}
                                                required
                                            />
                                        </div>
                                        <div className="flex justify-between">
                                            <div>
                                                <p className="text-[10px] opacity-70 uppercase">Card Holder</p>
                                                <input type="text" placeholder="NAME ON CARD" className="bg-transparent text-sm font-bold placeholder-white/30 outline-none uppercase" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] opacity-70 uppercase">Expires</p>
                                                <input type="text" placeholder="MM/YY" className="bg-transparent text-sm font-bold w-12 placeholder-white/30 outline-none" maxLength={5} />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                                            <input type="checkbox" required className="w-5 h-5 accent-orange-600" />
                                            <span className="text-xs text-slate-600 font-medium">I agree to the <span className="text-orange-600 font-bold">Terms of Service</span> and wallet creation policy.</span>
                                        </label>
                                    </div>
                                </motion.div>
                            )}

                        </AnimatePresence>

                        <div className="flex gap-4 pt-4">
                            {step > 1 && (
                                <button type="button" onClick={() => setStep(prev => prev - 1)} className="px-6 py-4 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                                    Back
                                </button>
                            )}
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
                            >
                                {isLoading ? <Loader2 className="animate-spin" /> : (step === 3 ? 'Finish & Claim Bonus' : 'Next Step')}
                            </button>
                        </div>
                    </form>
                )}
            </div>
            
            <div className="mt-8 text-center">
                <Link to="/" className="text-sm font-bold text-slate-400 hover:text-slate-600">← Back to Home</Link>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;