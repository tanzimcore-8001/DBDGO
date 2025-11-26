import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Search, ChevronDown, ChevronLeft, MessageCircle, Phone, Mail, FileText, 
  Truck, CreditCard, Shield, User, Video, Download, Calendar, Map, 
  AlertTriangle, CheckCircle2, Globe, Book, Zap, Activity, HelpCircle, 
  ExternalLink, ThumbsUp, ThumbsDown, Smartphone
} from 'lucide-react';

const faqs = [
  {
    id: 1,
    question: "How do I track my shipment in real-time?",
    answer: "Enter your unique Reference ID (e.g., DBD-8834) on the Tracking page. Our GPS updates every 30 seconds."
  },
  {
    id: 2,
    question: "What are the cancellation policies?",
    answer: "Free cancellation up to 2 hours before pickup. Late cancellations incur a $150 fee to compensate the driver."
  },
  {
    id: 3,
    question: "How do I download my invoice?",
    answer: "Go to Dashboard > Booking History. Click the 'Download' icon next to any completed trip."
  },
  {
    id: 4,
    question: "Are dangerous goods (Hazmat) allowed?",
    answer: "Currently, we do not transport Hazmat materials. Please refer to our Prohibited Items list in the Document Center."
  },
  {
    id: 5,
    question: "How do I report a damaged shipment?",
    answer: "Use the 'File a Claim' button below within 24 hours of delivery. Upload photos of the cargo and the BOL."
  }
];

const quickLinks = [
  { icon: Truck, label: "Track Order", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: FileText, label: "Invoices", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: Shield, label: "File Claim", color: "text-orange-600", bg: "bg-orange-50" },
  { icon: Calendar, label: "Reschedule", color: "text-green-600", bg: "bg-green-50" },
  { icon: User, label: "Profile", color: "text-indigo-600", bg: "bg-indigo-50" },
  { icon: Book, label: "Guidelines", color: "text-pink-600", bg: "bg-pink-50" },
  { icon: Globe, label: "Coverage", color: "text-teal-600", bg: "bg-teal-50" },
  { icon: Zap, label: "API Docs", color: "text-slate-600", bg: "bg-slate-100" },
];

const documents = [
  { name: "Insurance_Certificate_2024.pdf", size: "1.2 MB" },
  { name: "W9_Form_Signed.pdf", size: "800 KB" },
  { name: "Service_Agreement_v2.pdf", size: "2.4 MB" },
];

const videos = [
  { title: "How to Book a Truck", duration: "2:15", img: "https://images.unsplash.com/photo-1586191582119-2a95f37d990c?q=80&w=300&auto=format&fit=crop" },
  { title: "Using the Dashboard", duration: "1:45", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=300&auto=format&fit=crop" },
  { title: "Filing a Claim", duration: "3:10", img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=300&auto=format&fit=crop" },
];

const Support: React.FC = () => {
  const navigate = useNavigate();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Simulated predictive search
  useEffect(() => {
    if (searchQuery.length > 2) {
      setIsSearching(true);
      // Mock search delay
      const timer = setTimeout(() => setIsSearching(false), 800);
      return () => clearTimeout(timer);
    } else {
      setIsSearching(false);
    }
  }, [searchQuery]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-slate-50 pt-24 pb-28"
    >
      {/* --- 1. System Status Bar --- */}
      <div className="bg-slate-900 text-white py-2 px-4 text-xs font-medium border-b border-slate-800 fixed top-[72px] left-0 right-0 z-40 flex justify-between items-center">
          <div className="flex items-center gap-4">
             <span className="flex items-center gap-2"><Activity size={14} className="text-green-400" /> Systems Operational</span>
             <span className="hidden md:inline-flex items-center gap-2 text-slate-400"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Booking Engine</span>
             <span className="hidden md:inline-flex items-center gap-2 text-slate-400"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> GPS Gateway</span>
          </div>
          <span className="text-slate-400">Support Wait Time: &lt; 2 mins</span>
      </div>

      {/* --- 2. Hero Search Section --- */}
      <div className="bg-slate-900 pt-16 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <h1 className="text-3xl md:text-4xl font-black text-white mb-6">How can we help you today?</h1>
                
                {/* 3. Predictive Search */}
                <div className="relative max-w-xl mx-auto">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                        {isSearching ? <Activity className="animate-spin" size={20} /> : <Search size={20} />}
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search articles, guides, or troubleshoot..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-2xl text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500 focus:bg-slate-800 outline-none transition-all backdrop-blur-sm"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                         <span className="bg-slate-700 text-slate-300 text-[10px] px-1.5 py-0.5 rounded border border-slate-600 hidden sm:block">⌘K</span>
                    </div>

                    {/* Search Dropdown (Conditional) */}
                    {searchQuery.length > 2 && !isSearching && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl overflow-hidden z-50 text-left">
                            <div className="p-2">
                                <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase">Suggested Articles</p>
                                <div className="hover:bg-slate-50 px-3 py-2 rounded-lg cursor-pointer flex items-center gap-3">
                                    <FileText size={16} className="text-slate-400" />
                                    <span className="text-slate-700 text-sm font-medium">Changing pickup time</span>
                                </div>
                                <div className="hover:bg-slate-50 px-3 py-2 rounded-lg cursor-pointer flex items-center gap-3">
                                    <FileText size={16} className="text-slate-400" />
                                    <span className="text-slate-700 text-sm font-medium">Driver contact info</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* 4. Popular Tags */}
                <div className="flex flex-wrap justify-center gap-2 mt-6">
                    <span className="text-slate-400 text-sm mr-2">Popular:</span>
                    {['Refunds', 'Insurance', 'API Key', 'Driver Rating'].map(tag => (
                        <button key={tag} className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 py-1 rounded-full transition-colors">
                            {tag}
                        </button>
                    ))}
                </div>
            </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12 relative z-20 space-y-12">
        
        {/* --- 5. Quick Actions Grid --- */}
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
            {quickLinks.map((link, i) => (
                <motion.button 
                    key={i} 
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white p-6 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center gap-3 hover:border-orange-200 transition-all"
                >
                    <div className={`p-3 rounded-full ${link.bg} ${link.color}`}>
                        <link.icon size={24} />
                    </div>
                    <span className="font-bold text-slate-700 text-sm">{link.label}</span>
                </motion.button>
            ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Content */}
            <div className="lg:col-span-2 space-y-12">
                
                {/* --- 6. Video Library --- */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <Video className="text-orange-600" size={20} /> Video Tutorials
                        </h2>
                        <button className="text-sm font-bold text-slate-500 hover:text-orange-600">View All</button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {videos.map((vid, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="relative rounded-xl overflow-hidden aspect-video mb-3">
                                    <img src={vid.img} alt={vid.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                                        <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform">
                                            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-slate-900 border-b-[6px] border-b-transparent"></div>
                                        </div>
                                    </div>
                                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                                        {vid.duration}
                                    </span>
                                </div>
                                <h4 className="font-bold text-slate-800 text-sm group-hover:text-orange-600 transition-colors">{vid.title}</h4>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- 7. Document Center --- */}
                <section>
                     <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <Download className="text-blue-600" size={20} /> Document Center
                        </h2>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-50">
                        {documents.map((doc, i) => (
                            <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-700 text-sm group-hover:text-blue-700 transition-colors">{doc.name}</p>
                                        <p className="text-xs text-slate-400">{doc.size}</p>
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-700 transition-colors">
                                    <Download size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- 8. Expanded FAQ --- */}
                <section>
                    <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <HelpCircle className="text-purple-600" size={20} /> Common Questions
                    </h2>
                    <div className="space-y-3">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-white rounded-xl border border-slate-100 overflow-hidden">
                                <button 
                                    onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-bold text-slate-800 text-sm">{faq.question}</span>
                                    <ChevronDown 
                                        size={16} 
                                        className={`text-slate-400 transition-transform duration-300 ${openFaqIndex === i ? 'rotate-180 text-orange-500' : ''}`} 
                                    />
                                </button>
                                <AnimatePresence>
                                    {openFaqIndex === i && (
                                        <motion.div 
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="bg-slate-50/50 border-t border-slate-50"
                                        >
                                            <div className="px-6 py-4 text-sm text-slate-600 leading-relaxed">
                                                {faq.answer}
                                                <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
                                                    <span>Was this helpful?</span>
                                                    <button className="flex items-center gap-1 hover:text-green-600"><ThumbsUp size={14} /> Yes</button>
                                                    <button className="flex items-center gap-1 hover:text-red-600"><ThumbsDown size={14} /> No</button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </section>

            </div>

            {/* Right Column: Contact & Tools */}
            <div className="space-y-8">
                
                {/* --- 9. Emergency Dispatch Widget --- */}
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100 relative overflow-hidden">
                    <div className="absolute -right-4 -top-4 w-20 h-20 bg-red-200 rounded-full opacity-50 blur-xl"></div>
                    <div className="flex items-start gap-4 relative z-10">
                        <div className="bg-red-100 p-3 rounded-full text-red-600 animate-pulse">
                            <AlertTriangle size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-red-900">Emergency Dispatch</h3>
                            <p className="text-xs text-red-700 mb-4 leading-relaxed">
                                For accidents, breakdowns, or urgent cargo issues only. Available 24/7.
                            </p>
                            <a href="tel:911" className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20">
                                <Phone size={16} /> Call Priority Line
                            </a>
                        </div>
                    </div>
                </div>

                {/* --- 10. Support Agent Card --- */}
                <div className="bg-white rounded-3xl p-6 shadow-lg border border-slate-100">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 bg-slate-100 rounded-full relative">
                             <img 
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop" 
                                className="w-full h-full rounded-full object-cover"
                                alt="Support"
                             />
                             <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div>
                            <p className="font-bold text-slate-900">Sarah J.</p>
                            <p className="text-xs text-slate-500">Senior Support Specialist</p>
                        </div>
                    </div>
                    
                    <div className="space-y-3">
                        <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg shadow-slate-900/20 hover:bg-slate-800">
                            <MessageCircle size={18} /> Live Chat <span className="text-[10px] bg-white/20 px-1.5 rounded ml-1">Wait: 1m</span>
                        </button>
                        <button className="w-full bg-white border-2 border-slate-100 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform hover:bg-slate-50">
                            <Calendar size={18} /> Schedule Call
                        </button>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-50 grid grid-cols-3 gap-2 text-center">
                        <a href="#" className="flex flex-col items-center gap-1 text-slate-400 hover:text-green-600 transition-colors">
                            <Smartphone size={20} />
                            <span className="text-[10px] font-bold">WhatsApp</span>
                        </a>
                        <a href="#" className="flex flex-col items-center gap-1 text-slate-400 hover:text-blue-600 transition-colors">
                            <Mail size={20} />
                            <span className="text-[10px] font-bold">Email</span>
                        </a>
                         <a href="#" className="flex flex-col items-center gap-1 text-slate-400 hover:text-purple-600 transition-colors">
                            <Globe size={20} />
                            <span className="text-[10px] font-bold">Community</span>
                        </a>
                    </div>
                </div>

                {/* --- 11. Coverage Map Widget --- */}
                <div className="bg-white rounded-2xl p-1 shadow-sm border border-slate-100 overflow-hidden">
                    <div className="relative h-32 bg-slate-200 rounded-xl overflow-hidden group cursor-pointer">
                         <img 
                            src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=1000&auto=format&fit=crop" 
                            className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500" 
                            alt="Map"
                         />
                         <div className="absolute inset-0 flex items-center justify-center">
                             <button className="bg-white/90 backdrop-blur text-slate-900 px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm flex items-center gap-2">
                                 <Map size={14} className="text-orange-600" /> View Coverage Map
                             </button>
                         </div>
                    </div>
                </div>

                 {/* --- 12. Mobile App Promo --- */}
                 <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white relative overflow-hidden">
                    <Smartphone className="absolute -bottom-4 -right-4 text-slate-700 opacity-20" size={120} />
                    <h4 className="font-bold mb-2">Download Driver App</h4>
                    <p className="text-xs text-slate-300 mb-4">Manage bookings on the go.</p>
                    <div className="flex gap-2">
                        <div className="h-8 w-24 bg-white/10 rounded border border-white/20"></div>
                        <div className="h-8 w-24 bg-white/10 rounded border border-white/20"></div>
                    </div>
                 </div>

            </div>
        </div>

        {/* --- 13. Recent Activity (Simulated) --- */}
        <section className="mt-12 border-t border-slate-200 pt-12">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Your Recent Tickets</h2>
                <button className="text-sm font-bold text-slate-500">View Archive</button>
            </div>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                {[
                    { id: "#TR-9921", subject: "Late pickup at Newark", date: "Oct 24", status: "Open", color: "bg-green-100 text-green-700" },
                    { id: "#TR-8823", subject: "Billing inquiry - Invoice #902", date: "Oct 12", status: "Closed", color: "bg-slate-100 text-slate-600" },
                ].map((ticket, i) => (
                    <div key={i} className="p-4 flex items-center justify-between border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                                 <FileText size={18} />
                             </div>
                             <div>
                                 <p className="font-bold text-slate-800 text-sm">{ticket.subject}</p>
                                 <p className="text-xs text-slate-400">{ticket.id} • {ticket.date}</p>
                             </div>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded ${ticket.color}`}>{ticket.status}</span>
                    </div>
                ))}
            </div>
        </section>

        {/* --- 14. Footer Links --- */}
        <div className="flex justify-center gap-6 text-xs font-bold text-slate-400 pt-8">
             <a href="#" className="hover:text-orange-600 transition-colors">Terms of Service</a>
             <a href="#" className="hover:text-orange-600 transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-orange-600 transition-colors">Sitemap</a>
             <span className="flex items-center gap-1"><Globe size={12} /> English (US)</span>
        </div>

      </div>
    </motion.div>
  );
};

export default Support;