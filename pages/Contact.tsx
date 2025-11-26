import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current && window.L) {
      const L = window.L;
      const headquartersCoords: [number, number] = [40.7357, -74.1724]; // Newark, NJ

      mapInstance.current = L.map(mapRef.current, {
        center: headquartersCoords,
        zoom: 14,
        zoomControl: false,
        scrollWheelZoom: false,
        dragging: false,
        touchZoom: false,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(mapInstance.current);
      
      const customIcon = L.divIcon({
        className: '',
        html: `
        <div style="position: relative; width: 32px; height: 32px;">
            <div style="position: absolute; inset: 0; border-radius: 9999px; background-color: #ea580c; opacity: 0.75; animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
            <div style="position: relative; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 9999px; background-color: #f97316; border: 4px solid white; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1);">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 17H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h10l4 4v8a2 2 0 0 1-2 2h-2m-2-4v4"></path><circle cx="6.5" cy="17.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>
            </div>
        </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 32]
      });

      L.marker(headquartersCoords, { icon: customIcon }).addTo(mapInstance.current);
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);


  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-24 pb-16 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-slate-900">Get in Touch</h1>
            <p className="text-slate-600 mt-4">Need a custom quote or have a question? We're here 24/7.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Info */}
            <div className="space-y-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h3>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-orange-100 p-3 rounded-lg">
                                <Phone className="text-orange-600" size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">Phone</p>
                                <p className="text-slate-600">+1 (555) 123-4567</p>
                                <p className="text-sm text-slate-400">Available 24/7 for dispatch</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-orange-100 p-3 rounded-lg">
                                <Mail className="text-orange-600" size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">Email</p>
                                <p className="text-slate-600">dispatch@dbdtrucks.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="bg-orange-100 p-3 rounded-lg">
                                <MapPin className="text-orange-600" size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900">Headquarters</p>
                                <p className="text-slate-600">123 Logistics Way<br />Newark, NJ 07114</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map */}
                <div ref={mapRef} className="h-64 rounded-2xl w-full overflow-hidden shadow-lg border-4 border-white">
                    {/* Map will be rendered here by Leaflet */}
                </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                            <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                        <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                        <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"></textarea>
                    </div>
                    <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all">
                        Send Message <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;