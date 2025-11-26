import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Package, Truck, Receipt, Check, Loader2, Copy, Info, RefreshCw, Wallet, Ticket, AlertTriangle, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DatePicker } from '../components/DatePicker';
import { fleetData } from './Fleet';
import { Truck as TruckType } from '../types';

const steps = [
  { id: 1, title: "Cargo", icon: Package },
  { id: 2, title: "Vehicle", icon: Truck },
  { id: 3, title: "Route", icon: MapPin },
  { id: 4, title: "Payment", icon: Wallet },
  { id: 5, title: "Confirm", icon: Receipt }
];

const truckFilters = ['All', ...Array.from(new Set(fleetData.map(truck => truck.type)))];

const Booking: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, deductBalance } = useAuth();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [bookingId, setBookingId] = useState('');
  const [countdown, setCountdown] = useState(3);
  
  // Form State
  const [formData, setFormData] = useState({
    cargoType: 'General Goods',
    cargoQuantity: '',
    cargoWeight: '',
    isFragile: 'no',
    specialHandling: 'none',
    origin: '',
    destination: '',
    distance: '',
    distanceUnit: 'Mi',
    date: '',
    time: '',
    truckType: 'All', // Now acts as filter
    selectedTruckId: null as number | null,
    couponCode: '',
    paymentAmount: '100', // '50' or '100' percent
  });

  const [selectedTruck, setSelectedTruck] = useState<TruckType | null>(null);
  const [estimatedPrice, setEstimatedPrice] = useState<number>(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle incoming state from navigation (e.g., from ChatBot or other links)
  useEffect(() => {
    if (location.state) {
        const { origin, destination, cargoType, truckType } = location.state as any;
        const updates: Partial<typeof formData> = {};

        if (origin) updates.origin = origin;
        if (destination) updates.destination = destination;

        const validCargoTypes = ['General Goods', 'Electronics', 'Groceries (Perishable)', 'Furniture', 'Apparel'];
        const incomingCargoType = validCargoTypes.find(c => c.toLowerCase() === cargoType?.toLowerCase());
        if (incomingCargoType) {
            updates.cargoType = incomingCargoType;
        }
        
        // Pre-select the filter based on incoming truckType
        const validTruckFilters = ['Dry Van', 'Reefer'];
        if (truckType && validTruckFilters.includes(truckType)) {
            updates.truckType = truckType;
        }

        if (Object.keys(updates).length > 0) {
            setFormData(prev => ({ ...prev, ...updates }));
        }

        // Clear the state from history to prevent re-filling on refresh
        navigate(location.pathname, { replace: true, state: null });
    }
  }, [location.state, navigate]);

  useEffect(() => {
    const distanceValue = parseFloat(formData.distance) || 0;
    let baseRate = 0;
    let fuelSurcharge = 0;

    if (couponApplied) {
        // Use discounted flat rates, no fuel surcharge
        if (formData.distanceUnit === 'Mi') {
            baseRate = 0.35;
        } else { // KM
            baseRate = 0.22; // $0.35/mile is approx $0.22/km
        }
        fuelSurcharge = 0;
    } else {
        // Standard pricing logic
        if (formData.distanceUnit === 'Mi') {
            baseRate = 1.65;
            if (distanceValue > 50) {
                fuelSurcharge = 0.35;
            }
        } else { // KM
            baseRate = 1.05;
            if (distanceValue > 80) {
                fuelSurcharge = 0.22;
            }
        }
    }
    
    const totalRate = baseRate + fuelSurcharge;
    const price = distanceValue * totalRate;
    const finalPrice = price; // Removed sizeMultiplier
    
    setEstimatedPrice(finalPrice);

}, [formData.distance, formData.distanceUnit, couponApplied]);

  
  useEffect(() => {
    if (bookingStatus === 'success') {
        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    navigate(`/booking-details/${bookingId}`);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }
}, [bookingStatus, navigate, bookingId]);


  const applyCoupon = () => {
    const code = formData.couponCode.trim().toUpperCase();
    if (['TC50', 'DBD80', 'TANZIMCORE'].includes(code)) {
        setCouponApplied(true);
        setErrorMsg('');
    } else {
        setCouponApplied(false);
        setErrorMsg('Invalid Coupon Code');
    }
  };

  const handleNext = () => {
    if (currentStep === 3 && !user) {
        navigate('/login');
        return;
    }
    if (currentStep < 5) setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const handleConfirmBooking = () => {
    if (!user) return;
    
    const percentage = parseInt(formData.paymentAmount) / 100;
    const amountToPay = estimatedPrice * percentage;

    if (user.walletBalance < amountToPay) {
        setErrorMsg('Insufficient Wallet Balance. Please recharge.');
        return;
    }

    setIsSubmitting(true);
    setBookingStatus('processing');
    
    setTimeout(() => {
        const success = deductBalance(amountToPay);
        if (success) {
            const newBookingId = `DBD-${Math.floor(1000 + Math.random() * 9000)}`;
            setBookingId(newBookingId);
            setIsSubmitting(false);
            setBookingStatus('success');
        } else {
            setIsSubmitting(false);
            setBookingStatus('idle');
            setErrorMsg('Payment Failed.');
        }
    }, 2000);
  };

    const distanceValue = parseFloat(formData.distance) || 0;
    let baseRate = 0;
    let fuelSurcharge = 0;
    
    if (couponApplied) {
        if (formData.distanceUnit === 'Mi') {
            baseRate = 0.35;
        } else { // KM
            baseRate = 0.22; 
        }
        fuelSurcharge = 0;
    } else {
        if (formData.distanceUnit === 'Mi') {
            baseRate = 1.65;
            if (distanceValue > 50) {
                fuelSurcharge = 0.35;
            }
        } else { // KM
            baseRate = 1.05;
            if (distanceValue > 80) {
                fuelSurcharge = 0.22;
            }
        }
    }
    const totalRate = baseRate + fuelSurcharge;

  if (bookingStatus === 'success') {
    return (
      <div className="min-h-screen pt-24 pb-32 bg-slate-50 flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white max-w-lg w-full rounded-[2.5rem] shadow-2xl p-10 text-center">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} />
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">Booking Confirmed!</h2>
            <p className="text-slate-500">Your truck is on the way. Redirecting to live tracking...</p>
            <p className="text-6xl font-black text-slate-900 mt-6">{countdown}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          <div className="w-full lg:w-2/3">
            <h1 className="text-4xl font-black text-slate-900 mb-8">New Booking</h1>
            
            <div className="flex justify-between mb-8 px-4">
                {steps.map(s => (
                    <div key={s.id} className={`flex flex-col items-center gap-2 ${currentStep >= s.id ? 'text-orange-600' : 'text-slate-300'}`}>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${currentStep >= s.id ? 'bg-orange-600 border-orange-600 text-white' : 'border-slate-200'}`}>
                            {currentStep > s.id ? <Check size={18} /> : <s.icon size={18} />}
                        </div>
                        <span className="text-xs font-bold uppercase">{s.title}</span>
                    </div>
                ))}
            </div>

            <motion.div layout className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 min-h-[400px]">
                <AnimatePresence mode="wait">
                  
                  {currentStep === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Cargo Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Product Type</label>
                                <select value={formData.cargoType} onChange={e => setFormData({...formData, cargoType: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold">
                                    <option>General Goods</option>
                                    <option>Electronics</option>
                                    <option>Groceries (Perishable)</option>
                                    <option>Furniture</option>
                                    <option>Apparel</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Total Quantity</label>
                                <input type="number" value={formData.cargoQuantity} onChange={e => setFormData({...formData, cargoQuantity: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" placeholder="e.g., 24 pallets" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Avg. Weight per Unit</label>
                                <input type="text" value={formData.cargoWeight} onChange={e => setFormData({...formData, cargoWeight: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" placeholder="e.g., 50 lbs" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Is the cargo fragile?</label>
                                <div className="flex gap-2 mt-2">
                                    <button onClick={() => setFormData({...formData, isFragile: 'yes'})} className={`px-4 py-2 text-sm font-bold rounded-lg border-2 ${formData.isFragile === 'yes' ? 'bg-orange-100 border-orange-500' : 'bg-slate-100 border-slate-200'}`}>Yes</button>
                                    <button onClick={() => setFormData({...formData, isFragile: 'no'})} className={`px-4 py-2 text-sm font-bold rounded-lg border-2 ${formData.isFragile === 'no' ? 'bg-orange-100 border-orange-500' : 'bg-slate-100 border-slate-200'}`}>No</button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Select Vehicle</h2>
                        
                        <div className="flex justify-center flex-wrap gap-3 mb-8">
                            {truckFilters.map(type => (
                                <button
                                    key={type}
                                    onClick={() => {
                                        setFormData({...formData, truckType: type, selectedTruckId: null });
                                        setSelectedTruck(null);
                                    }}
                                    className={`px-5 py-2 rounded-full font-bold text-sm transition-colors duration-300 relative ${formData.truckType === type ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2">
                            {fleetData
                                .filter(truck => formData.truckType === 'All' || truck.type === formData.truckType)
                                .map(truck => (
                                    <div 
                                        key={truck.id}
                                        onClick={() => {
                                            setSelectedTruck(truck);
                                            setFormData({...formData, selectedTruckId: truck.id });
                                        }}
                                        className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${formData.selectedTruckId === truck.id ? 'border-orange-600 bg-orange-50' : 'border-slate-100 hover:border-orange-200'}`}
                                    >
                                        <img src={truck.imageUrl} alt={truck.name} className="w-full h-32 object-cover rounded-lg mb-2" />
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-slate-800">{truck.name}</h3>
                                                <p className="text-xs text-slate-500">{truck.tag}</p>
                                            </div>
                                            {formData.selectedTruckId === truck.id && (
                                                <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center text-white shrink-0 mt-1">
                                                    <Check size={16} />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </motion.div>
                  )}
                  
                  {currentStep === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Route Details</h2>
                        <div className="space-y-4">
                            <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Pickup</label><div className="relative"><MapPin className="absolute left-4 top-3.5 text-orange-600" size={20} /><input type="text" value={formData.origin} onChange={e => setFormData({...formData, origin: e.target.value})} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" placeholder="Origin City" /></div></div>
                            <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Dropoff</label><div className="relative"><MapPin className="absolute left-4 top-3.5 text-blue-600" size={20} /><input type="text" value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" placeholder="Destination City" /></div></div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Distance</label>
                                <div className="flex gap-2">
                                    <input 
                                        type="number" 
                                        value={formData.distance} 
                                        onChange={e => setFormData({...formData, distance: e.target.value})} 
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" 
                                        placeholder="e.g., 100" 
                                    />
                                    <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
                                        <button 
                                            type="button"
                                            onClick={() => setFormData({...formData, distanceUnit: 'Mi'})} 
                                            className={`px-3 py-1 text-sm font-bold rounded-lg transition-all ${formData.distanceUnit === 'Mi' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
                                        >
                                            Mi
                                        </button>
                                        <button 
                                            type="button"
                                            onClick={() => setFormData({...formData, distanceUnit: 'KM'})} 
                                            className={`px-3 py-1 text-sm font-bold rounded-lg transition-all ${formData.distanceUnit === 'KM' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}
                                        >
                                            KM
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <DatePicker label="Pickup Date" value={formData.date} onChange={(date) => setFormData({...formData, date})} minDate={new Date().toISOString().split('T')[0]} />
                                <div><label className="block text-xs font-bold text-slate-500 uppercase mb-1">Pickup Time</label><div className="relative"><Clock className="absolute left-4 top-3.5 text-slate-400" size={20} /><input type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" /></div></div>
                            </div>
                        </div>
                    </motion.div>
                  )}

                  {currentStep === 4 && (
                     <motion.div key="step4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Payment & Coupon</h2>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100"><label className="block text-xs font-bold text-slate-500 uppercase mb-2">Have a Coupon?</label><div className="flex gap-2 mb-2"><input type="text" value={formData.couponCode} onChange={e => setFormData({...formData, couponCode: e.target.value})} placeholder="Enter Code (e.g., TC50)" className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-bold uppercase" /><button onClick={applyCoupon} className="bg-slate-900 text-white px-6 rounded-xl font-bold">Apply</button></div>{couponApplied && <p className="text-green-600 text-sm font-bold flex items-center gap-1"><Check size={14} /> Coupon Applied! Rate reduced.</p>}{errorMsg && !couponApplied && <p className="text-red-500 text-sm font-bold">{errorMsg}</p>}<div className="mt-4 flex gap-2 flex-wrap"><span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">TC50</span><span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">DBD80</span><span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-slate-500">TANZIMCORE</span></div></div>
                        <div className="bg-slate-900 text-white p-6 rounded-2xl relative overflow-hidden"><div className="flex justify-between items-start mb-6 z-10 relative"><div><p className="text-slate-400 text-xs font-bold uppercase mb-1">Pay with Wallet</p><p className="text-2xl font-black">${user?.walletBalance.toFixed(2) || '0.00'}</p></div><Wallet className="text-orange-500" size={32} /></div><div className="space-y-3 z-10 relative"><label className="flex items-center gap-3 p-3 bg-white/10 rounded-xl cursor-pointer hover:bg-white/20 transition-all border border-transparent has-[:checked]:border-orange-500"><input type="radio" name="pay" checked={formData.paymentAmount === '100'} onChange={() => setFormData({...formData, paymentAmount: '100'})} className="accent-orange-500 w-5 h-5" /><div className="flex-1"><div className="flex justify-between font-bold"><span>Pay Full Amount (100%)</span><span>${estimatedPrice.toFixed(2)}</span></div></div></label><label className="flex items-center gap-3 p-3 bg-white/10 rounded-xl cursor-pointer hover:bg-white/20 transition-all border border-transparent has-[:checked]:border-orange-500"><input type="radio" name="pay" checked={formData.paymentAmount === '50'} onChange={() => setFormData({...formData, paymentAmount: '50'})} className="accent-orange-500 w-5 h-5" /><div className="flex-1"><div className="flex justify-between font-bold"><span>Pay Deposit (50%)</span><span>${(estimatedPrice / 2).toFixed(2)}</span></div></div></label></div></div>
                    </motion.div>
                  )}

                  {currentStep === 5 && (
                    <motion.div key="step5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                        <h2 className="text-2xl font-bold">Final Confirmation</h2>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                            <div className="flex justify-between items-center pb-4 border-b border-slate-200"><span className="text-slate-500 font-bold">Cargo</span><span className="font-bold text-slate-900 capitalize">{formData.cargoType}</span></div>
                            <div className="flex justify-between items-center pb-4 border-b border-slate-200"><span className="text-slate-500 font-bold">Vehicle</span><span className="font-bold text-slate-900 capitalize">{selectedTruck?.name || 'Not Selected'}</span></div>
                            <div className="flex justify-between items-center pb-4 border-b border-slate-200"><span className="text-slate-500 font-bold">Route</span><span className="font-bold text-slate-900 text-right">{formData.origin || 'N/A'} → {formData.destination || 'N/A'}</span></div>
                            <div className="flex justify-between items-center pb-4 border-b border-slate-200"><span className="text-slate-500 font-bold">Date</span><span className="font-bold text-slate-900 text-right">{formData.date || 'N/A'} at {formData.time || 'N/A'}</span></div>
                            <div className="flex justify-between items-center pt-2"><span className="text-slate-900 font-black text-lg">Amount Due Now</span><span className="font-black text-2xl text-orange-600">${(estimatedPrice * (parseInt(formData.paymentAmount) / 100)).toFixed(2)}</span></div>
                        </div>
                        {errorMsg && <div className="p-4 bg-red-50 text-red-600 rounded-xl flex items-center gap-2 font-bold"><AlertTriangle size={20} /> {errorMsg}</div>}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
                    <button onClick={handleBack} disabled={currentStep === 1} className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded-xl disabled:opacity-50">Back</button>
                    {currentStep === 5 ? (
                        <button onClick={handleConfirmBooking} disabled={isSubmitting} className="px-8 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 flex items-center gap-2 disabled:bg-slate-400">
                            {isSubmitting ? <Loader2 className="animate-spin" /> : 'Pay & Book'}
                        </button>
                    ) : (
                        <button onClick={handleNext} className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 flex items-center gap-2">
                            Next Step <ChevronRight size={16} />
                        </button>
                    )}
                </div>
            </motion.div>
          </div>

          <div className="hidden lg:block w-1/3">
              <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl sticky top-32">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Receipt className="text-orange-500" /> Live Quote</h3>
                  <div className="space-y-4 mb-6 text-sm">
                      <div className="flex justify-between border-b border-white/10 pb-2"><span>Distance</span><span className="font-mono">{distanceValue} {formData.distanceUnit}</span></div>
                      <div className="flex justify-between border-b border-white/10 pb-2"><span>Rate</span><span className="font-mono">${totalRate.toFixed(2)} / {formData.distanceUnit}</span></div>
                      {fuelSurcharge > 0 && !couponApplied && (
                        <div className="flex justify-between border-b border-white/10 pb-2 text-yellow-400">
                            <span>Fuel Surcharge</span>
                            <span className="font-mono">+${fuelSurcharge.toFixed(2)} / {formData.distanceUnit}</span>
                        </div>
                      )}
                      {couponApplied && (
                        <div className="flex justify-between border-b border-white/10 pb-2 text-green-400">
                            <span>Coupon Applied</span>
                            <span className="font-mono">Discounted Rate</span>
                        </div>
                      )}
                      <div className="flex justify-between border-b border-white/10 pb-2"><span>Vehicle</span><span className="font-mono truncate">{selectedTruck?.name || 'N/A'}</span></div>
                  </div>
                  <div className="pt-2">
                      <p className="text-xs text-slate-400 uppercase font-bold mb-1">Total Estimated</p>
                      <p className="text-4xl font-black text-white">${estimatedPrice.toFixed(2)}</p>
                  </div>
              </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Booking;
