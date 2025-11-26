import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Truck, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { DatePicker } from '../components/DatePicker';

interface GenericPageProps {
  type?: string;
}

const GenericPage: React.FC<GenericPageProps> = ({ type }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const pageType = type || slug || 'general';

  // Form State for Reservations
  const [resForm, setResForm] = useState({
    truckType: 'dry-van',
    date: '',
    origin: '',
    destination: ''
  });

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to full booking wizard with pre-filled data
    navigate('/booking', { state: { ...resForm } });
  };

  // Content Mapping (Simulated "50 Pages")
  const getContent = () => {
    switch (pageType.toLowerCase()) {
      case 'reservations':
        return {
          title: 'Make a Reservation',
          subtitle: 'Secure your truck rental in minutes.',
          icon: Calendar,
          color: 'bg-orange-600',
          showForm: true
        };
      case 'careers':
        return {
          title: 'Join Our Team',
          subtitle: 'Build the future of logistics with us.',
          icon: Truck,
          color: 'bg-blue-600',
          content: 'We are always looking for talented drivers, dispatchers, and tech experts. Check back soon for openings.'
        };
      case 'legal':
      case 'terms':
        return {
            title: 'Terms of Service',
            subtitle: 'Last updated: October 2023',
            icon: Info,
            color: 'bg-slate-600',
            content: 'By using DBD Truck Rentals, you agree to our standard terms regarding liability, insurance, and payment processing.'
        };
      default:
        return {
          title: pageType.charAt(0).toUpperCase() + pageType.slice(1).replace('-', ' '),
          subtitle: 'DBD Truck Rentals',
          icon: Info,
          color: 'bg-slate-900',
          content: 'This page is currently under construction. Please contact support for assistance.'
        };
    }
  };

  const data = getContent();

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-slate-50 pt-20"
    >
      {/* Hero Header */}
      <div className={`w-full ${data.color} text-white py-20 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-white/10 rounded-full blur-[80px]"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl backdrop-blur-md mb-6">
                  <data.icon size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4">{data.title}</h1>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">{data.subtitle}</p>
          </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12">
            
            {data.showForm ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">Start Your Booking</h2>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            Complete this quick form to check availability and rates. 
                            You'll be redirected to our secure booking wizard to finalize details.
                        </p>
                        <ul className="space-y-4">
                            {[
                                'Instant Rate Calculation',
                                'Real-time Fleet Availability',
                                'Secure Payment Processing',
                                '24/7 Support Included'
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                                    <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <form onSubmit={handleReservationSubmit} className="space-y-5">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Truck Type</label>
                                <select 
                                    value={resForm.truckType}
                                    onChange={(e) => setResForm({...resForm, truckType: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white font-bold text-slate-700 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                                >
                                    <option value="dry-van">Dry Van (32ft)</option>
                                    <option value="reefer">Reefer (Temperature Controlled)</option>
                                </select>
                            </div>

                            <DatePicker 
                                label="Pickup Date"
                                value={resForm.date}
                                onChange={(date) => setResForm({...resForm, date})}
                                minDate={new Date().toISOString().split('T')[0]}
                            />

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Pickup Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input 
                                        type="text" 
                                        required
                                        placeholder="City or Zip Code"
                                        value={resForm.origin}
                                        onChange={(e) => setResForm({...resForm, origin: e.target.value})}
                                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white font-medium outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Dropoff Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input 
                                        type="text" 
                                        required
                                        placeholder="City or Zip Code"
                                        value={resForm.destination}
                                        onChange={(e) => setResForm({...resForm, destination: e.target.value})}
                                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white font-medium outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit"
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-600/20 transition-all flex items-center justify-center gap-2 mt-2"
                            >
                                Check Availability <ArrowRight size={20} />
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="prose prose-slate max-w-none">
                    <p className="text-lg text-slate-600 leading-relaxed">{data.content}</p>
                </div>
            )}

        </div>
      </div>
    </motion.div>
  );
};

export default GenericPage;