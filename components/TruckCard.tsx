import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Loader2, Gauge, Ruler, Scale, Wrench } from 'lucide-react';
import { Truck } from '../types';

interface TruckCardProps {
  truck: Truck;
  onBook: (truck: Truck) => void;
  isBooking?: boolean;
  animationDelay?: number;
  // FIX: Add isRecommended prop to support highlighting
  isRecommended?: boolean;
}

const TruckCard: React.FC<TruckCardProps> = ({ truck, onBook, isBooking = false, animationDelay = 0, isRecommended = false }) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02, y: -5 }}
      // FIX: Add styling for recommended trucks
      className={`group bg-white rounded-2xl shadow-lg overflow-hidden border hover:shadow-2xl cursor-pointer flex flex-col transition-all duration-300 ${isRecommended ? 'border-orange-500 ring-2 ring-orange-500/50' : 'border-slate-100'}`}
    >
      <div className="relative h-64 overflow-hidden">
        {/* Image Skeleton Loader */}
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-slate-200 animate-pulse" />
        )}
        
        <motion.img
          src={truck.imageUrl}
          alt={truck.name}
          onLoad={() => setIsImageLoaded(true)}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className={`w-full h-full object-cover transition-opacity duration-500 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute top-0 inset-x-0 h-full bg-gradient-to-t from-slate-900/70 to-transparent opacity-60" />
        <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
          <span className="bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {truck.type}
          </span>
        </div>
        <div className="absolute bottom-4 left-6 text-white">
          <span className="bg-orange-600 text-white text-[10px] font-bold px-2 py-0.5 rounded mb-1 inline-block">
            {truck.tag}
          </span>
          <h3 className="text-2xl font-bold shadow-black drop-shadow-sm">{truck.name}</h3>
        </div>
      </div>
      <div className="p-8 flex-grow flex flex-col justify-between">
        <div className="space-y-6 mb-8">
          <p className="text-slate-600 text-sm leading-relaxed h-12">{truck.description}</p>
          
          <div className="pt-6 border-t border-slate-100">
            <div className="grid grid-cols-2 gap-x-6 gap-y-5">
              <div className="flex items-start gap-3">
                <Gauge size={20} className="text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Engine</p>
                  <p className="text-sm font-bold text-slate-800">{truck.specs.engine}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Wrench size={20} className="text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Transmission</p>
                  <p className="text-sm font-bold text-slate-800">{truck.specs.transmission}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Scale size={20} className="text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Payload</p>
                  <p className="text-sm font-bold text-slate-800">{truck.specs.payload}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Ruler size={20} className="text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 font-medium">Dimensions</p>
                  <p className="text-sm font-bold text-slate-800">{truck.specs.dimensions}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {truck.features.slice(0, 3).map((feat, i) => (
              <span key={i} className="text-xs bg-slate-50 text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200 font-medium">
                {feat}
              </span>
            ))}
          </div>
        </div>
        <button
          onClick={() => onBook(truck)}
          disabled={isBooking}
          className="w-full bg-slate-900 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 group-hover:gap-3 disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          {isBooking ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <>
              Book This Truck <ChevronRight size={16} />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default TruckCard;