import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Truck, Shield, X, Check, Info, Gauge, ArrowRight, Loader2, ChevronRight } from 'lucide-react';
import { Truck as TruckType } from '../types';
import TruckCard from '../components/TruckCard';


export const fleetData: TruckType[] = [
  {
    id: 1,
    name: "Volvo VNL 860",
    type: "Dry Van",
    tag: "Flagship Sleeper",
    imageUrl: "https://i.postimg.cc/8cJj6DyY/Volvo-VNL-860.png",
    description: "The VNL 860 is our premium long-haul sleeper, offering top-tier driver comfort and aerodynamics for efficient interstate transport.",
    features: ["32ft Capacity", "Air Ride Suspension", "E-Track System", "Liftgate Available"],
    specs: {
        engine: "Volvo D13TC 455HP",
        transmission: "I-Shift 12-Speed",
        payload: "45,000 lbs",
        dimensions: "32' L x 102\" W x 110\" H"
    }
  },
  {
    id: 2,
    name: "Volvo VNR 640",
    type: "Dry Van",
    tag: "Regional Pro",
    imageUrl: "https://i.postimg.cc/9MND0zBJ/Volvo-VNL-640.png",
    description: "Designed for regional cold-chain logistics, the VNR 640 ensures your perishable goods maintain perfect temperature from pickup to drop.",
    features: ["Thermo King Unit", "-20°F to 70°F", "Real-time Temp Monitoring", "Food Grade Clean"],
    specs: {
        engine: "Volvo D11 425HP",
        transmission: "I-Shift 12-Speed",
        payload: "42,000 lbs",
        dimensions: "32' L x 102\" W x 105\" H"
    }
  },
  {
    id: 3,
    name: "Volvo VNL 760",
    type: "Reefer",
    tag: "High Roof",
    imageUrl: "https://i.postimg.cc/ZnBCdZfw/Volvo-VNL-760.png",
    description: "Our best-selling high-roof sleeper. Perfect for high-volume dry goods requiring vertical stacking stability.",
    features: ["High Cube", "GPS Tracking", "Heavy Duty Ramp", "Driver Assist"],
    specs: {
        engine: "Volvo D13 405HP",
        transmission: "I-Shift 12-Speed",
        payload: "46,000 lbs",
        dimensions: "32' L x 102\" W x 114\" H"
    }
  },
  {
    id: 4,
    name: "Volvo VHD 300",
    type: "Dry Van",
    tag: "Heavy Duty",
    imageUrl: "https://i.postimg.cc/4dFYyn1z/Volvo-VNL-300.png",
    description: "Built for rugged environments and heavy payloads. The VHD 300 is the workhorse for industrial equipment and machinery.",
    features: ["Reinforced Floor", "Heavy Payload", "City Maneuverable", "Express Delivery"],
    specs: {
        engine: "Volvo D13 500HP",
        transmission: "I-Shift Crawler",
        payload: "55,000 lbs",
        dimensions: "32' L x 102\" W x 100\" H"
    }
  },
  {
    id: 5,
    name: "Volvo VNR Electric",
    type: "Dry Van",
    tag: "Zero Emission",
    imageUrl: "https://i.postimg.cc/hvkh8w6W/Volvo-VNL-Electric.png",
    description: "The future of urban delivery. Zero emissions and silent operation make this perfect for night-time city deliveries.",
    features: ["100% Electric", "Silent Operation", "Urban Zone Access", "Eco-Friendly"],
    specs: {
        engine: "Electric Driveline",
        transmission: "2-Speed Automated",
        payload: "38,000 lbs",
        dimensions: "32' L x 102\" W x 100\" H"
    }
  },
  {
    id: 6,
    name: "Volvo VNL 300",
    type: "Dry Van",
    tag: "Day Cab",
    imageUrl: "https://i.postimg.cc/4dFYyn1z/Volvo-VNL-300.png",
    description: "Agile day cab equipped with refrigeration. Ideal for short-haul food distribution within the tri-state area.",
    features: ["Quick Cooling", "Tight Turn Radius", "City Dock Friendly", "Express Service"],
    specs: {
        engine: "Volvo D11 385HP",
        transmission: "I-Shift 12-Speed",
        payload: "40,000 lbs",
        dimensions: "32' L x 102\" W x 100\" H"
    }
  },
  {
    id: 7,
    name: "Volvo VNR 400",
    type: "Reefer",
    tag: "Flat Roof",
    imageUrl: "https://i.postimg.cc/50kXyjm8/Volvo-VNL-400.png",
    description: "Flat roof design allows access to areas with height restrictions while maintaining full 32ft cargo length.",
    features: ["Low Clearance", "Bridge Friendly", "General Freight", "Secure Lock"],
    specs: {
        engine: "Volvo D11 425HP",
        transmission: "I-Shift 12-Speed",
        payload: "44,000 lbs",
        dimensions: "32' L x 102\" W x 95\" H"
    }
  },
  {
    id: 8,
    name: "Volvo VNX 630",
    type: "Reefer",
    tag: "Severe Duty",
    imageUrl: "https://i.postimg.cc/d1Sh3D90/Volvo-VNL-630.png",
    description: "For the heaviest loads that fit in a 32ft container. Reinforced chassis and high horsepower for demanding routes.",
    features: ["Triple Axle", "Extreme Load", "Mountain Grade", "Escort Capable"],
    specs: {
        engine: "Volvo D13 605HP",
        transmission: "I-Shift Severe Duty",
        payload: "65,000 lbs",
        dimensions: "32' L x 102\" W x 100\" H"
    }
  },
  {
    id: 9,
    name: "Volvo VNL 430",
    type: "Dry Van",
    tag: "Mid-Roof",
    imageUrl: "https://i.postimg.cc/G2S4t9jh/Volvo-VNL-430.png",
    description: "A balanced mid-roof sleeper with refrigeration capabilities. Great for overnight regional hauls.",
    features: ["Dual Zone Temp", "Smart Reefer", "Sleep Berth", "Hygiene Certified"],
    specs: {
        engine: "Volvo D13 455HP",
        transmission: "I-Shift 12-Speed",
        payload: "43,000 lbs",
        dimensions: "32' L x 102\" W x 110\" H"
    }
  },
];

const Fleet: React.FC = () => {
  const [selectedTruck, setSelectedTruck] = useState<TruckType | null>(null);
  const [bookingTruckId, setBookingTruckId] = useState<number | null>(null);
  const [filterType, setFilterType] = useState('All');
  const navigate = useNavigate();

  const handleBookNow = () => {
    if (selectedTruck) {
      navigate('/booking', { state: { truckType: selectedTruck.type } });
    }
  };

  const handleBookOnCard = (truck: TruckType) => {
    setBookingTruckId(truck.id);
    setTimeout(() => {
        setSelectedTruck(truck);
        setBookingTruckId(null);
    }, 700);
  };

  const truckTypes = ['All', ...Array.from(new Set(fleetData.map(truck => truck.type)))];
  const filteredTrucks = fleetData.filter(truck => filterType === 'All' || truck.type === filterType);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
            <div className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-bold mb-4">
                Premium Volvo Fleet
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Our Modern Fleet
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                Exclusively utilizing late-model Volvo trucks and 32ft trailers. 
                Maintained to the highest standards for safety, reliability, and efficiency.
            </p>
        </div>
        
        <div className="flex justify-center flex-wrap gap-3 mb-12">
            {truckTypes.map(type => (
                <motion.button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className="px-5 py-2 rounded-full font-bold text-sm transition-colors duration-300 relative"
                    animate={{ color: filterType === type ? '#ffffff' : '#475569' }}
                >
                    {filterType === type && (
                        <motion.div
                            layoutId="active-filter-pill"
                            className="absolute inset-0 bg-slate-900 rounded-full z-0"
                            style={{ borderRadius: 9999 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                    )}
                    <span className="relative z-10">{type}</span>
                </motion.button>
            ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
                {filteredTrucks.length > 0 ? (
                    filteredTrucks.map((truck) => (
                        <TruckCard
                            key={truck.id}
                            truck={truck}
                            onBook={handleBookOnCard}
                            isBooking={bookingTruckId === truck.id}
                        />
                    ))
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="md:col-span-2 lg:col-span-3 text-center py-20"
                    >
                        <h3 className="text-xl font-bold text-slate-700">No trucks found.</h3>
                        <p className="text-slate-500 mt-2">Please try a different category.</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedTruck && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedTruck(null)}
                    className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
                />
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 max-h-[90vh] overflow-y-auto lg:overflow-visible"
                >
                    <button 
                        onClick={() => setSelectedTruck(null)}
                        className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-2 rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>

                    {/* Left: Image & Title */}
                    <div className="relative h-80 lg:h-full bg-slate-900">
                        <img 
                            src={selectedTruck.imageUrl} 
                            alt={selectedTruck.name} 
                            className="w-full h-full object-cover opacity-90"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 p-10">
                            <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                                {selectedTruck.type}
                            </span>
                            <h2 className="text-4xl font-bold text-white mb-2">{selectedTruck.name}</h2>
                            <p className="text-slate-300 font-medium text-lg">{selectedTruck.tag}</p>
                        </div>
                    </div>

                    {/* Right: Specs & CTA */}
                    <div className="p-10 flex flex-col h-full">
                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Info size={20} className="text-orange-600" /> About this Unit
                            </h3>
                            <p className="text-slate-600 leading-relaxed">
                                {selectedTruck.description}
                            </p>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Gauge size={20} className="text-orange-600" /> Technical Specs
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Engine</p>
                                    <p className="text-sm font-bold text-slate-900">{selectedTruck.specs.engine}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Payload</p>
                                    <p className="text-sm font-bold text-slate-900">{selectedTruck.specs.payload}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Dimensions</p>
                                    <p className="text-sm font-bold text-slate-900">{selectedTruck.specs.dimensions}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <p className="text-xs text-slate-400 uppercase font-bold mb-1">Transmission</p>
                                    <p className="text-sm font-bold text-slate-900">{selectedTruck.specs.transmission}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Included Features</h3>
                            <div className="grid grid-cols-2 gap-y-3">
                                {selectedTruck.features.map((feat, i) => (
                                    <div key={i} className="flex items-center gap-3 text-slate-700">
                                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                            <Check size={12} className="text-green-600" />
                                        </div>
                                        <span className="font-medium">{feat}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-auto pt-8 border-t border-slate-100">
                             <div className="flex items-center justify-between mb-6">
                                 <span className="text-slate-500 font-medium">Availability</span>
                                 <span className="flex items-center gap-2 text-green-600 font-bold">
                                     <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" /> Ready for Pickup
                                 </span>
                             </div>
                             <button 
                                onClick={handleBookNow}
                                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-orange-600/20 transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2"
                             >
                                 Proceed to Booking <ArrowRight size={22} />
                             </button>
                             <p className="text-center text-sm text-slate-400 mt-4">
                                No credit card required for reservation.
                             </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Fleet;