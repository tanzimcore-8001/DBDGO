import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Search, Wallet, ShoppingCart, Truck, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TruckIconPs = () => <Truck size={24} className="text-blue-600"/>;
const RouteIconAi = () => <MapPin size={24} className="text-orange-600"/>;

const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const { total, truck, origin, destination } = location.state || { total: 250.00, truck: { name: 'Dry Van' }, origin: 'Newark, NJ', destination: 'Trenton, NJ' };

  const subtotal = total;
  const tax = subtotal * 0.08;
  const processingFee = 5.00;
  const finalTotal = subtotal + tax + processingFee;
  
  const hasSufficientFunds = user && user.walletBalance >= finalTotal;

  const handleCheckout = () => {
    if (hasSufficientFunds) {
        navigate('/confirmation', { state: { ...location.state, finalTotal } });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-4xl bg-white rounded-2xl shadow-2xl flex flex-col lg:flex-row overflow-hidden"
      >
        {/* Left Side */}
        <div className="w-full lg:w-[55%] p-8 md:p-10 order-2 lg:order-1 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <button onClick={() => navigate('/booking')} className="text-sm text-slate-500 hover:text-slate-900">← Back to Booking</button>
            <div className="hidden sm:block">
              <form className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="search" placeholder="Search" className="pl-10 pr-4 py-2 w-48 bg-slate-100 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500" />
              </form>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Payment Method</h2>
            <p className="text-sm text-slate-500">Your booking will be paid using your secure DBD Wallet.</p>
          </div>

          <div className="space-y-3 mb-8">
            {/* DBD Wallet Option */}
            <div className="p-4 border rounded-lg flex items-center justify-between border-blue-600 bg-blue-50 ring-2 ring-blue-200 shadow-md">
              <div className="flex items-center gap-4">
                <Wallet size={24} className="text-blue-800" />
                <div>
                    <span className="font-semibold text-sm text-slate-800">DBD Wallet</span>
                    <p className="text-xs text-slate-500">Balance: ${user?.walletBalance.toFixed(2)}</p>
                </div>
              </div>
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <Check size={14} className="text-white" />
              </div>
            </div>
            
            {!hasSufficientFunds && (
                 <div className="p-3 bg-red-50 text-red-700 rounded-lg text-xs font-semibold text-center">
                    Insufficient balance. Please add funds to your wallet.
                </div>
            )}
          </div>

          <div className="mt-auto pt-8">
            <button 
                onClick={handleCheckout}
                disabled={!hasSufficientFunds}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg text-lg transition-all shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 transform hover:-translate-y-1 disabled:bg-slate-300 disabled:shadow-none disabled:transform-none"
            >
              Review & Confirm
            </button>
          </div>
        </div>

        {/* Right Side (Summary) */}
        <div className="w-full lg:w-[45%] bg-slate-50 p-8 md:p-10 order-1 lg:order-2 flex flex-col">
          {/* Stepper is already correct */}
          <div className="flex items-center justify-center mb-10">
            <div className="flex items-center flex-col">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                <Check size={16} />
              </div>
              <p className="text-xs text-blue-600 font-semibold mt-1">Order Details</p>
            </div>
            <div className="flex-1 h-0.5 bg-blue-600 mx-2"></div>
            <div className="flex items-center flex-col">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm ring-4 ring-blue-200">2</div>
              <p className="text-xs text-slate-800 font-semibold mt-1">Review & Checkout</p>
            </div>
            <div className="flex-1 h-0.5 bg-slate-200 mx-2"></div>
            <div className="flex items-center flex-col">
              <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-400 flex items-center justify-center font-bold text-sm">3</div>
              <p className="text-xs text-slate-400 font-semibold mt-1">Confirmation</p>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <ShoppingCart size={18} className="text-slate-400" />
              <h3 className="text-base font-bold text-slate-800">Booking Summary</h3>
            </div>
            <p className="text-sm text-slate-600">
              Package for <span className="font-semibold">{truck.name}</span> includes driver and fuel.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-md flex items-center justify-center">
                  <TruckIconPs />
                </div>
                <div>
                  <p className="font-semibold text-slate-700 text-sm">Truck: {truck.name}</p>
                </div>
              </div>
              <p className="font-bold text-slate-800 text-sm">${subtotal.toFixed(2)}</p>
            </div>
             <div className="flex justify-between items-center">
               <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-md flex items-center justify-center">
                  <RouteIconAi />
                </div>
                <div>
                  <p className="font-semibold text-slate-700 text-sm">{origin} → {destination}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm mb-6">
            <div className="flex justify-between">
              <p className="text-slate-500">SUBTOTAL</p>
              <p className="font-semibold text-slate-700">${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-slate-500">TAX</p>
              <p className="font-semibold text-slate-700">${tax.toFixed(2)}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-slate-500">PROCESSING FEE</p>
              <p className="font-semibold text-slate-700">${processingFee.toFixed(2)}</p>
            </div>
          </div>

          <div className="mt-auto border-t border-slate-200 pt-4">
            <div className="flex justify-between items-center">
              <p className="text-slate-500 font-semibold">TOTAL</p>
              <p className="font-extrabold text-xl text-slate-900">${finalTotal.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Checkout;
