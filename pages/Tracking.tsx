import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, Box, MapPin, SlidersHorizontal, Mail, Search, Bell, User, 
  MoreVertical, Plus, Minus, Clock, Footprints, X, Truck
} from 'lucide-react';

// Mock Data based on the UI
const shipments = [
    { type: 'sneakers', id: 'W94235675472RD', from: 'San Diego', to: 'New York', status: 'On way', price: '54,00', category: 'delivering', iconColor: 'bg-yellow-400' },
    { type: 'New Macbook', id: 'Y324235346345FA', from: 'Alabama', to: 'New York', status: 'Ready to receive', price: '1200,00', category: 'delivering', iconColor: 'bg-green-400' },
    { type: 'Hoodies, T-Shirts', id: 'Y4363464675472RD', from: 'San Diego', to: 'New York', status: 'On way', price: '54,00', category: 'delivering', iconColor: 'bg-yellow-400' },
    { type: 'Food Pack', id: 'U8539857345901FX', from: 'Miami', to: 'Chicago', status: 'Received', price: '88,00', category: 'received', iconColor: 'bg-gray-400' },
];

const postOffices = [
    { name: 'Central Post office', address: '891 Row Rd, Suite 216, San Francisco, CA 94010', timeLeft: 'Two hours left', walkTime: '9 min' },
    { name: 'Post office in South Beach', address: '891 Row Rd, Suite 216, San Francisco, CA 94010', timeLeft: 'Two hour left', walkTime: '9 min' }
];

// Custom Leaflet Icons
const createPackageIcon = (color: 'green' | 'yellow') => {
  const bgColor = color === 'green' ? '#10B981' : '#F59E0B';
  const shadowColor = color === 'green' ? 'rgba(16, 185, 129, 0.5)' : 'rgba(245, 158, 11, 0.5)';
  
  return `
    <div style="position: relative; width: 48px; height: 48px;">
      <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: ${shadowColor}; border-radius: 50%; filter: blur(8px);"></div>
      <div style="position: relative; width: 100%; height: 100%; background: ${bgColor}; border-radius: 50%; border: 3px solid white; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.1);">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v2"/>
          <path d="m7 10 5 3 5-3"/>
          <path d="M12 22V13"/>
          <path d="M21 16.5c0 2.2-3.58 4-8 4s-8-1.8-8-4"/>
          <path d="M3.29 7.35 12 12.5l8.71-5.15"/>
          <path d="M3 16.5V10"/>
        </svg>
      </div>
    </div>
  `;
};

const Tracking: React.FC = () => {
    const [activeTab, setActiveTab] = useState('delivering');
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<any>(null);

    useEffect(() => {
        if (mapRef.current && !mapInstance.current && window.L) {
            const L = window.L;
            
            mapInstance.current = L.map(mapRef.current, {
                center: [37.7749, -122.4194], // San Francisco
                zoom: 13,
                zoomControl: false,
                attributionControl: false,
            });

            L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
                maxZoom: 19
            }).addTo(mapInstance.current);

            // Add Custom Markers
            const yellowIcon = L.divIcon({ className: 'custom-leaflet-icon', html: createPackageIcon('yellow'), iconSize: [48, 48], iconAnchor: [24, 48] });
            const greenIcon = L.divIcon({ className: 'custom-leaflet-icon', html: createPackageIcon('green'), iconSize: [48, 48], iconAnchor: [24, 48] });
            
            L.marker([37.77, -122.43], { icon: yellowIcon }).addTo(mapInstance.current);
            L.marker([37.78, -122.41], { icon: greenIcon }).addTo(mapInstance.current);
            L.marker([37.76, -122.42], { icon: greenIcon }).addTo(mapInstance.current);
            L.marker([37.79, -122.45], { icon: greenIcon }).addTo(mapInstance.current);

            // Add a route line
            const latlngs = [
                [37.77, -122.46],
                [37.77, -122.43]
            ];
            L.polyline(latlngs, {color: '#3B82F6', weight: 4}).addTo(mapInstance.current);
            
            // Add start/end points for the route
            L.circleMarker([37.77, -122.46], { radius: 8, color: '#3B82F6', fillColor: 'white', fillOpacity: 1, weight: 3 }).addTo(mapInstance.current);
        }
    }, []);

    const filteredShipments = shipments.filter(s => activeTab === 'all' || s.category === activeTab);

    return (
        <div className="h-screen w-full bg-slate-100 flex items-center justify-center relative overflow-hidden font-sans">
            <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="w-full h-full max-w-[1400px] max-h-[900px] bg-white rounded-3xl shadow-2xl relative flex flex-col overflow-hidden"
            >
                {/* Map Background */}
                <div ref={mapRef} className="absolute inset-0 z-0"></div>
                
                {/* Header */}
                <header className="absolute top-4 left-4 right-4 z-20">
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-3 flex items-center justify-between border border-white/50">
                        <div className="flex items-center gap-2">
                            <button className="p-3 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200"><Menu size={20} /></button>
                            <button className="hidden sm:block p-3 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200"><Box size={20} /></button>
                            <button className="hidden sm:block p-3 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200"><MapPin size={20} /></button>
                            <button className="hidden sm:block p-3 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200"><SlidersHorizontal size={20} /></button>
                            <button className="hidden sm:block p-3 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200"><Mail size={20} /></button>
                        </div>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input type="text" placeholder="Track Number" className="w-40 sm:w-64 bg-slate-100 rounded-lg pl-12 pr-4 py-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-3 relative bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full border-2 border-slate-100"></span>
                            </button>
                            <button className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200">
                                <User size={24} />
                            </button>
                        </div>
                    </div>
                </header>

                {/* Left Sidebar */}
                <aside className="absolute top-24 left-4 bottom-4 w-96 z-10 flex flex-col gap-4">
                    <div className="bg-[#0075FF] p-4 rounded-2xl text-white flex justify-around">
                        {['delivering', 'received', 'all'].map(tab => (
                            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 rounded-lg font-bold text-lg capitalize transition-colors ${activeTab === tab ? 'bg-white/30' : 'hover:bg-white/10'}`}>
                                {tab}
                            </button>
                        ))}
                    </div>
                    <div className="flex-1 bg-white/80 backdrop-blur-md rounded-2xl p-4 overflow-y-auto space-y-3 scrollbar-hide">
                        {filteredShipments.map(item => (
                            <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 ${item.iconColor} rounded-lg flex items-center justify-center text-white`}>
                                          <Truck size={20} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800 text-sm">{item.type}</p>
                                            <p className="text-xs text-slate-400 font-mono">{item.id}</p>
                                        </div>
                                    </div>
                                    <button className="p-1 text-slate-400 hover:text-slate-800"><MoreVertical size={18}/></button>
                                </div>
                                <div className="flex justify-between items-end">
                                    <div className="flex items-center gap-2">
                                        <div className="flex flex-col items-center">
                                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-white ring-2 ring-blue-500"></div>
                                            <div className="w-px h-6 border-l border-dashed border-slate-300 my-1"></div>
                                            <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-400">From:</p>
                                            <p className="font-semibold text-slate-700 text-sm">{item.from}</p>
                                            <p className="text-xs text-slate-400 mt-2">To:</p>
                                            <p className="font-semibold text-slate-700 text-sm">{item.to}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400">Status:</p>
                                        <p className="font-semibold text-slate-700 text-sm">{item.status}</p>
                                        <p className="text-xs text-slate-400 mt-2">Price:</p>
                                        <p className="font-semibold text-slate-700 text-sm">${item.price}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>
                
                {/* Right Sidebar */}
                <aside className="absolute top-24 right-4 bottom-4 w-96 z-10 flex flex-col gap-4">
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6">
                        <h3 className="font-bold text-slate-800 text-lg mb-4">Find post office</h3>
                        <div className="flex gap-2 mb-6">
                            <button className="px-3 py-1.5 text-sm text-slate-600 bg-slate-100 rounded-full hover:bg-slate-200">Day-and-night</button>
                            <button className="px-3 py-1.5 text-sm text-white bg-blue-600 rounded-full flex items-center gap-1">More than 30 kg <X size={14} /></button>
                        </div>
                        <div className="space-y-4">
                            {postOffices.map((office, i) => (
                                <div key={i} className="p-4 rounded-xl hover:bg-slate-100/50 cursor-pointer">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                                            <Box size={20} />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800 text-sm">{office.name}</p>
                                            <p className="text-xs text-slate-500">{office.address}</p>
                                            <div className="flex gap-2 mt-2">
                                                <div className="flex items-center gap-1.5 text-xs font-semibold text-yellow-700 bg-yellow-100 px-2 py-1 rounded-full">
                                                    <Clock size={12} /> {office.timeLeft}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-100 px-2 py-1 rounded-full">
                                                    <Footprints size={12} /> {office.walkTime}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Map Zoom Controls */}
                <div className="absolute bottom-4 right-[25rem] z-10 flex flex-col gap-2">
                     <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-lg shadow-md flex items-center justify-center text-slate-800 hover:bg-white"><Plus size={20} /></button>
                     <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-lg shadow-md flex items-center justify-center text-slate-800 hover:bg-white"><Minus size={20} /></button>
                </div>

            </motion.div>
        </div>
    );
};

export default Tracking;