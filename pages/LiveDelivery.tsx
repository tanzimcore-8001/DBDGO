import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ChevronLeft, Phone, MessageSquare, Map as MapIcon, Layers, Play, 
  Sun, CloudRain, AlertTriangle, Share2, Maximize, Mic, Navigation, 
  Clock, Fuel, Gauge, MoreVertical, Shield
} from 'lucide-react';
import LeafletMap from '../components/LeafletMap';

const LiveDelivery: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [eta, setEta] = useState(45); // minutes
  const [speed, setSpeed] = useState(62);
  const [isSatellite, setIsSatellite] = useState(false);
  const [weather, setWeather] = useState('sunny');

  // Simulate live data changes
  useEffect(() => {
    const timer = setInterval(() => {
      setSpeed(prev => 55 + Math.floor(Math.random() * 10));
      setEta(prev => Math.max(0, prev - 1));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-screen bg-slate-900 relative overflow-hidden flex flex-col">
      
      {/* --- Top Glass Header --- */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 pointer-events-none">
        <div className="flex justify-between items-start">
            <button 
                onClick={() => navigate('/dashboard')} 
                className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-lg text-slate-900 pointer-events-auto hover:scale-105 transition-transform"
            >
                <ChevronLeft size={24} />
            </button>

            <div className="bg-slate-900/80 backdrop-blur-xl p-4 rounded-2xl shadow-2xl border border-slate-700 text-white flex items-center gap-6 pointer-events-auto">
                <div className="text-center">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Status</p>
                    <p className="text-green-400 font-bold text-sm flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Live
                    </p>
                </div>
                <div className="w-px h-8 bg-slate-700"></div>
                <div className="text-center">
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Arrival</p>
                    <p className="text-white font-black text-xl leading-none">{eta} <span className="text-xs font-normal text-slate-400">min</span></p>
                </div>
            </div>
        </div>
      </div>

      {/* --- Map Container --- */}
      <div className="flex-1 relative z-0">
          <LeafletMap 
            center={[40.5, -74.4]} 
            zoom={10} 
            markers={[
                { lat: 40.5, lng: -74.4, type: 'truck' },
                { lat: 40.7357, lng: -74.1724, type: 'pickup' }, // Newark
                { lat: 40.2171, lng: -74.7429, type: 'dropoff' } // Trenton
            ]} 
          />
          
          {/* Floating Map Controls (Right Side) */}
          <div className="absolute top-24 right-4 z-[40] flex flex-col gap-3">
              <ControlBtn icon={Layers} onClick={() => setIsSatellite(!isSatellite)} active={isSatellite} />
              <ControlBtn icon={Sun} onClick={() => setWeather(weather === 'sunny' ? 'rain' : 'sunny')} active={weather === 'sunny'} />
              <ControlBtn icon={AlertTriangle} />
              <ControlBtn icon={Share2} />
              <ControlBtn icon={Maximize} />
          </div>

          {/* Traffic Overlay Legend */}
          <div className="absolute bottom-32 left-4 z-[40] bg-white/90 backdrop-blur p-2 rounded-lg shadow-lg text-[10px] font-bold flex flex-col gap-1">
              <div className="flex items-center gap-2"><span className="w-3 h-1 bg-green-500 rounded"></span> Fast</div>
              <div className="flex items-center gap-2"><span className="w-3 h-1 bg-orange-500 rounded"></span> Moderate</div>
              <div className="flex items-center gap-2"><span className="w-3 h-1 bg-red-500 rounded"></span> Heavy</div>
          </div>
      </div>

      {/* --- Bottom Sheet / Driver Panel --- */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="bg-white rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.2)] relative z-40"
      >
          {/* Drag Handle */}
          <div className="w-full flex justify-center pt-3 pb-1 cursor-pointer" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Driver Info */}
              <div className="flex items-center gap-4 border-r border-slate-100 pr-6">
                  <div className="relative">
                      <img 
                        src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=150&auto=format&fit=crop" 
                        className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-md" 
                        alt="Driver"
                      />
                      <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-full shadow-sm">
                          <Shield size={14} className="text-blue-600" fill="currentColor" />
                      </div>
                  </div>
                  <div>
                      <h3 className="font-bold text-slate-900 text-lg">Mike R.</h3>
                      <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                          ★★★★★ <span>4.9</span>
                      </div>
                      <p className="text-xs text-slate-400">Volvo VNL 860</p>
                  </div>
                  <div className="ml-auto flex gap-2">
                      <button className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-green-100 hover:text-green-600 transition-colors">
                          <Phone size={20} />
                      </button>
                      <button className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                          <MessageSquare size={20} />
                      </button>
                  </div>
              </div>

              {/* Analytics / Telemetry */}
              <div className="flex items-center justify-around border-r border-slate-100 px-4">
                  <div className="text-center">
                      <div className="w-10 h-10 mx-auto bg-orange-50 rounded-full flex items-center justify-center text-orange-600 mb-2">
                          <Gauge size={20} />
                      </div>
                      <p className="text-2xl font-black text-slate-900">{speed}</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">MPH</p>
                  </div>
                  <div className="text-center">
                      <div className="w-10 h-10 mx-auto bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mb-2">
                          <Navigation size={20} />
                      </div>
                      <p className="text-2xl font-black text-slate-900">45</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Miles Left</p>
                  </div>
                  <div className="text-center">
                      <div className="w-10 h-10 mx-auto bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-2">
                          <Fuel size={20} />
                      </div>
                      <p className="text-2xl font-black text-slate-900">8.2</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">MPG</p>
                  </div>
              </div>

              {/* Timeline Progress */}
              <div className="flex flex-col justify-center pl-4">
                  <div className="flex justify-between text-xs font-bold text-slate-400 mb-2 uppercase">
                      <span className="text-green-600">Pickup</span>
                      <span className="text-orange-600">En Route</span>
                      <span>Delivery</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden relative">
                      <motion.div 
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500 to-orange-500"
                        initial={{ width: "0%" }}
                        animate={{ width: "65%" }}
                        transition={{ duration: 1.5 }}
                      />
                  </div>
                  <div className="flex justify-between mt-2 text-xs font-medium text-slate-500">
                      <span>10:42 AM</span>
                      <span>Est. 2:30 PM</span>
                  </div>
              </div>

          </div>
      </motion.div>

    </div>
  );
};

const ControlBtn = ({ icon: Icon, onClick, active = false }: { icon: any, onClick?: () => void, active?: boolean }) => (
    <button 
        onClick={onClick}
        className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all active:scale-95 ${
            active ? 'bg-orange-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'
        }`}
    >
        <Icon size={20} />
    </button>
);

export default LiveDelivery;