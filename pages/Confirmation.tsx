import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Wallet, Truck, MapPin, Loader2, CheckCircle2 } from 'lucide-react';

const Confirmation: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, deductBalance } = useAuth();
    const [status, setStatus] = useState<'idle' | 'processing' | 'confirmed'>('idle');
    const [countdown, setCountdown] = useState(3);

    const { finalTotal, truck, origin, destination } = location.state || { finalTotal: 0, truck: { name: 'N/A' }, origin: 'N/A', destination: 'N/A' };

    useEffect(() => {
        if (status === 'confirmed') {
            const timer = setInterval(() => {
                setCountdown(prev => {
                    if (prev <= 1) {
                        clearInterval(timer);
                        const bookingId = `DBD-${Math.floor(1000 + Math.random() * 9000)}`;
                        navigate(`/booking-details/${bookingId}`);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [status, navigate]);

    const handleConfirmPayment = () => {
        setStatus('processing');
        setTimeout(() => {
            if (deductBalance(finalTotal)) {
                setStatus('confirmed');
            } else {
                // Handle error - though checkout should prevent this
                setStatus('idle'); 
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden"
            >
                <div className="p-8 md:p-10">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-black text-slate-900 mb-2">Final Confirmation</h1>
                        <p className="text-slate-500">Review your booking details and confirm payment from your wallet.</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 mb-8">
                        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                            <span className="text-slate-500 font-bold flex items-center gap-2"><Truck size={16} /> Vehicle</span>
                            <span className="font-bold text-slate-900">{truck.name}</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                            <span className="text-slate-500 font-bold flex items-center gap-2"><MapPin size={16} /> Route</span>
                            <span className="font-bold text-slate-900 text-right">{origin} → {destination}</span>
                        </div>
                         <div className="flex justify-between items-center">
                            <span className="text-slate-500 font-bold flex items-center gap-2"><Wallet size={16} /> Payment</span>
                            <span className="font-bold text-slate-900">DBD Wallet</span>
                        </div>
                    </div>
                    
                    <div className="bg-slate-900 text-white p-6 rounded-2xl flex justify-between items-center mb-8">
                        <div>
                            <p className="text-slate-400 text-xs font-bold uppercase">Amount to be deducted</p>
                            <p className="text-3xl font-black">${finalTotal.toFixed(2)}</p>
                        </div>
                        <p className="text-slate-400 text-sm">Balance: <span className="font-bold text-white">${user?.walletBalance.toFixed(2)}</span></p>
                    </div>

                    <button 
                        onClick={handleConfirmPayment}
                        disabled={status !== 'idle'}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg text-lg transition-all shadow-lg shadow-green-600/20 disabled:bg-slate-300 disabled:shadow-none"
                    >
                        {status === 'processing' ? <Loader2 className="animate-spin mx-auto" /> : 'Confirm Payment'}
                    </button>

                    <button onClick={() => navigate('/checkout', { state: location.state })} className="w-full text-center mt-4 text-sm font-bold text-slate-500 hover:text-slate-800">
                        Go Back
                    </button>
                </div>
            </motion.div>

            <AnimatePresence>
                {status === 'confirmed' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white rounded-3xl p-10 text-center"
                        >
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle2 size={40} />
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 mb-2">Booking Confirmed!</h2>
                            <p className="text-slate-500">Your truck is on the way. Redirecting to live tracking...</p>
                            <p className="text-6xl font-black text-slate-900 mt-6">{countdown}</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Confirmation;
