import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, TrendingUp, Users, Calendar, 
  Activity, Zap, BarChart3, PieChart, LogOut, 
  Settings, ChevronRight, Search, Bell, Map as MapIcon,
  Truck, Navigation, Phone, MessageSquare, Clock, Shield, X, Filter,
  DollarSign, CreditCard, AlertCircle, CheckCircle2, Anchor, ArrowUpRight, ArrowDownRight, Briefcase,
  Folder, FileText, ChevronDown, Plus, MoreHorizontal, MessageCircle as MessageIcon, Paperclip, Image, Tag, Type as TypeIcon, Edit, Save, Loader2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  ArcElement, 
  RadialLinearScale, 
  Title, 
  Tooltip, 
  Legend, 
  Filler,
  LineController,
  BarController,
  DoughnutController,
  RadarController
} from 'chart.js';

import { fleetData as initialFleetData } from './Fleet';
import { Truck as TruckInterface } from '../types';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement, 
  ArcElement, 
  RadialLinearScale, 
  Title, 
  Tooltip, 
  Legend, 
  Filler,
  LineController,
  BarController,
  DoughnutController,
  RadarController
);

// --- LEAFLET TYPE DEFINITION ---
declare global {
  interface Window {
    L: any;
  }
}

// --- MOCK DATA FOR MAPS ---
const driversList = [
    { id: 101, name: "Mike Reynolds", truck: "VNL-8832", status: "moving", lat: 40.7128, lng: -74.0060, loc: "New York, NY", cargo: "Electronics", weight: "12k lbs", eta: "2h 15m", speed: 65 },
    { id: 102, name: "Sarah Connor", truck: "VNR-9921", status: "loading", lat: 41.8781, lng: -87.6298, loc: "Chicago, IL", cargo: "Auto Parts", weight: "34k lbs", eta: "Loading...", speed: 0 },
    { id: 103, name: "John Wick", truck: "VHD-1102", status: "stopped", lat: 29.7604, lng: -95.3698, loc: "Houston, TX", cargo: "Machinery", weight: "45k lbs", eta: "Resting", speed: 0 },
    { id: 104, name: "Ellen Ripley", truck: "VNL-7743", status: "moving", lat: 34.0522, lng: -118.2437, loc: "Los Angeles, CA", cargo: "Produce (Reefer)", weight: "28k lbs", eta: "4h 30m", speed: 58 },
    { id: 105, name: "James Bond", truck: "VNX-0070", status: "moving", lat: 39.9526, lng: -75.1652, loc: "Philadelphia, PA", cargo: "Classified", weight: "15k lbs", eta: "1h 10m", speed: 70 },
];

// --- MOCK FEED DATA ---
const liveFeedData = [
    { id: 1, time: "Just now", text: "Truck VNL-8832 reached Port of Newark Gate 4", type: "success" },
    { id: 2, time: "2 min ago", text: "Order #5876 customs clearance pending approval", type: "warning" },
    { id: 3, time: "5 min ago", text: "New booking received from Amazon Logistics ($4,200)", type: "info" },
    { id: 4, time: "12 min ago", text: "Driver Mike Reynolds started break at I-95 Rest Area", type: "neutral" },
    { id: 5, time: "18 min ago", text: "Container MSKU-9921 unloaded at Warehouse B", type: "success" },
];

// Chart Options
const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { labels: { color: 'rgba(255, 255, 255, 0.7)', font: { size: 10 } } },
        tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            padding: 12,
            cornerRadius: 8,
            displayColors: true,
            borderColor: 'rgba(255,255,255,0.1)',
            borderWidth: 1
        }
    },
    scales: {
        x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: 'rgba(255, 255, 255, 0.5)' } },
        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: 'rgba(255, 255, 255, 0.5)' } }
    }
};

const InternalDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);


  // Map State
  const [selectedDriver, setSelectedDriver] = useState<any>(null);
  const [mapFilter, setMapFilter] = useState('all');
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<{ id: number; marker: any; }[]>([]);

  // Fleet Management State
  const [fleet, setFleet] = useState<TruckInterface[]>(initialFleetData);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
        navigate('/login');
    }
    setTimeout(() => setIsLoading(false), 1000);
  }, [user, navigate]);

  // --- MAP LOGIC ---
  useEffect(() => {
    if (activePage === 'maps' && !isLoading && mapContainerRef.current && !mapInstanceRef.current && window.L) {
        const L = window.L;
        const map = L.map(mapContainerRef.current, {
            zoomControl: false, attributionControl: false, minZoom: 4,
            maxBounds: [[24.396308, -125.000000], [49.384358, -66.934570]],
            maxBoundsViscosity: 1.0
        }).setView([39.8283, -98.5795], 4);

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { subdomains: 'abcd', maxZoom: 19 }).addTo(map);
        mapInstanceRef.current = map;
    }

    if (activePage === 'maps' && mapInstanceRef.current && window.L) {
        const L = window.L;
        const map = mapInstanceRef.current;
        markersRef.current.forEach(m => map.removeLayer(m.marker));
        markersRef.current = [];

        const filteredDrivers = mapFilter === 'all' ? driversList : driversList.filter(d => d.status === mapFilter);

        filteredDrivers.forEach(driver => {
            let color = '#10b981'; // Green (Moving)
            let shadowColor = 'rgba(16, 185, 129, 0.4)';
            
            if (driver.status === 'loading') {
                 color = '#f59e0b'; // Yellow (Loading)
                 shadowColor = 'rgba(245, 158, 11, 0.4)';
            }
            if (driver.status === 'stopped') {
                 color = '#ef4444'; // Red (Stopped)
                 shadowColor = 'rgba(239, 68, 68, 0.4)';
            }

            const iconHtml = `
              <div class="relative flex items-center justify-center w-full h-full">
                <!-- Pulse Ring -->
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 40px; height: 40px; background-color: ${shadowColor}; border-radius: 50%; animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
                
                <!-- Main Icon Circle -->
                <div style="position: relative; width: 32px; height: 32px; background-color: ${color}; border-radius: 50%; border: 2px solid white; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); display: flex; align-items: center; justify-content: center; z-index: 10;">
                    <!-- Truck SVG -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="1" y="3" width="15" height="13"></rect>
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                      <circle cx="5.5" cy="18.5" r="2.5"></circle>
                      <circle cx="18.5" cy="18.5" r="2.5"></circle>
                    </svg>
                </div>
              </div>
            `;

            const icon = L.divIcon({
                className: 'custom-map-marker',
                html: iconHtml,
                iconSize: [40, 40], 
                iconAnchor: [20, 20]
            });

            const marker = L.marker([driver.lat, driver.lng], { icon }).addTo(map)
                .bindTooltip(`<div style="font-family: sans-serif; font-weight: bold; padding: 4px;"><div style="color: #0f172a;">${driver.truck}</div></div>`, { direction: 'top', offset: [0, -15], className: 'glass-tooltip' });

            marker.on('click', () => { setSelectedDriver(driver); map.flyTo([driver.lat, driver.lng], 8, { duration: 1.5 }); });
            markersRef.current.push({ id: driver.id, marker });
        });
    }
  }, [activePage, isLoading, mapFilter]);

  // Truck movement simulation and map panning
  useEffect(() => {
    if (activePage !== 'maps' || !mapInstanceRef.current) return;

    const movementInterval = setInterval(() => {
      if (!markersRef.current) return;

      markersRef.current.forEach(({ id, marker }) => {
        const driverData = driversList.find(d => d.id === id);
        if (driverData && driverData.status === 'moving') {
          const currentLatLng = marker.getLatLng();
          // Simulate small, random movement
          const newLat = currentLatLng.lat + (Math.random() - 0.5) * 0.05;
          const newLng = currentLatLng.lng + (Math.random() - 0.5) * 0.05;

          // Simple bounds check to keep trucks roughly in the US
          if (newLat > 25 && newLat < 49 && newLng > -124 && newLng < -67) {
            marker.setLatLng([newLat, newLng]);

            // If this truck is the selected one, pan the map
            if (selectedDriver && selectedDriver.id === id) {
              mapInstanceRef.current.panTo([newLat, newLng], {
                animate: true,
                duration: 2, // Smooth pan over 2 seconds
                easeLinearity: 0.5
              });
            }
          }
        }
      });
    }, 2500); // Update every 2.5 seconds

    return () => clearInterval(movementInterval);

  }, [activePage, selectedDriver]); // Re-create interval if selected driver or page changes

  const handleLogout = () => { logout(); navigate('/login'); };

  // --- FLEET MANAGEMENT LOGIC ---
  const handleAddTruck = (newTruckData: Omit<TruckInterface, 'id'>) => {
      const newTruck: TruckInterface = {
          ...newTruckData,
          id: fleet.length > 0 ? Math.max(...fleet.map(t => t.id)) + 1 : 1,
      };
      // In a real app, this would be an API call.
      // For now, we update local state to simulate.
      setFleet(prevFleet => [newTruck, ...prevFleet]);
      setIsAddModalOpen(false);
  };

  const navItems = [
    { id: 'dashboard', label: 'Revenue Analytics', icon: TrendingUp },
    { id: 'customers', label: 'Customer Insights', icon: Users },
    { id: 'projects', label: 'Project Timeline', icon: Calendar },
    { id: 'team', label: 'Team Performance', icon: Activity },
    { id: 'ops', label: 'Live Operations', icon: Zap },
    { id: 'maps', label: 'Live Tracking', icon: MapIcon },
    { id: 'fleet', label: 'Fleet Management', icon: Truck },
  ];

  const blobVariants: Variants = {
    animate: {
      scale: [1, 1.2, 0.8, 1], rotate: [0, 90, 180, 270, 0],
      x: [0, 50, -50, 0], y: [0, -50, 50, 0],
      transition: { duration: 20, repeat: Infinity, ease: "linear" }
    }
  };

  if (!user || user.role !== 'admin') return null;

  // --- RENDER CONTENT SWITCHER ---
  const renderContent = () => {
    switch (activePage) {
        // 1. REVENUE ANALYTICS (SNETCH UI REDESIGN)
        case 'dashboard':
            const invoices = [
                { id: 'INV-001', client: 'Amazon Logistics', amount: 12450, status: 'Paid', progress: 100 },
                { id: 'INV-002', client: 'Walmart Supply', amount: 8320, status: 'Pending', progress: 50 },
                { id: 'INV-003', client: 'Tesla Motors', amount: 15100, status: 'Paid', progress: 100 },
                { id: 'INV-004', client: 'Home Depot', amount: 6750, status: 'Paid', progress: 100 },
                { id: 'INV-005', client: 'Sysco Foods', amount: 9200, status: 'Processing', progress: 75 },
                { id: 'INV-006', client: 'PepsiCo', amount: 7800, status: 'Overdue', progress: 25 },
            ];

            if (!selectedInvoice && invoices.length > 0) {
                setSelectedInvoice(invoices[0]);
            }

            return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
                    {/* Left Panel: Financial Navigator */}
                    <div className="lg:col-span-3 bg-black/20 border border-white/5 rounded-2xl p-4 flex flex-col space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                        <h3 className="text-sm font-bold text-slate-300 px-2">Financial Navigator</h3>
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-white"><ChevronDown size={14} /><Folder size={16} className="text-purple-400" /> Fiscal Year 2024</div>
                            <div className="pl-6 space-y-1">
                                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-white"><ChevronDown size={14} /><Folder size={16} className="text-purple-400" /> Quarter 4</div>
                                <div className="pl-6 space-y-1 text-slate-400">
                                    <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer"><FileText size={16} /> October</div>
                                    <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer"><FileText size={16} /> November</div>
                                    <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer"><FileText size={16} /> December</div>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-white"><ChevronRight size={14} /><Folder size={16} className="text-blue-400" /> Revenue Streams</div>
                        </div>
                        <div className="space-y-1">
                            <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-white"><ChevronRight size={14} /><Folder size={16} className="text-green-400" /> Top Clients</div>
                        </div>
                    </div>

                    {/* Center Panel: Main Workspace */}
                    <div className="lg:col-span-6 flex flex-col gap-6 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                        <div className="flex items-center justify-between">
                             <h2 className="text-xl font-bold text-white">Q4 Invoices</h2>
                             <div className="flex items-center gap-2">
                                <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-slate-300 hover:bg-white/10">Export</button>
                                <button className="px-3 py-1.5 bg-purple-600 border border-purple-500 rounded-lg text-xs font-bold text-white hover:bg-purple-500 flex items-center gap-1"><Plus size={14} /> New Invoice</button>
                             </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                             {[{l:'Total', v:'$59.6k'}, {l:'Paid', v:'$34.3k'}, {l:'Pending', v:'$8.3k'}, {l:'Overdue', v:'$7.8k'}].map(s=>(
                                <div key={s.l} className="p-3 rounded-xl bg-black/20 border border-white/5"><p className="text-[10px] text-slate-400 uppercase font-bold">{s.l}</p><p className="text-lg font-black text-white">{s.v}</p></div>
                             ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             {invoices.map(inv => (
                                <div key={inv.id} onClick={() => setSelectedInvoice(inv)} className={`p-4 rounded-2xl border transition-all cursor-pointer group ${selectedInvoice?.id === inv.id ? 'bg-white/10 border-purple-500/50' : 'bg-black/20 border-white/5 hover:border-white/10'}`}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-bold text-white">{inv.client}</p>
                                            <p className="text-xs text-slate-400 font-mono">{inv.id}</p>
                                        </div>
                                        <button className="p-1 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-white"><MoreHorizontal size={16} /></button>
                                    </div>
                                    <div className="flex justify-between items-end mt-4">
                                        <div>
                                            <p className="text-xl font-black text-white">${inv.amount.toLocaleString()}</p>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                                inv.status === 'Paid' ? 'bg-green-500/20 text-green-400' :
                                                inv.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                                inv.status === 'Processing' ? 'bg-blue-500/20 text-blue-400' : 'bg-red-500/20 text-red-400'
                                            }`}>{inv.status}</span>
                                        </div>
                                        <div className="flex -space-x-2">{[1,2,3].map(i=>(<div key={i} className="w-6 h-6 rounded-full bg-slate-700 border-2 border-slate-800"></div>))}</div>
                                    </div>
                                    <div className="w-full h-1 bg-white/10 rounded-full mt-3 overflow-hidden"><div className="h-full bg-purple-500" style={{width: `${inv.progress}%`}}></div></div>
                                </div>
                             ))}
                        </div>
                    </div>

                    {/* Right Panel: Inspector */}
                    <AnimatePresence>
                    {selectedInvoice && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="lg:col-span-3 bg-black/20 border border-white/5 rounded-2xl p-4 flex flex-col space-y-4 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                            <h3 className="text-sm font-bold text-slate-300 px-2">Inspector: {selectedInvoice.id}</h3>
                            <div className="p-4 rounded-xl bg-white/5">
                                <p className="text-xs text-slate-400 font-bold">Client</p>
                                <p className="text-white font-bold">{selectedInvoice.client}</p>
                            </div>
                             <div className="p-4 rounded-xl bg-white/5">
                                <p className="text-xs text-slate-400 font-bold">Total Amount</p>
                                <p className="text-white font-bold text-2xl">${selectedInvoice.amount.toLocaleString()}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5">
                                <p className="text-xs text-slate-400 font-bold mb-2">Line Items</p>
                                <div className="text-sm space-y-2 text-slate-300">
                                    <div className="flex justify-between"><span>Port Drayage Fee</span><span className="font-mono">$8,000</span></div>
                                    <div className="flex justify-between"><span>Fuel Surcharge</span><span className="font-mono">$1,200</span></div>
                                    <div className="flex justify-between border-t border-white/10 pt-2 mt-2 font-bold text-white"><span>Total</span><span className="font-mono">${selectedInvoice.amount.toLocaleString()}</span></div>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 flex-1">
                                <p className="text-xs text-slate-400 font-bold mb-2">Activity Feed</p>
                                <div className="space-y-3 text-xs">
                                    <div className="flex gap-2"><div className="w-6 h-6 rounded-full bg-slate-700 text-xs flex items-center justify-center">TA</div><p className="text-slate-300"><span className="font-bold text-white">Tanzim Ahmed</span> created invoice.</p></div>
                                    <div className="flex gap-2"><MessageIcon size={14} className="mt-1 text-slate-500 shrink-0"/><p className="text-slate-300">Client viewed the invoice.</p></div>
                                    <div className="flex gap-2"><Paperclip size={14} className="mt-1 text-slate-500 shrink-0"/><p className="text-slate-300">Attached: <span className="font-bold text-white underline">bill_of_lading.pdf</span></p></div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                    </AnimatePresence>
                </div>
            );

        // 2. CUSTOMER INSIGHTS
        case 'customers':
            return (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Sidebar Content */}
                    <div className="space-y-6">
                        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                            <h3 className="font-bold text-white mb-4">Client Overview</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-4 rounded-2xl bg-white/5">
                                    <div><p className="text-slate-400 text-xs uppercase">Total Clients</p><p className="text-2xl font-black text-white">842</p></div>
                                    <Users className="text-blue-400" />
                                </div>
                                <div className="flex justify-between items-center p-4 rounded-2xl bg-white/5">
                                    <div><p className="text-slate-400 text-xs uppercase">New (Oct)</p><p className="text-2xl font-black text-green-400">+28</p></div>
                                    <ArrowUpRight className="text-green-400" />
                                </div>
                                <div className="flex justify-between items-center p-4 rounded-2xl bg-white/5">
                                    <div><p className="text-slate-400 text-xs uppercase">Churn Rate</p><p className="text-2xl font-black text-red-400">1.2%</p></div>
                                    <ArrowDownRight className="text-red-400" />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md h-[300px]">
                            <h3 className="font-bold text-white mb-4 text-center">Client Segmentation</h3>
                            <div className="h-[200px]">
                                <Doughnut data={{
                                    labels: ['Importers', 'Exporters', 'Domestic', '3PL'],
                                    datasets: [{ data: [40, 25, 20, 15], backgroundColor: ['#3b82f6', '#a855f7', '#f97316', '#10b981'], borderColor: 'transparent' }]
                                }} options={{...chartOptions, plugins: { legend: { position: 'bottom', labels: { color: 'white', padding: 20 } } }}} />
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                            <h3 className="font-bold text-white mb-6">Geographic Density (Top States)</h3>
                            <div className="space-y-3">
                                {[{ s: 'New Jersey', v: 85 }, { s: 'New York', v: 72 }, { s: 'Pennsylvania', v: 45 }, { s: 'California', v: 30 }].map((geo, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <span className="w-24 text-sm text-slate-300 font-bold">{geo.s}</span>
                                        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${geo.v}%` }} className="h-full bg-purple-500 rounded-full" />
                                        </div>
                                        <span className="text-xs text-slate-400 font-mono">{geo.v}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden">
                            <div className="p-6 border-b border-white/5"><h3 className="font-bold text-white">Top 15 Clients by Revenue</h3></div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-400 uppercase bg-white/5">
                                        <tr><th className="px-6 py-3">Company</th><th className="px-6 py-3">Total Spent</th><th className="px-6 py-3">Last Order</th><th className="px-6 py-3">Rating</th></tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {[
                                            { n: 'Amazon Logistics', s: '$4.2M', d: 'Yesterday', r: 5.0 },
                                            { n: 'Target Corp', s: '$2.8M', d: '2 days ago', r: 4.8 },
                                            { n: 'Costco Wholesale', s: '$1.9M', d: 'Oct 20', r: 4.9 },
                                            { n: 'PepsiCo', s: '$1.5M', d: 'Oct 18', r: 4.7 },
                                            { n: 'Samsung Electronics', s: '$900k', d: 'Oct 15', r: 5.0 },
                                        ].map((c, i) => (
                                            <tr key={i} className="hover:bg-white/5">
                                                <td className="px-6 py-4 font-bold text-white flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-[10px]">{c.n[0]}</div>
                                                    {c.n}
                                                </td>
                                                <td className="px-6 py-4 text-green-400 font-mono font-bold">{c.s}</td>
                                                <td className="px-6 py-4 text-slate-400">{c.d}</td>
                                                <td className="px-6 py-4 text-yellow-400 font-bold">★ {c.r}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            );

        // 3. PROJECT TIMELINE (Gantt)
        case 'projects':
            return (
                <div className="space-y-8">
                    {/* Timeline Visualization */}
                    <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-x-auto">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-white text-xl">Live Shipment Timeline (Gantt View)</h3>
                            <div className="flex gap-4 text-xs font-bold">
                                <span className="flex items-center gap-2"><span className="w-3 h-3 bg-green-500 rounded"></span> On-Time</span>
                                <span className="flex items-center gap-2"><span className="w-3 h-3 bg-yellow-500 rounded"></span> At Risk</span>
                                <span className="flex items-center gap-2"><span className="w-3 h-3 bg-red-500 rounded"></span> Critical</span>
                            </div>
                        </div>
                        
                        {/* Gantt Header */}
                        <div className="grid grid-cols-12 gap-2 mb-4 text-xs text-slate-500 font-bold uppercase border-b border-white/5 pb-2 min-w-[800px]">
                            <div className="col-span-2">Shipment ID</div>
                            <div className="col-span-1">Pickup</div>
                            <div className="col-span-2 text-center">In Transit</div>
                            <div className="col-span-2 text-center">Port/Customs</div>
                            <div className="col-span-2 text-center">Last Mile</div>
                            <div className="col-span-1 text-right">Delivery</div>
                            <div className="col-span-2 text-right">Status</div>
                        </div>

                        {/* Gantt Rows */}
                        <div className="space-y-4 min-w-[800px]">
                            {[
                                { id: "DBD-8832", start: 0, width: 80, color: "bg-green-500", status: "On Time" },
                                { id: "DBD-9921", start: 20, width: 40, color: "bg-yellow-500", status: "Delayed @ Customs" },
                                { id: "DBD-1102", start: 10, width: 90, color: "bg-green-500", status: "Arriving Soon" },
                                { id: "DBD-7743", start: 0, width: 20, color: "bg-blue-500", status: "Just Picked Up" },
                                { id: "DBD-0070", start: 60, width: 10, color: "bg-red-500", status: "Held at Port" },
                            ].map((row, i) => (
                                <div key={i} className="grid grid-cols-12 gap-2 items-center group hover:bg-white/5 p-2 rounded-lg transition-colors">
                                    <div className="col-span-2 font-mono text-sm text-white font-bold">{row.id}</div>
                                    <div className="col-span-8 h-3 bg-white/5 rounded-full overflow-hidden relative">
                                        <motion.div 
                                            initial={{ width: 0 }} 
                                            animate={{ width: `${row.width}%` }} 
                                            transition={{ duration: 1, delay: i * 0.1 }}
                                            className={`h-full rounded-full absolute top-0 left-0 ${row.color}`}
                                            style={{ left: `${row.start}%` }}
                                        />
                                    </div>
                                    <div className="col-span-2 text-right">
                                        <span className={`text-xs font-bold px-2 py-1 rounded ${row.color.replace('bg-', 'text-').replace('500', '400')} bg-white/5`}>{row.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Upcoming Milestones Table */}
                    <div className="rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden">
                        <div className="p-6 border-b border-white/5"><h3 className="font-bold text-white">Upcoming Milestones (Next 7 Days)</h3></div>
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-400 uppercase bg-white/5">
                                <tr><th className="px-6 py-3">Order ID</th><th className="px-6 py-3">Vessel/Flight</th><th className="px-6 py-3">ETA</th><th className="px-6 py-3">Stage</th></tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {[
                                    { id: '#SHP-202', v: 'Maersk Sealand', eta: 'Oct 26, 14:00', s: 'Vessel Arrival' },
                                    { id: '#SHP-205', v: 'Evergreen A', eta: 'Oct 27, 09:00', s: 'Container Unloading' },
                                    { id: '#SHP-208', v: 'MSC Oscar', eta: 'Oct 28, 18:30', s: 'Customs Inspection' },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-white/5">
                                        <td className="px-6 py-4 text-white font-mono">{row.id}</td>
                                        <td className="px-6 py-4 text-slate-300">{row.v}</td>
                                        <td className="px-6 py-4 text-orange-400 font-bold">{row.eta}</td>
                                        <td className="px-6 py-4 text-blue-400 font-bold">{row.s}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );

        // 4. TEAM PERFORMANCE
        case 'team':
            return (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                            <p className="text-slate-400 text-xs uppercase font-bold">Total Tasks Completed</p>
                            <p className="text-3xl font-black text-white mt-1">1,240 <span className="text-sm font-normal text-green-400">+15%</span></p>
                        </div>
                        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                            <p className="text-slate-400 text-xs uppercase font-bold">On-Time Delivery %</p>
                            <p className="text-3xl font-black text-white mt-1">98.5% <span className="text-sm font-normal text-slate-500">target: 98%</span></p>
                        </div>
                        <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
                            <p className="text-slate-400 text-xs uppercase font-bold">Team Efficiency</p>
                            <p className="text-3xl font-black text-purple-400 mt-1">A+ <span className="text-sm font-normal text-white">Peak Level</span></p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden">
                            <div className="p-6 border-b border-white/5 flex justify-between">
                                <h3 className="font-bold text-white">Top Performers Leaderboard</h3>
                                <button className="text-xs font-bold text-purple-400">Export Data</button>
                            </div>
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-400 uppercase bg-white/5">
                                    <tr><th className="px-6 py-3">Rank</th><th className="px-6 py-3">Driver</th><th className="px-6 py-3">Completed</th><th className="px-6 py-3">Rating</th><th className="px-6 py-3">Bonus</th></tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {[
                                        { r: 1, n: 'Mike Reynolds', j: 142, rt: 5.0, b: 'Eligible' },
                                        { r: 2, n: 'Sarah Connor', j: 138, rt: 4.9, b: 'Eligible' },
                                        { r: 3, n: 'John Wick', j: 135, rt: 4.9, b: 'Eligible' },
                                        { r: 4, n: 'Ellen Ripley', j: 120, rt: 4.8, b: 'Near' },
                                        { r: 5, n: 'James Bond', j: 118, rt: 4.7, b: 'No' },
                                    ].map((d, i) => (
                                        <tr key={i} className="hover:bg-white/5">
                                            <td className="px-6 py-4 font-black text-white">#{d.r}</td>
                                            <td className="px-6 py-4 flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white">{d.n[0]}</div>
                                                <span className="text-slate-300 font-bold">{d.n}</span>
                                            </td>
                                            <td className="px-6 py-4 text-blue-400 font-bold">{d.j}</td>
                                            <td className="px-6 py-4 text-yellow-400 font-bold">★ {d.rt}</td>
                                            <td className="px-6 py-4"><span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${d.b === 'Eligible' ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-400'}`}>{d.b}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="space-y-6">
                            <div className="p-6 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md h-[250px]">
                                <h3 className="font-bold text-white mb-4">Dept. Performance</h3>
                                <div className="h-[180px]">
                                    <Bar data={{
                                        labels: ['Ops', 'Sales', 'Support', 'Tech'],
                                        datasets: [{ label: 'Score', data: [95, 88, 92, 98], backgroundColor: ['#3b82f6', '#f97316', '#a855f7', '#10b981'], borderRadius: 6 }]
                                    }} options={{...chartOptions, plugins: { legend: { display: false } }, indexAxis: 'y'}} />
                                </div>
                            </div>
                            
                            {/* Personal Status Grid */}
                            <div className="grid grid-cols-2 gap-3">
                                {[1,2,3,4].map(i => (
                                    <div key={i} className="p-3 rounded-2xl bg-white/5 border border-white/5 flex flex-col items-center text-center">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 mb-2"></div>
                                        <p className="text-xs font-bold text-white">Agent {i}</p>
                                        <span className="text-[10px] text-green-400">● Online</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            );

        // 5. LIVE OPERATIONS
        case 'ops':
            return (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
                    {/* Left Column: Stats & Table */}
                    <div className="lg:col-span-2 flex flex-col gap-6 overflow-hidden">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { l: 'Trucks Active', v: 42, c: 'text-green-400', bg: 'bg-green-500/10' },
                                { l: 'In Port', v: 12, c: 'text-blue-400', bg: 'bg-blue-500/10' },
                                { l: 'Customs Hold', v: 3, c: 'text-red-400', bg: 'bg-red-500/10' },
                                { l: 'Delivered', v: 156, c: 'text-purple-400', bg: 'bg-purple-500/10' },
                            ].map((s, i) => (
                                <div key={i} className={`p-6 rounded-2xl border border-white/5 backdrop-blur-md ${s.bg}`}>
                                    <p className="text-slate-400 text-xs font-bold uppercase">{s.l}</p>
                                    <p className={`text-3xl font-black mt-1 ${s.c}`}>{s.v}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex-1 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md overflow-hidden flex flex-col">
                            <div className="p-6 border-b border-white/5"><h3 className="font-bold text-white">Today's Delivery Manifest</h3></div>
                            <div className="flex-1 overflow-y-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-400 uppercase bg-white/5 sticky top-0 backdrop-blur-md">
                                        <tr><th className="px-6 py-3">Time</th><th className="px-6 py-3">Order</th><th className="px-6 py-3">Location</th><th className="px-6 py-3">Status</th><th className="px-6 py-3">Driver</th></tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {[...Array(10)].map((_, i) => (
                                            <tr key={i} className="hover:bg-white/5">
                                                <td className="px-6 py-3 text-slate-400 font-mono">09:{30 + i} AM</td>
                                                <td className="px-6 py-3 text-white font-bold">#DEL-{8800+i}</td>
                                                <td className="px-6 py-3 text-slate-300">Warehouse {String.fromCharCode(65+i)}</td>
                                                <td className="px-6 py-3"><span className="text-green-400 text-xs font-bold bg-green-500/10 px-2 py-1 rounded">DELIVERED</span></td>
                                                <td className="px-6 py-3 text-slate-300">Driver {i+1}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Live Feed */}
                    <div className="rounded-3xl bg-black/20 border border-white/10 backdrop-blur-md flex flex-col overflow-hidden h-full">
                        <div className="p-6 border-b border-white/5 bg-white/5 flex justify-between items-center">
                            <h3 className="font-bold text-white flex items-center gap-2"><Zap size={18} className="text-yellow-400" /> Live Ops Feed</h3>
                            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                            {liveFeedData.map((item, i) => (
                                <motion.div 
                                    key={item.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                                >
                                    <div className="flex justify-between mb-2">
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                                            item.type === 'success' ? 'bg-green-500/20 text-green-400' :
                                            item.type === 'warning' ? 'bg-yellow-500/20 text-yellow-400' :
                                            item.type === 'info' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-500/20 text-slate-400'
                                        }`}>{item.type}</span>
                                        <span className="text-[10px] text-slate-500">{item.time}</span>
                                    </div>
                                    <p className="text-sm text-slate-200 leading-snug">{item.text}</p>
                                </motion.div>
                            ))}
                            <div className="text-center text-xs text-slate-500 pt-4">Listening for events...</div>
                        </div>
                    </div>
                </div>
            );

        // 6. FLEET MANAGEMENT
        case 'fleet':
            return <FleetManagement fleet={fleet} onAddClick={() => setIsAddModalOpen(true)} />;

        default:
            return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#0f172a] text-white overflow-hidden font-sans relative selection:bg-purple-500 selection:text-white">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]"></div>
            <motion.div variants={blobVariants} animate="animate" className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]"></motion.div>
            <motion.div variants={blobVariants} animate="animate" transition={{ delay: 5 }} className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]"></motion.div>
        </div>

        {/* Sidebar */}
        <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="w-64 z-20 flex flex-col border-r border-white/5 bg-white/5 backdrop-blur-xl"
        >
            <div className="p-6 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg"></div>
                    <span className="font-bold text-lg tracking-wide">DBD<span className="text-purple-400">INTERNAL</span></span>
                </div>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                            activePage === item.id 
                            ? 'bg-white/10 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] border border-white/10' 
                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                        }`}
                    >
                        <item.icon size={20} className={`transition-colors ${activePage === item.id ? 'text-purple-400' : 'group-hover:text-purple-300'}`} />
                        <span className="font-medium text-sm">{item.label}</span>
                        {activePage === item.id && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]" />}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-white/5">
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium text-sm">Sign Out</span>
                </button>
            </div>
        </motion.div>

        {/* Main Content Area */}
        <div className="flex-1 z-10 flex flex-col overflow-hidden relative">
            
            {/* Top Bar */}
            <header className={`h-20 border-b border-white/5 bg-white/[0.02] backdrop-blur-md flex items-center justify-between px-8 ${activePage === 'maps' ? 'absolute top-0 left-0 right-0 z-30 border-none bg-transparent pointer-events-none' : ''}`}>
                <div className={activePage === 'maps' ? 'opacity-0' : 'opacity-100'}>
                    <h1 className="text-2xl font-bold text-white tracking-tight">
                        {navItems.find(n => n.id === activePage)?.label}
                    </h1>
                    <p className="text-xs text-slate-400">Last updated: Just now</p>
                </div>
                <div className={`flex items-center gap-6 ${activePage === 'maps' ? 'pointer-events-auto bg-black/20 backdrop-blur-md p-2 rounded-full border border-white/10 mr-4 mt-4' : ''}`}>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                        <input type="text" placeholder="Search data..." className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-purple-500/50 transition-colors w-64" />
                    </div>
                    <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
                        <Bell size={20} className="text-slate-300" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    </button>
                    <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-bold text-white">Tanzim Ahmed</p>
                            <p className="text-xs text-purple-400 font-medium">Administrator</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 to-blue-600 p-[2px]">
                            <img src="https://scontent.fdac142-1.fna.fbcdn.net/v/t39.30808-6/555535057_122239012064163408_3563762104986663320_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=fOScfdjC1jgQ7kNvwFFoc2E&_nc_oc=AdmYehH5sZCftwDwlwLiafcdH6z21s6tXEoksgkpkhFjdDalHn_Z824BuGk42gTOH60&_nc_zt=23&_nc_ht=scontent.fdac142-1.fna&_nc_gid=oSeWH-Pdkl7AGEMI9owm9g&oh=00_AfhFCZwSBP7JAkehc8ioGOqJFtDqvQayr4Ur05EOB2Pi6g&oe=6928D953" alt="Admin" className="rounded-full w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Content Scroll Area */}
            <main className={`flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent ${activePage === 'maps' ? 'p-0' : 'p-8'}`}>
                <AnimatePresence mode="wait">
                    {isLoading ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex items-center justify-center">
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                                <p className="text-purple-300 text-sm font-mono animate-pulse">DECRYPTING SECURE DATA...</p>
                            </div>
                        </motion.div>
                    ) : (
                        // RENDER MAPS EXPLICITLY OR OTHER CONTENT
                        activePage === 'maps' ? (
                            <motion.div 
                                key="maps" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
                                className="w-full h-full relative"
                            >
                                <div ref={mapContainerRef} className="w-full h-full z-0" />
                                {/* Map Sidebar Overlay */}
                                <div className="absolute top-4 left-4 bottom-4 w-80 bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl flex flex-col shadow-2xl z-10 overflow-hidden">
                                    <div className="p-6 border-b border-white/10">
                                        <h2 className="text-xl font-bold text-white flex items-center gap-2"><MapIcon size={20} className="text-purple-400" /> Live Fleet</h2>
                                        <p className="text-xs text-slate-400 mt-1">Real-time US Operations</p>
                                        
                                        {/* Total Trucks Count */}
                                        <div className="mt-4 bg-white/5 rounded-xl p-3 border border-white/5 flex justify-between items-center">
                                            <span className="text-xs text-slate-400 font-bold uppercase">Total Trucks</span>
                                            <span className="text-lg font-black text-white">1,363</span>
                                        </div>

                                        <div className="flex gap-2 mt-4">
                                            {['all', 'moving', 'stopped'].map(f => (
                                                <button key={f} onClick={() => setMapFilter(f)} className={`text-[10px] font-bold uppercase px-3 py-1 rounded-full border transition-all ${mapFilter === f ? 'bg-purple-600 border-purple-500 text-white' : 'border-white/10 text-slate-400 hover:bg-white/5'}`}>{f}</button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex-1 overflow-y-auto p-4 space-y-2">
                                        {driversList.filter(d => mapFilter === 'all' || d.status === mapFilter).map(driver => (
                                            <div key={driver.id} onClick={() => { setSelectedDriver(driver); mapInstanceRef.current?.flyTo([driver.lat, driver.lng], 8); }} className={`p-4 rounded-xl border transition-all cursor-pointer hover:bg-white/5 group ${selectedDriver?.id === driver.id ? 'bg-white/10 border-purple-500/50' : 'border-white/5 bg-white/[0.02]'}`}>
                                                <div className="flex justify-between items-center mb-2"><span className="font-bold text-white text-sm">{driver.truck}</span><span className={`w-2 h-2 rounded-full ${driver.status === 'moving' ? 'bg-green-500 animate-pulse' : driver.status === 'loading' ? 'bg-yellow-500' : 'bg-red-500'}`}></span></div>
                                                <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">{driver.name.charAt(0)}</div><div><p className="text-xs text-slate-300 font-medium">{driver.name}</p><p className="text-[10px] text-slate-500">{driver.loc}</p></div></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                {/* Map Detail Popup */}
                                <AnimatePresence>
                                    {selectedDriver && (
                                        <motion.div initial={{ opacity: 0, scale: 0.9, x: 50 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9, x: 50 }} className="absolute top-4 right-4 bottom-4 w-96 bg-slate-900/70 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl z-20 flex flex-col overflow-hidden">
                                            <div className="h-40 bg-purple-900/20 relative overflow-hidden">
                                                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90"></div>
                                                <button onClick={() => setSelectedDriver(null)} className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-black/60 rounded-full text-white transition-colors backdrop-blur-md border border-white/10"><X size={16} /></button>
                                                <div className="absolute bottom-4 left-6"><h2 className="text-2xl font-black text-white">{selectedDriver.truck}</h2><p className="text-purple-300 text-xs font-bold uppercase tracking-wider">Volvo VNL 860 • 2024</p></div>
                                            </div>
                                            <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                                                <div className="flex items-center gap-4"><div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 border border-white/10 p-0.5"><img src={`https://ui-avatars.com/api/?name=${selectedDriver.name}&background=random`} className="w-full h-full rounded-xl" alt="Driver" /></div><div><h3 className="font-bold text-white text-lg">{selectedDriver.name}</h3><div className="flex items-center gap-1 text-xs text-slate-400"><Shield size={12} className="text-green-400" /> CDL Class A</div></div></div>
                                                <div className="grid grid-cols-2 gap-3"><div className="bg-white/5 p-3 rounded-xl border border-white/5"><p className="text-[10px] text-slate-400 uppercase font-bold">Speed</p><p className="text-xl font-mono font-bold text-white">{selectedDriver.speed} <span className="text-xs text-slate-500">MPH</span></p></div><div className="bg-white/5 p-3 rounded-xl border border-white/5"><p className="text-[10px] text-slate-400 uppercase font-bold">ETA</p><p className="text-xl font-mono font-bold text-green-400">{selectedDriver.eta}</p></div></div>
                                                <div className="grid grid-cols-2 gap-4"><button className="py-3 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-green-600/20"><Phone size={16} /> Call</button><button className="py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors border border-white/10"><MessageSquare size={16} /> Chat</button></div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ) : (
                            <motion.div key={activePage} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
                                {renderContent()}
                            </motion.div>
                        )
                    )}
                </AnimatePresence>
                 <AnimatePresence>
                    {isAddModalOpen && <AddTruckModal onAdd={handleAddTruck} onClose={() => setIsAddModalOpen(false)} />}
                </AnimatePresence>
            </main>
        </div>
    </div>
  );
};

const FleetManagement = ({ fleet, onAddClick }: { fleet: TruckInterface[], onAddClick: () => void }) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Fleet Management ({fleet.length} trucks)</h2>
                <button onClick={onAddClick} className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-sm font-bold shadow-lg shadow-purple-600/20">
                    <Plus size={16} /> Add New Truck
                </button>
            </div>
            <div className="bg-black/20 border border-white/5 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="text-xs text-slate-400 uppercase bg-white/5">
                            <tr>
                                <th className="px-6 py-3 text-left">Truck</th>
                                <th className="px-6 py-3 text-left">Type</th>
                                <th className="px-6 py-3 text-left">Payload</th>
                                <th className="px-6 py-3 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {fleet.map(truck => (
                                <tr key={truck.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-4">
                                            <img src={truck.imageUrl} alt={truck.name} className="w-16 h-10 rounded-md object-cover" />
                                            <div>
                                                <div className="font-bold text-white">{truck.name}</div>
                                                <div className="text-xs text-slate-400">{truck.tag}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4"><span className="text-xs font-bold bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full">{truck.type}</span></td>
                                    <td className="px-6 py-4 font-mono text-slate-300">{truck.specs.payload}</td>
                                    <td className="px-6 py-4 text-center">
                                        <button className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10"><Edit size={14} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const AddTruckModal = ({ onAdd, onClose }: { onAdd: (data: Omit<TruckInterface, 'id'>) => void, onClose: () => void }) => {
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        name: '', type: '', tag: '', imageUrl: '', description: '', features: '',
        engine: '', transmission: '', payload: '', dimensions: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        // Simulate API call
        setTimeout(() => {
            const newTruckData = {
                name: formData.name,
                type: formData.type,
                tag: formData.tag,
                imageUrl: formData.imageUrl,
                description: formData.description,
                features: formData.features.split(',').map(f => f.trim()).filter(Boolean),
                specs: {
                    engine: formData.engine,
                    transmission: formData.transmission,
                    payload: formData.payload,
                    dimensions: formData.dimensions,
                }
            };
            onAdd(newTruckData);
            setIsSaving(false);
        }, 1500);
    };

    const inputClass = "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-purple-500/50 transition-colors";

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <motion.form 
                initial={{ scale: 0.9, y: 20 }} 
                animate={{ scale: 1, y: 0 }} 
                exit={{ scale: 0.9, y: 20 }} 
                onClick={e => e.stopPropagation()} 
                onSubmit={handleSubmit}
                className="w-full max-w-2xl bg-slate-900/70 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl max-h-[90vh] flex flex-col"
            >
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <h2 className="text-lg font-bold">Add New Truck</h2>
                    <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-white/10"><X size={18} /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="text-xs text-slate-400 mb-1 block">Name</label><input required name="name" value={formData.name} onChange={handleChange} className={inputClass} /></div>
                        <div><label className="text-xs text-slate-400 mb-1 block">Type</label><input required name="type" value={formData.type} onChange={handleChange} className={inputClass} /></div>
                        <div><label className="text-xs text-slate-400 mb-1 block">Tag</label><input required name="tag" value={formData.tag} onChange={handleChange} className={inputClass} /></div>
                        <div><label className="text-xs text-slate-400 mb-1 block">Image URL</label><input required type="url" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className={inputClass} /></div>
                    </div>
                    <div><label className="text-xs text-slate-400 mb-1 block">Description</label><textarea required name="description" value={formData.description} onChange={handleChange} rows={2} className={inputClass}></textarea></div>
                    <div><label className="text-xs text-slate-400 mb-1 block">Features (comma-separated)</label><input required name="features" value={formData.features} onChange={handleChange} className={inputClass} /></div>
                    <fieldset className="border border-white/10 rounded-xl p-4 pt-2"><legend className="text-xs text-slate-400 px-2">Specifications</legend><div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="text-xs text-slate-400 mb-1 block">Engine</label><input required name="engine" value={formData.engine} onChange={handleChange} className={inputClass} /></div>
                        <div><label className="text-xs text-slate-400 mb-1 block">Transmission</label><input required name="transmission" value={formData.transmission} onChange={handleChange} className={inputClass} /></div>
                        <div><label className="text-xs text-slate-400 mb-1 block">Payload</label><input required name="payload" value={formData.payload} onChange={handleChange} className={inputClass} /></div>
                        <div><label className="text-xs text-slate-400 mb-1 block">Dimensions</label><input required name="dimensions" value={formData.dimensions} onChange={handleChange} className={inputClass} /></div>
                    </div></fieldset>
                </div>
                <div className="p-6 border-t border-white/10 flex justify-end gap-4">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-bold text-slate-300 hover:bg-white/10">Cancel</button>
                    <button type="submit" disabled={isSaving} className="px-4 py-2 bg-purple-600 border border-purple-500 rounded-lg text-sm font-bold text-white hover:bg-purple-500 flex items-center gap-2 disabled:opacity-50">
                        {isSaving ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />} Save Truck
                    </button>
                </div>
            </motion.form>
        </motion.div>
    );
};

export default InternalDashboard;