import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Truck, Clock, FileText, CreditCard, BarChart2, Settings, Bell, ExternalLink, Star, Anchor, Container, Upload, Video, Shield, Search, AlertCircle, Zap, Calendar, ChevronRight, MapPin, Wallet, Plus, Download, CheckCircle2, Printer } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Bar, Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  PointElement, 
  LineElement,
  BarController,
  LineController 
} from 'chart.js';
import InvoiceModal from '../components/InvoiceModal';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  PointElement, 
  LineElement,
  BarController,
  LineController
);

const activeShipments = [ { id: "DBD-8834", origin: "Newark, NJ", dest: "Trenton, NJ", status: "En Route", eta: "2:30 PM", progress: 65 }, { id: "DBD-9211", origin: "Bronx, NY", dest: "Stamford, CT", status: "Loading", eta: "6:00 PM", progress: 15 } ];
const portHauls = [ { id: "PORT-2991", container: "MSKU-8821", port: "Port of NY/NJ", terminal: "APM Terminals", status: "Customs Cleared", type: "Import" }, { id: "PORT-3002", container: "CMAU-1102", port: "Port of Newark", terminal: "PNCT", status: "At Gate", type: "Export" } ];

const bookingHistory = [
    { id: "DBD-7592", origin: "Brooklyn, NY", dest: "Philadelphia, PA", date: "2023-10-15", status: "Completed", cost: 450.75 },
    { id: "DBD-7410", origin: "Newark, NJ", dest: "Boston, MA", date: "2023-10-11", status: "Completed", cost: 820.00 },
    { id: "DBD-7305", origin: "Jersey City, NJ", dest: "Newark, NJ", date: "2023-10-05", status: "Canceled", cost: 0 },
    { id: "DBD-7299", origin: "Queens, NY", dest: "Allentown, PA", date: "2023-09-28", status: "Completed", cost: 380.50 },
];

const invoices = [
    { id: "INV-2023-1015", bookingId: "DBD-7592", date: "2023-10-16", amount: 450.75, status: "Paid" },
    { id: "INV-2023-1011", bookingId: "DBD-7410", date: "2023-10-12", amount: 820.00, status: "Paid" },
    { id: "INV-2023-0928", bookingId: "DBD-7299", date: "2023-09-29", amount: 380.50, status: "Paid" },
];

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [serviceTab, setServiceTab] = useState<'general' | 'port'>('general');
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'invoices' | 'analytics'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);

  const handleLogout = () => { logout(); navigate('/login'); };
  if (!user) return null;

  const TabButton = ({ id, icon: Icon, label }: any) => (
    <button onClick={() => setActiveTab(id)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === id ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500 hover:bg-slate-100'}`}><Icon size={20} /> {label}</button>
  );

  const filteredHistory = bookingHistory.filter(item => 
    item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.dest.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="min-h-screen bg-slate-50 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center mb-8">
              <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200 flex gap-2">
                  <button onClick={() => setServiceTab('general')} className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${serviceTab === 'general' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}><Truck size={18} /> General Freight</button>
                  <button onClick={() => setServiceTab('port')} className={`px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${serviceTab === 'port' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}><Anchor size={18} /> Port Logistics</button>
              </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3 space-y-6">
              
              {/* User Profile Card */}
              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 text-center">
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center font-bold text-3xl mx-auto mb-4 ${serviceTab === 'port' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>{user.firstName ? user.firstName.charAt(0) : user.name.charAt(0)}</div>
                  <h2 className="font-black text-slate-900 text-lg">{user.name}</h2>
                  <p className="text-slate-500 text-sm mb-4">{user.company}</p>
                  <div className="flex justify-center gap-2"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">Verified</span><span className={`px-2 py-1 rounded text-xs font-bold ${serviceTab === 'port' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>{serviceTab === 'port' ? 'Importer' : 'Premium'}</span></div>
              </div>

              {/* Wallet Card */}
              <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500 rounded-full blur-[40px] opacity-20 -mr-4 -mt-4"></div>
                  <div className="flex items-center gap-2 mb-2 opacity-80">
                      <Wallet size={16} /> <span className="text-xs font-bold uppercase tracking-wider">DBD Wallet</span>
                  </div>
                  <p className="text-3xl font-black mb-4">${user.walletBalance.toFixed(2)}</p>
                  <button className="w-full bg-white/10 hover:bg-white/20 transition-colors py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2">
                      <Plus size={14} /> Add Funds
                  </button>
              </div>

              <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 space-y-2">
                  <TabButton id="overview" icon={serviceTab === 'port' ? Container : Truck} label={serviceTab === 'port' ? 'Port Dashboard' : 'Active Deliveries'} />
                  <TabButton id="history" icon={Clock} label="History" />
                  <TabButton id="invoices" icon={FileText} label="Invoices" />
                  <TabButton id="analytics" icon={BarChart2} label="Analytics" />
                  <div className="h-px bg-slate-100 my-2" /><button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"><Settings size={20} /> Settings</button>
              </div>
            </div>

            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                {serviceTab === 'port' && activeTab === 'overview' && (
                    <motion.div key="port-overview" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
                        <div className="flex justify-between items-center"><h1 className="text-2xl font-black text-slate-900">Port Logistics Center</h1><button className="px-4 py-2 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-50 flex items-center gap-2"><ExternalLink size={16} /> Partner APIs</button></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-6 rounded-2xl shadow-lg text-white"><div className="flex justify-between items-start mb-4"><div className="p-2 bg-white/10 rounded-lg"><Anchor size={20} /></div><span className="bg-blue-500/30 text-xs font-bold px-2 py-1 rounded">Live</span></div><p className="text-3xl font-black mb-1">4</p><p className="text-blue-200 text-xs font-bold uppercase">Active Containers</p></div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"><p className="text-xs font-bold text-slate-400 uppercase mb-2">Avg Customs Time</p><p className="text-3xl font-black text-slate-900">4.2h</p><p className="text-xs text-green-600 font-bold mt-1">↓ 15% vs last month</p></div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"><p className="text-xs font-bold text-slate-400 uppercase mb-2">Demurrage Saved</p><p className="text-3xl font-black text-slate-900">$1.2k</p><p className="text-xs text-slate-400 mt-1">This quarter</p></div>
                        </div>
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6"><h3 className="font-bold text-slate-900 mb-6">Active Port Hauls</h3><div className="space-y-4">{portHauls.map(haul => (<div key={haul.id} className="flex flex-col md:flex-row items-center gap-6 p-4 bg-slate-50 rounded-2xl border border-slate-100"><div className="flex items-center gap-4 flex-1"><div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-blue-600 border border-slate-100"><Container size={24} /></div><div><div className="flex items-center gap-2"><h4 className="font-bold text-slate-900">{haul.container}</h4><span className="text-xs font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{haul.type}</span></div><p className="text-xs text-slate-500">{haul.port} • {haul.terminal}</p></div></div><div className="flex-1"><div className="flex justify-between text-xs font-bold mb-1"><span className="text-slate-400">Status</span><span className="text-blue-600">{haul.status}</span></div><div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden"><div className="h-full bg-blue-500 w-2/3 rounded-full"></div></div></div><div className="flex gap-2"><button className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-xs">Track</button></div></div>))}</div></div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[{ icon: Upload, label: "Upload Docs", color: "text-blue-600" }, { icon: Calendar, label: "Appointments", color: "text-purple-600" }, { icon: Video, label: "Port Cams", color: "text-red-600" }, { icon: Shield, label: "Insurance", color: "text-green-600" }, { icon: FileText, label: "Tariff Calc", color: "text-orange-600" }, { icon: AlertCircle, label: "File Claim", color: "text-pink-600" }, { icon: Zap, label: "API Status", color: "text-yellow-600" }, { icon: Search, label: "Inspection", color: "text-cyan-600" }].map((f, i) => (<button key={i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center gap-2 hover:shadow-md"><f.icon className={f.color} size={24} /><span className="text-xs font-bold text-slate-700">{f.label}</span></button>))}</div>
                    </motion.div>
                )}
                {serviceTab === 'general' && activeTab === 'overview' && (
                  <motion.div key="general-overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                      <div className="flex justify-between items-center"><h1 className="text-2xl font-black text-slate-900">General Freight Dashboard</h1><button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm font-bold text-sm text-red-600 hover:bg-red-50"><LogOut size={16} /> Sign Out</button></div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6"><div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"><div className="flex justify-between items-start mb-2"><span className="text-slate-400 text-xs font-bold uppercase">In Transit</span><Truck className="text-orange-500" size={20} /></div><p className="text-3xl font-black text-slate-900">2</p></div><div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"><div className="flex justify-between items-start mb-2"><span className="text-slate-400 text-xs font-bold uppercase">Total Spent</span><CreditCard className="text-green-500" size={20} /></div><p className="text-3xl font-black text-slate-900">$1,450</p></div><div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100"><div className="flex justify-between items-start mb-2"><span className="text-slate-400 text-xs font-bold uppercase">Avg Rating</span><Star className="text-yellow-500" size={20} /></div><p className="text-3xl font-black text-slate-900">4.9</p></div></div>
                      <div><h2 className="text-lg font-bold text-slate-900 mb-4">Live Shipments</h2><div className="space-y-4">{activeShipments.map(s => (<motion.div key={s.id} whileHover={{ scale: 1.01 }} className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6"><div className="flex items-center gap-4 flex-1"><div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600"><Truck size={24} /></div><div><div className="flex items-center gap-2 mb-1"><span className="font-black text-lg text-slate-900">{s.id}</span><span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded uppercase">{s.status}</span></div><div className="flex items-center gap-2 text-sm text-slate-500"><span>{s.origin}</span><ChevronRight size={14} /><span>{s.dest}</span></div></div></div><div className="flex-1 w-full md:w-auto"><div className="flex justify-between text-xs font-bold mb-1"><span className="text-slate-400">Progress</span><span className="text-orange-600">{s.progress}%</span></div><div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div className="h-full bg-orange-600 rounded-full" style={{ width: `${s.progress}%` }}></div></div><p className="text-xs text-slate-400 mt-2">ETA: <span className="text-slate-900 font-bold">{s.eta}</span></p></div><div className="flex gap-2 w-full md:w-auto"><Link to={`/dashboard/live/${s.id}`}><button className="w-full px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-lg flex items-center justify-center gap-2"><MapPin size={16} /> Track</button></Link></div></motion.div>))}</div></div>
                  </motion.div>
                )}
                {activeTab === 'history' && (
                  <motion.div key="history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <h1 className="text-2xl font-black text-slate-900">Booking History</h1>
                      <div className="relative">
                          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input 
                              type="text" 
                              placeholder="Search by ID or location..." 
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 outline-none" 
                          />
                      </div>
                      <div className="space-y-4">
                          {filteredHistory.map(h => (
                              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={h.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
                                  <div className="flex-1 flex items-center gap-4">
                                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${h.status === 'Completed' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                          {h.status === 'Completed' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
                                      </div>
                                      <div>
                                          <p className="font-bold text-slate-800">{h.id}</p>
                                          <p className="text-xs text-slate-500">{h.origin} → {h.dest}</p>
                                      </div>
                                  </div>
                                  <div className="text-center md:text-right">
                                      <p className="font-bold text-slate-800">${h.cost.toFixed(2)}</p>
                                      <p className="text-xs text-slate-500">{h.date}</p>
                                  </div>
                                  <Link to={`/booking-details/${h.id}`}>
                                      <button className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-200">View Details</button>
                                  </Link>
                              </motion.div>
                          ))}
                      </div>
                  </motion.div>
                )}
                 {activeTab === 'invoices' && (
                  <motion.div key="invoices" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                      <h1 className="text-2xl font-black text-slate-900">Invoices</h1>
                      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                          <div className="overflow-x-auto">
                              <table className="w-full text-sm text-left">
                                  <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                                      <tr>
                                          <th className="px-6 py-3 font-bold">Invoice ID</th>
                                          <th className="px-6 py-3 font-bold">Booking ID</th>
                                          <th className="px-6 py-3 font-bold">Date Issued</th>
                                          <th className="px-6 py-3 font-bold">Amount</th>
                                          <th className="px-6 py-3 font-bold">Status</th>
                                          <th className="px-6 py-3 font-bold text-right">Action</th>
                                      </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100">
                                      {invoices.map(inv => (
                                          <tr key={inv.id} className="hover:bg-slate-50">
                                              <td className="px-6 py-4 font-bold text-slate-800 font-mono">{inv.id}</td>
                                              <td className="px-6 py-4 text-slate-600">{inv.bookingId}</td>
                                              <td className="px-6 py-4 text-slate-600">{inv.date}</td>
                                              <td className="px-6 py-4 font-bold text-slate-800">${inv.amount.toFixed(2)}</td>
                                              <td className="px-6 py-4">
                                                  <span className="px-2 py-1 text-xs font-bold rounded bg-green-100 text-green-700">{inv.status}</span>
                                              </td>
                                              <td className="px-6 py-4 text-right">
                                                  <button onClick={() => setSelectedInvoice(inv)} className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:bg-slate-200" title="View Invoice">
                                                      <Download size={16} />
                                                  </button>
                                              </td>
                                          </tr>
                                      ))}
                                  </tbody>
                              </table>
                          </div>
                      </div>
                  </motion.div>
                )}
                {activeTab === 'analytics' && (
                    <motion.div key="analytics" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 min-h-[300px]"><h3 className="font-bold text-slate-900 mb-4">Spend Analysis</h3><Bar data={{ labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'Monthly Spend ($)', data: [1200, 1900, 1500, 2200, 1800, 2500], backgroundColor: serviceTab === 'port' ? '#3b82f6' : '#f97316', borderRadius: 6 }] }} options={{ responsive: true, maintainAspectRatio: false }} /></div>
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 min-h-[300px]"><h3 className="font-bold text-slate-900 mb-4">On-Time Performance</h3><Line data={{ labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], datasets: [{ label: 'On-Time %', data: [98, 95, 99, 100, 97, 99], borderColor: '#10b981', tension: 0.4 }] }} options={{ responsive: true, maintainAspectRatio: false }} /></div>
                    </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {selectedInvoice && user && (
            <InvoiceModal 
                invoice={selectedInvoice} 
                user={user}
                onClose={() => setSelectedInvoice(null)} 
            />
        )}
      </AnimatePresence>
    </>
  );
};
export default Dashboard;