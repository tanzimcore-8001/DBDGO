import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useInView, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowRight, Clock, Shield, Truck, Map, Star, Package, ChevronRight, Gift, CheckCircle2, Smartphone, Users, Award, Leaf, Zap, Anchor, Container, Cpu, Wifi, Globe, CreditCard, Lock, CloudRain, Briefcase, ShoppingBag, Thermometer, Hammer, Music, TrendingUp, AlertTriangle, HelpCircle, ChevronDown, DollarSign, Timer, BarChart3, Database, Search, Play, SkipBack, SkipForward } from 'lucide-react';

const services = [
  {
    title: "Dry Van Transport",
    desc: "Secure, weather-proof 32ft trailers perfect for general freight, pallets, and boxes.",
    icon: Package,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Reefer Services",
    desc: "Temperature-controlled units ranging from -20°F to 70°F for perishables.",
    icon: Clock,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Port Drayage",
    desc: "Fast and reliable pickup services from major NY/NJ terminals and ports.",
    icon: Map,
    color: "bg-orange-100 text-orange-600"
  }
];

const promotions = [
    { title: "New Customer", desc: "Get 15% off your first booking", code: "DBDNEW15", bg: "bg-slate-900 text-white" },
    { title: "Weekend Special", desc: "Flat rates for Sat-Sun rentals", code: "WKND20", bg: "bg-orange-600 text-white" },
    { title: "Business Referral", desc: "$200 credit per referral", code: "REF200", bg: "bg-blue-600 text-white" }
];

const caseStudies = [
    {
        client: "Global E-Commerce Giant",
        title: "Moving 10 Tons of Prime Inventory",
        desc: "How we helped a major retailer clear port backlog in 24 hours using our on-demand fleet.",
        stat: "40% Faster",
        img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
    },
    {
        client: "Fresh Foods Co.",
        title: "Zero Spoilage Guarantee",
        desc: "Maintaining -10°F across 500 miles for premium seafood delivery during a heatwave.",
        stat: "100% Integrity",
        img: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop"
    },
    {
        client: "Metro Construction",
        title: "Urgent Site Supplies",
        desc: "Just-in-time delivery of heavy equipment hardware to downtown Manhattan construction sites.",
        stat: "2hr Delivery",
        img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop"
    }
];

// Marquee Partners List
const trustedPartners = [
    "Amazon", "Walmart", "Target", "The Home Depot", "Costco", 
    "PepsiCo", "Sysco", "Dollar General", "Lowe’s", "Kroger"
];

const faqs = [
    { q: "Do you offer same-day delivery?", a: "Yes, our 'Red Hot Rush' service guarantees dispatch within 60 minutes for urgent loads in NY/NJ." },
    { q: "Are fuel charges included?", a: "Our base rates include fuel for local trips up to 50 miles. Longer hauls have a transparent fuel surcharge." },
    { q: "What insurance coverage is provided?", a: "All loads are insured up to $100,000 cargo value. Additional coverage is available upon request." },
    { q: "Can I track the truck in real-time?", a: "Absolutely. You get a live GPS link the moment our driver accepts your booking." },
    { q: "What kind of trucks are in your fleet?", a: "We exclusively run a modern fleet of premium Volvo VNL series trucks with 32ft dry van and reefer trailers, ensuring reliability and efficiency." },
    { q: "Do I need to provide a driver?", a: "No, all our rentals include a professional, TWIC-certified, and vetted CDL driver to handle your cargo safely." }
];

const AnimatedCounter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 });
    const isInView = useInView(ref, { once: true, margin: "-50px" });
  
    useEffect(() => {
      if (isInView) {
        motionValue.set(value);
      }
    }, [isInView, value, motionValue]);
  
    useEffect(() => {
      return springValue.on("change", (latest) => {
        if (ref.current) {
          if (value > 999) {
             ref.current.textContent = Math.floor(latest).toLocaleString() + suffix;
          } else {
             ref.current.textContent = Math.floor(latest).toFixed(0) + suffix;
          }
        }
      });
    }, [springValue, suffix, value]);
  
    return <span ref={ref} />;
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [distance, setDistance] = useState(100);
  const [distanceUnit, setDistanceUnit] = useState('Mi');
  const [weight, setWeight] = useState(15000); // lbs
  const [estimatedPrice, setEstimatedPrice] = useState(0);

  const [activePin, setActivePin] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    let price = 0;
    const baseRate = distanceUnit === 'Mi' ? 1.65 : 1.05;
    const fuelSurchargeThreshold = distanceUnit === 'Mi' ? 50 : 80;
    const fuelSurchargeRate = distanceUnit === 'Mi' ? 0.35 : 0.22;
    let fuelSurcharge = distance > fuelSurchargeThreshold ? fuelSurchargeRate : 0;
    const totalRatePerUnit = baseRate + fuelSurcharge;
    
    price += distance * totalRatePerUnit;
    
    // Add weight surcharge
    if (weight > 20000) {
        const extraWeight = weight - 20000;
        const surcharge = (extraWeight / 1000) * 5; // $5 per 1000 lbs over 20k lbs
        price += surcharge;
    }
    
    setEstimatedPrice(price);
  }, [distance, distanceUnit, weight]);

  const handleBookFromCalculator = () => {
      navigate('/booking', { state: { distance: distance.toString(), distanceUnit } });
  };

  return (
    <div className="w-full bg-slate-50 overflow-x-hidden">
      
      {/* --- 1. Hero Section --- */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image */}
        <div className="absolute inset-0">
             <motion.img 
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: "easeOut" }}
                src="https://i.postimg.cc/rp2W10Ky/download.png" 
                className="w-full h-full object-cover opacity-40"
                alt="Hero Background"
            />
             <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/50 to-slate-900"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-10">
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-orange-500/10 border border-orange-500/50 text-orange-400 text-sm font-bold mb-8 uppercase tracking-wider backdrop-blur-md">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                    On Demand Trucking
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
                    Welcome to DBDGO  <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                        Trent a Truck
                    </span>
                </h1>
                <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                    Premium 32ft trailer rentals with experienced CDL drivers. 
                    Instant booking, real-time tracking, and white-glove service.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to="/booking" className="w-full sm:w-auto">
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-orange-600/20 flex items-center justify-center gap-2"
                        >
                            Get Instant Quote <ArrowRight size={20} />
                        </motion.button>
                    </Link>
                    <Link to="/fleet" className="w-full sm:w-auto">
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg backdrop-blur-md transition-all flex items-center justify-center gap-2"
                        >
                            View Fleet <Truck size={20} />
                        </motion.button>
                    </Link>
                </div>
            </motion.div>
        </div>
      </section>

      {/* --- 2. Stats Strip --- */}
      <div className="bg-white border-b border-slate-100 relative z-20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
                 <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                     <h3 className="text-4xl font-black text-slate-900 mb-1"><AnimatedCounter value={12000} suffix="+" /></h3>
                     <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">Deliveries</p>
                 </motion.div>
                 <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
                     <h3 className="text-4xl font-black text-slate-900 mb-1"><AnimatedCounter value={850} suffix="+" /></h3>
                     <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">Clients</p>
                 </motion.div>
                 <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
                     <h3 className="text-4xl font-black text-slate-900 mb-1"><AnimatedCounter value={50} suffix="+" /></h3>
                     <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">Trucks</p>
                 </motion.div>
                 <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="border-none">
                     <h3 className="text-4xl font-black text-slate-900 mb-1"><AnimatedCounter value={99} suffix="%" /></h3>
                     <p className="text-sm font-bold text-slate-500 uppercase tracking-wide">On Time</p>
                 </motion.div>
             </div>
         </div>
      </div>

      {/* --- 3. Trusted Partners Marquee --- */}
      <section className="bg-white py-12 border-b border-slate-100 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Trusted By Industry Giants</p>
          </div>
          <div className="relative w-full overflow-hidden group/marquee">
              <div className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused]">
                  {[...trustedPartners, ...trustedPartners].map((partner, i) => (
                      <div 
                        key={i} 
                        className="mx-8 md:mx-16 flex items-center justify-center opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer group"
                      >
                          <span className="text-3xl md:text-4xl font-black text-slate-800 tracking-tighter whitespace-nowrap group-hover:text-orange-600 transition-colors duration-300">
                            {partner}
                          </span>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* --- 5. Port Services Highlight --- */}
      <section className="py-24 bg-blue-950 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494412574643-35d3d4018d12?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-blue-900/80 to-transparent"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                      <div className="inline-flex items-center gap-2 bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase mb-6 backdrop-blur-md">
                          <Anchor size={14} />
                          <span>New Service</span>
                      </div>
                      <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                          Port Container <br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Hauling Specialists</span>
                      </h2>
                      <p className="text-blue-100 text-lg mb-8 leading-relaxed max-w-lg">
                          Direct terminal pickup and delivery for 20ft and 40ft containers. We handle the chassis, the driver, and the port logistics so you don't have to.
                      </p>
                      <ul className="space-y-4 mb-10">
                          {['NY/NJ & LA Port Access', 'Chassis Included', 'Customs Clearance Tracking'].map((item, i) => (
                              <li key={i} className="flex items-center gap-3 text-blue-200 font-medium">
                                  <CheckCircle2 className="text-cyan-400" size={20} /> {item}
                              </li>
                          ))}
                      </ul>
                      <Link to="/port-services">
                          <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2">
                              Book Port Hauling <ArrowRight size={20} />
                          </button>
                      </Link>
                  </motion.div>
                  
                  <div className="relative h-[500px] hidden lg:block">
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="absolute top-10 right-10 w-80 h-96 bg-slate-800/50 backdrop-blur-xl rounded-3xl border border-white/10 p-6 shadow-2xl rotate-3 z-10"
                      >
                          <div className="flex items-center gap-4 mb-6">
                              <div className="w-12 h-12 bg-cyan-900/50 rounded-xl flex items-center justify-center text-cyan-400">
                                  <Container size={24} />
                              </div>
                              <div>
                                  <p className="text-xs text-cyan-200 uppercase font-bold">Active Shipment</p>
                                  <p className="text-white font-bold">Container #MSKU-8821</p>
                              </div>
                          </div>
                          <div className="space-y-6 relative">
                              <div className="absolute left-[15px] top-2 bottom-0 w-0.5 bg-blue-800/50"></div>
                              {[
                                  { status: "Vessel Arrived", time: "08:00 AM", active: true },
                                  { status: "Customs Cleared", time: "10:30 AM", active: true },
                                  { status: "Out for Delivery", time: "In Progress", active: false, color: "text-cyan-400" }
                              ].map((step, i) => (
                                  <div key={i} className="flex gap-4 relative z-10">
                                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-4 border-blue-950 ${step.active ? 'bg-cyan-500' : 'bg-blue-900'}`}>
                                          {step.active && <CheckCircle2 size={14} className="text-white" />}
                                      </div>
                                      <div>
                                          <p className={`text-sm font-bold ${step.color || 'text-white'}`}>{step.status}</p>
                                          <p className="text-xs text-blue-300">{step.time}</p>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </motion.div>
                  </div>
              </div>
          </div>
      </section>

      {/* --- 6. Rush / Expedited Service --- */}
      <section className="bg-red-600 text-white py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                  <div className="flex-1">
                      <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
                          <AlertTriangle size={14} />
                          <span>Emergency Logistics</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black mb-6 italic">When "Tomorrow" is Too Late.</h2>
                      <p className="text-red-100 text-xl leading-relaxed mb-8">
                          Production line down? Critical medical supplies? Our <strong>Red Hot Rush</strong> service guarantees dispatch within 60 minutes.
                      </p>
                      <Link to="/booking">
                        <button className="bg-white text-red-600 px-8 py-4 rounded-xl font-black text-lg shadow-xl hover:bg-red-50 transition-colors flex items-center gap-2">
                            <Zap size={20} fill="currentColor" /> Book Expedited Now
                        </button>
                      </Link>
                  </div>
                  <div className="flex-1 flex justify-center">
                      <div className="relative w-72 h-72 bg-red-800 rounded-full flex items-center justify-center border-8 border-red-500/50 animate-pulse">
                          <div className="text-center">
                              <p className="text-6xl font-black">60</p>
                              <p className="text-xl font-bold uppercase tracking-widest">Minutes</p>
                              <p className="text-sm text-red-300">Max Dispatch Time</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* --- 7. The TanzimCore Standard --- */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute w-[800px] h-[800px] bg-orange-600 rounded-full blur-[150px] -top-96 -left-96"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <div>
                      <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-4 block">Our Philosophy</span>
                      <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
                          The TanzimCore <br/><span className="text-white">Standard.</span>
                      </h2>
                      <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                          "DBDGO isn't just about moving containers. It's about absolute control. We built this platform because the old way of logistics was broken. You deserve to know exactly where your cargo is, every second of the day."
                      </p>
                      <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-slate-800 rounded-full overflow-hidden border-2 border-orange-500">
                              <img src="https://scontent.fdac142-1.fna.fbcdn.net/v/t39.30808-6/555535057_122239012064163408_3563762104986663320_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=fOScfdjC1jgQ7kNvwFFoc2E&_nc_oc=AdmYehH5sZCftwDwlwLiafcdH6z21s6tXEoksgkpkhFjdDalHn_Z824BuGk42gTOH60&_nc_zt=23&_nc_ht=scontent.fdac142-1.fna&_nc_gid=oSeWH-Pdkl7AGEMI9owm9g&oh=00_AfhFCZwSBP7JAkehc8ioGOqJFtDqvQayr4Ur05EOB2Pi6g&oe=6928D953" className="w-full h-full object-cover" alt="Founder" />
                          </div>
                          <div>
                              <p className="font-bold text-white text-lg">Tanzim Ahmed</p>
                              <p className="text-orange-500 text-sm font-medium">Owner and CEO of DBD</p>
                          </div>
                      </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {[
                          { title: "Zero Ghosting", desc: "Drivers are tracked 24/7. No more 'I'm 5 mins away' lies." },
                          { title: "Instant Access", desc: "No brokers. No middlemen. You book, we roll." },
                          { title: "Premium Only", desc: "We don't run junk trucks. Only top-tier Volvos." },
                          { title: "100% Transparency", desc: "See your pricing upfront. No hidden surcharges." }
                      ].map((item, i) => (
                          <motion.div 
                            key={i} 
                            whileHover={{ y: -5 }}
                            className="bg-slate-800/50 backdrop-blur border border-white/5 p-6 rounded-2xl"
                          >
                              <CheckCircle2 className="text-orange-500 mb-4" size={24} />
                              <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                              <p className="text-slate-400 text-sm">{item.desc}</p>
                          </motion.div>
                      ))}
                  </div>
              </div>
          </div>
      </section>

      {/* --- 8. Supply Chain Analytics (Tech Deep Dive) --- */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                       <div className="absolute inset-0 bg-blue-100 rounded-full filter blur-3xl opacity-30 transform -translate-x-10"></div>
                       <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" className="relative rounded-3xl shadow-2xl z-10" alt="Analytics Dashboard" />
                       
                       {/* Floating Stats */}
                       <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100 hidden md:block">
                           <div className="flex items-center gap-4 mb-2">
                               <div className="p-3 bg-green-100 text-green-600 rounded-xl"><TrendingUp size={24} /></div>
                               <div>
                                   <p className="text-slate-500 text-xs font-bold uppercase">Efficiency Gain</p>
                                   <p className="text-2xl font-black text-slate-900">+24%</p>
                               </div>
                           </div>
                           <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                               <div className="h-full bg-green-500 w-3/4"></div>
                           </div>
                       </div>
                  </motion.div>
                  <div>
                      <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                          <Cpu size={14} />
                          <span>Supply Chain Intelligence</span>
                      </div>
                      <h2 className="text-4xl font-black text-slate-900 mb-6">Data That Drives Decisions.</h2>
                      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                          Don't just ship it. Analyze it. Our customer dashboard provides granular insights into your logistics spending, route efficiency, and delivery performance.
                      </p>
                      <ul className="space-y-6">
                          {[
                              { title: "Automated Invoicing", desc: "Download BOLs, PODs, and invoices instantly. No paperwork." },
                              { title: "Predictive Routing", desc: "AI-powered route optimization to shave minutes off every mile." },
                              { title: "Cost Allocation", desc: "Track spend by project, department, or region effortlessly." }
                          ].map((feat, i) => (
                              <li key={i} className="flex gap-4">
                                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                                      <Zap size={24} />
                                  </div>
                                  <div>
                                      <h4 className="font-bold text-slate-900 text-lg">{feat.title}</h4>
                                      <p className="text-slate-500 text-sm">{feat.desc}</p>
                                  </div>
                              </li>
                          ))}
                      </ul>
                  </div>
              </div>
          </div>
      </section>

      {/* --- 9. Services Section --- */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-16">
                 <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">Our Expertise</span>
                 <h2 className="text-3xl md:text-5xl font-black text-slate-900 mt-2 mb-6">Tailored Logistics Solutions</h2>
                 <p className="text-slate-600 max-w-2xl mx-auto text-lg">We provide specialized transportation services designed to meet the unique demands of the Tri-state area.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }}
                        className="bg-white p-10 rounded-[2rem] shadow-lg border border-slate-100 hover:shadow-2xl transition-all group cursor-pointer"
                    >
                        <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                            <service.icon size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                        <p className="text-slate-600 leading-relaxed mb-8 text-lg">{service.desc}</p>
                        <Link to="/booking" className="text-orange-600 font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                            Book Service <ChevronRight size={20} />
                        </Link>
                    </motion.div>
                 ))}
             </div>
        </div>
      </section>

      {/* --- 10. Pricing Calculator Section --- */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -skew-x-12 translate-x-20 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block bg-slate-100 text-slate-600 px-4 py-1 rounded-full font-bold text-xs uppercase tracking-wide mb-6">
                Transparent Pricing
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Instant Rate Estimator</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Calculate your trip cost instantly based on mileage and cargo weight. No hidden fees.
              </p>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 relative z-10"
              >
                {/* Distance */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-bold text-slate-800">Distance</label>
                    <div className="flex items-center gap-4">
                      <span className="font-black text-2xl text-slate-900">{distance} <span className="text-lg text-slate-400">{distanceUnit}</span></span>
                      <div className="bg-slate-100 p-1 rounded-full flex text-xs font-bold">
                          <button onClick={() => setDistanceUnit('Mi')} className={`px-2 py-1 rounded-full ${distanceUnit === 'Mi' ? 'bg-white shadow' : ''}`}>Mi</button>
                          <button onClick={() => setDistanceUnit('KM')} className={`px-2 py-1 rounded-full ${distanceUnit === 'KM' ? 'bg-white shadow' : ''}`}>KM</button>
                      </div>
                    </div>
                  </div>
                  <input 
                    type="range" 
                    min="10" 
                    max={distanceUnit === 'Mi' ? 1000 : 1600} 
                    step="10"
                    value={distance}
                    onChange={(e) => setDistance(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:bg-orange-600 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full"
                  />
                </div>
                
                {/* Weight */}
                <div className="mb-8">
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-bold text-slate-800">Cargo Weight</label>
                    <span className="font-black text-2xl text-slate-900">{weight.toLocaleString()} <span className="text-lg text-slate-400">lbs</span></span>
                  </div>
                  <input 
                    type="range" 
                    min="1000" 
                    max="45000" 
                    step="1000"
                    value={weight}
                    onChange={(e) => setWeight(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:bg-orange-600 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full"
                  />
                </div>

                {/* Total */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center mb-6">
                  <p className="text-sm font-bold text-slate-500 uppercase">Estimated Total</p>
                  <p className="text-5xl font-black text-slate-900 tracking-tighter my-1">
                      ${estimatedPrice.toFixed(2)}
                  </p>
                  <p className="text-xs text-slate-400">Includes fuel & standard fees</p>
                </div>
                
                {/* CTA */}
                <button 
                  onClick={handleBookFromCalculator}
                  className="w-full bg-slate-900 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-slate-900/20"
                >
                  Book Now <ArrowRight size={20} />
                </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 11. Real-Time Availability Map --- */}
      <section className="py-24 bg-slate-900 overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16">
                  <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/50 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      <span className="text-green-400 font-bold text-xs uppercase tracking-wide">Live Fleet View</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Trucks Available Now</h2>
                  <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                      Our intelligent dispatch system positions trucks strategically across NY & NJ for rapid response times.
                  </p>
              </div>

              {/* Simulated Interactive Map */}
              <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-slate-800 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden group">
                  <img 
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1774&auto=format&fit=crop" 
                      className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2s]" 
                      alt="Map" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>

                  {/* Map Pins */}
                  {[
                      { id: 1, x: '30%', y: '40%', city: 'Newark, NJ', min: '15' },
                      { id: 2, x: '55%', y: '50%', city: 'Brooklyn, NY', min: '25' },
                      { id: 3, x: '45%', y: '35%', city: 'Jersey City, NJ', min: '10' },
                      { id: 4, x: '70%', y: '60%', city: 'Queens, NY', min: '30' },
                  ].map((pin) => (
                      <div 
                        key={pin.id}
                        className="absolute cursor-pointer"
                        style={{ top: pin.y, left: pin.x }}
                        onMouseEnter={() => setActivePin(pin.id)}
                        onMouseLeave={() => setActivePin(null)}
                      >
                          <div className="relative">
                              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center shadow-lg border-2 border-white z-20 relative transform hover:scale-125 transition-transform">
                                  <Truck size={14} className="text-white" />
                              </div>
                              <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-75 z-10"></div>
                          </div>

                          <AnimatePresence>
                              {activePin === pin.id && (
                                  <motion.div 
                                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                    animate={{ opacity: 1, y: -10, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-white rounded-xl p-4 shadow-xl z-30 text-center"
                                  >
                                      <h4 className="font-bold text-slate-900 text-sm">{pin.city}</h4>
                                      <p className="text-xs text-slate-500 mb-2">Volvo VNL 860 • 32ft</p>
                                      <div className="inline-block bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                                          Available in {pin.min} min
                                      </div>
                                      <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45"></div>
                                  </motion.div>
                              )}
                          </AnimatePresence>
                      </div>
                  ))}

                  {/* Map Stats Overlay */}
                  <div className="absolute bottom-6 left-6 bg-slate-900/80 backdrop-blur-md p-4 rounded-2xl border border-slate-700 text-white flex gap-6">
                      <div>
                          <p className="text-xs text-slate-400 uppercase font-bold">Active Fleet</p>
                          <p className="text-2xl font-black text-orange-500">42</p>
                      </div>
                      <div>
                          <p className="text-xs text-slate-400 uppercase font-bold">Avg Response</p>
                          <p className="text-2xl font-black text-green-500">18m</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* --- 12. Industries We Serve --- */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-black text-slate-900">Industries We Move</h2>
                  <p className="text-slate-600 mt-4">Specialized solutions for every sector.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {[
                      { title: "Retail & E-Comm", icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-50" },
                      { title: "Cold Chain", icon: Thermometer, color: "text-cyan-500", bg: "bg-cyan-50" },
                      { title: "Construction", icon: Hammer, color: "text-orange-500", bg: "bg-orange-50" },
                      { title: "Events & Media", icon: Music, color: "text-purple-500", bg: "bg-purple-50" },
                  ].map((ind, i) => (
                      <motion.div 
                        key={i} 
                        whileHover={{ y: -10 }}
                        className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 text-center flex flex-col items-center"
                      >
                          <div className={`w-16 h-16 ${ind.bg} rounded-2xl flex items-center justify-center mb-6`}>
                              <ind.icon className={ind.color} size={32} />
                          </div>
                          <h4 className="font-bold text-lg text-slate-900">{ind.title}</h4>
                          <p className="text-slate-500 text-sm mt-2">Dedicated fleet support.</p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* --- 13. NEW: Driver Recruitment --- */}
      <section className="bg-slate-900 py-24 relative overflow-hidden">
          <div className="absolute inset-0">
               <img src="https://images.unsplash.com/photo-1605218427368-35b86128038c?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-20" alt="Driver" />
               <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 bg-orange-600 px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-wider mb-6">
                      <Users size={14} />
                      <span>Join The Team</span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Drive the Best. <br />Earn the Most.</h2>
                  <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                      We're hiring CDL-A professionals. Drive brand new Volvo trucks, get paid weekly, and enjoy a respectful, driver-first culture.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 className="text-orange-500" /> $1,500+ Weekly Avg</div>
                      <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 className="text-orange-500" /> Home Daily/Weekly</div>
                      <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 className="text-orange-500" /> Full Benefits</div>
                      <div className="flex items-center gap-2 text-white font-bold"><CheckCircle2 className="text-orange-500" /> New Equipment</div>
                  </div>
                  <Link to="/careers">
                    <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-orange-50 transition-colors">Apply Now</button>
                  </Link>
              </div>
          </div>
      </section>

      {/* --- 14. UPDATED: Massive Fleet Section --- */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
               <motion.div 
                 initial={{ scale: 1.1 }}
                 whileInView={{ scale: 1 }}
                 transition={{ duration: 10, ease: "easeOut" }}
                 className="w-full h-full"
               >
                   <img 
                    src="https://i.postimg.cc/P5B4J0Sw-/DBDGO-Trelars.png" 
                    className="w-full h-full object-cover" 
                    alt="DBDGO Fleet" 
                   />
               </motion.div>
               <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  
                  {/* Text Content */}
                  <motion.div 
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-white"
                  >
                      <div className="inline-flex items-center gap-2 bg-orange-600/20 border border-orange-500/50 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md">
                          <Truck size={14} className="text-orange-500" />
                          <span className="text-orange-400 font-bold text-xs uppercase tracking-wide">Global Logistics Infrastructure</span>
                      </div>
                      <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                          The Power of <br />
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Scale.</span>
                      </h2>
                      <p className="text-slate-300 text-lg md:text-xl leading-relaxed max-w-lg mb-8">
                          We don't just move cargo; we dominate the highway. With the largest privately-owned fleet of premium Volvo trucks and custom trailers, availability is never a question—it's a guarantee.
                      </p>
                      
                      <div className="flex flex-wrap gap-4">
                           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                               <p className="text-3xl font-black text-white">98%</p>
                               <p className="text-xs text-slate-400 uppercase font-bold">Uptime Reliability</p>
                           </div>
                           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl">
                               <p className="text-3xl font-black text-white">&lt;2y</p>
                               <p className="text-xs text-slate-400 uppercase font-bold">Avg Fleet Age</p>
                           </div>
                      </div>
                  </motion.div>

                  {/* Stats Card (Floating Glass) */}
                  <motion.div 
                    initial={{ x: 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="flex justify-end"
                  >
                      <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group hover:border-orange-500/30 transition-colors duration-500 max-w-md w-full">
                          {/* Glow Effect */}
                          <div className="absolute -top-20 -right-20 w-40 h-40 bg-orange-600 rounded-full blur-[80px] opacity-40 group-hover:opacity-60 transition-opacity"></div>
                          
                          <div className="relative z-10 space-y-10">
                               
                               {/* Stat 1 */}
                               <div className="flex items-center gap-6">
                                   <div className="w-16 h-16 bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-600/20 transform group-hover:scale-110 transition-transform duration-300">
                                       <Truck size={32} className="text-white" />
                                   </div>
                                   <div>
                                       <h3 className="text-5xl font-black text-white tracking-tighter">999k<span className="text-orange-500">+</span></h3>
                                       <p className="text-slate-300 font-bold uppercase tracking-wider text-sm mt-1">Volvo Trucks</p>
                                   </div>
                               </div>

                               <div className="h-px bg-white/10"></div>

                               {/* Stat 2 */}
                               <div className="flex items-center gap-6">
                                   <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 transform group-hover:scale-110 transition-transform duration-300">
                                       <Container size={32} className="text-white" />
                                   </div>
                                   <div>
                                       <h3 className="text-5xl font-black text-white tracking-tighter">999k<span className="text-blue-500">+</span></h3>
                                       <p className="text-slate-300 font-bold uppercase tracking-wider text-sm mt-1">Custom Trailers</p>
                                   </div>
                               </div>

                          </div>
                          
                          {/* Decorative Elements */}
                          <div className="absolute bottom-4 right-4 text-[10px] font-mono text-slate-500 opacity-50">
                              FLEET_ID: DBD_GLOBAL_V1
                          </div>
                      </div>
                  </motion.div>
              </div>
          </div>
      </section>

      {/* --- 15. Client Success Stories --- */}
      <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                   <div>
                       <span className="text-orange-600 font-bold uppercase tracking-wider text-sm">Case Studies</span>
                       <h2 className="text-4xl font-black text-slate-900 mt-2">Proven Results</h2>
                   </div>
                   <button className="hidden md:flex items-center gap-2 font-bold text-slate-600 hover:text-orange-600 transition-colors">
                       View All Stories <ChevronRight size={20} />
                   </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   {caseStudies.map((study, i) => (
                       <motion.div 
                           key={i}
                           initial={{ opacity: 0, y: 20 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           transition={{ delay: i * 0.1 }}
                           viewport={{ once: true }}
                           className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col"
                       >
                           <div className="h-48 overflow-hidden relative">
                               <img src={study.img} alt={study.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                               <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold shadow-sm">
                                   {study.client}
                               </div>
                           </div>
                           <div className="p-8 flex-1 flex flex-col">
                               <div className="mb-auto">
                                   <h3 className="text-xl font-bold text-slate-900 mb-3 leading-tight">{study.title}</h3>
                                   <p className="text-slate-600 text-sm leading-relaxed mb-6">{study.desc}</p>
                               </div>
                               <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                                   <div>
                                       <p className="text-xs text-slate-400 uppercase font-bold">Result</p>
                                       <p className="text-lg font-black text-green-600">{study.stat}</p>
                                   </div>
                                   <button className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                                       <ArrowRight size={18} />
                                   </button>
                               </div>
                           </div>
                       </motion.div>
                   ))}
               </div>
          </div>
      </section>
      
      {/* --- NEW: PREMIERE PRO AD SECTION --- */}
      <section className="bg-[#1D1D1D] text-[#C8C8C8] py-20 overflow-hidden font-sans selection:bg-[#3EA6FF] selection:text-white border-t border-[#333]">
       {/* Adobe-style Header imitation */}
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2A2A2A] border border-[#383838] rounded-lg p-2 mb-6 flex items-center justify-between text-xs font-medium select-none">
             <div className="flex gap-4">
                <span className="text-[#3EA6FF]">DBD Premiere Pro 2024</span>
                <span>File</span>
                <span>Edit</span>
                <span>Clip</span>
                <span>Sequence</span>
                <span>Graphics</span>
             </div>
             <div className="text-[#888]">Editing Workspace</div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 h-auto lg:h-[500px]">
             {/* Left Panel: Project / Effects */}
             <div className="hidden lg:flex flex-col gap-2 col-span-1">
                <div className="bg-[#232323] border border-[#383838] rounded-md p-4 flex-1 overflow-hidden">
                   <div className="border-b border-[#383838] pb-2 mb-2 flex justify-between text-xs text-[#BBB]">
                      <span>Project: DBDGO_Promo</span>
                      <Search size={12} />
                   </div>
                   <div className="space-y-2 text-xs font-mono text-[#999]">
                      <div className="flex items-center gap-2 text-[#D4D4D4]"><div className="w-3 h-3 bg-purple-500 rounded-[2px]"></div> Sequence 01</div>
                      <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded-[2px]"></div> DBD_Logo.png</div>
                      <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded-[2px]"></div> Discount_Badge.psd</div>
                      <div className="flex items-center gap-2"><div className="w-3 h-3 bg-pink-500 rounded-[2px]"></div> Background_Music.wav</div>
                   </div>
                </div>
                <div className="bg-[#232323] border border-[#383838] rounded-md p-4 h-1/3">
                   <div className="text-xs text-[#BBB] border-b border-[#383838] pb-2 mb-2">Effect Controls</div>
                   <div className="space-y-2">
                      <div className="h-1 bg-[#444] rounded overflow-hidden"><div className="w-3/4 h-full bg-[#3EA6FF]"></div></div>
                      <div className="h-1 bg-[#444] rounded overflow-hidden"><div className="w-1/2 h-full bg-[#3EA6FF]"></div></div>
                   </div>
                </div>
             </div>

             {/* Center/Right Panel: Program Monitor (The Ad Content) */}
             <div className="col-span-1 lg:col-span-2 bg-[#000] border border-[#383838] rounded-md relative flex flex-col">
                {/* Program Header */}
                <div className="bg-[#232323] px-4 py-2 flex justify-between items-center text-xs text-[#888] border-b border-[#383838]">
                   <span>Program: Sequence 01</span>
                   <span className="text-[#3EA6FF] font-mono">00:00:15:00</span>
                </div>

                {/* Screen Content */}
                <div className="flex-1 relative flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] p-8 overflow-hidden group">
                   {/* Grid Overlay (Safe Margins) */}
                   <div className="absolute inset-0 border-[20px] border-transparent pointer-events-none">
                      <div className="w-full h-full border border-[#333]/30 relative">
                         <div className="absolute top-1/2 left-0 w-full h-px bg-[#3EA6FF]/20"></div>
                         <div className="absolute top-0 left-1/2 w-px h-full bg-[#3EA6FF]/20"></div>
                      </div>
                   </div>

                   <div className="relative z-10 text-center max-w-xl">
                      <motion.div
                         initial={{ scale: 0.9, opacity: 0 }}
                         whileInView={{ scale: 1, opacity: 1 }}
                         transition={{ duration: 0.5 }}
                      >
                         <h3 className="text-3xl md:text-5xl font-black text-white mb-2 tracking-tighter">
                            DBD <span className="text-[#3EA6FF]">EDITING</span> SUPPORT
                         </h3>
                         <p className="text-[#AAA] text-sm md:text-base mb-6 font-mono">
                             Your videos are edited with the world's best editors
                         </p>

                         <div className="bg-[#3EA6FF]/10 border border-[#3EA6FF]/50 p-6 rounded-xl mb-8 backdrop-blur-sm">
                            <div className="inline-block bg-[#3EA6FF] text-white text-xs font-black px-2 py-0.5 rounded mb-2">
                               NEW CUSTOMER EXCLUSIVE
                            </div>
                            <p className="text-4xl font-black text-white mb-2">50% OFF</p>
                            <p className="text-sm text-[#DDD] leading-relaxed">
                               From now on, those who use any DBDGO service for the first time will get a <span className="text-[#3EA6FF] font-bold">50% discount</span> on DBD editing support (once).
                            </p>
                         </div>

                         <a 
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-[#3EA6FF] hover:bg-[#3390DD] text-white px-8 py-3 rounded font-bold text-sm transition-all transform hover:scale-105 uppercase tracking-wide"
                         >
                            <Play size={16} fill="currentColor" /> Visit Editors
                         </a>
                      </motion.div>
                   </div>
                </div>

                {/* Playback Controls */}
                <div className="bg-[#232323] p-2 flex justify-center gap-4 text-[#888] border-t border-[#383838]">
                   <div className="flex gap-1">
                      <div className="hover:text-white cursor-pointer"><SkipBack size={16} /></div>
                      <div className="text-[#3EA6FF] cursor-pointer"><Play size={16} fill="currentColor" /></div>
                      <div className="hover:text-white cursor-pointer"><SkipForward size={16} /></div>
                   </div>
                </div>
             </div>
          </div>

          {/* Timeline Panel */}
          <div className="mt-2 bg-[#232323] border border-[#383838] rounded-md h-32 overflow-hidden relative">
             <div className="bg-[#1D1D1D] h-6 border-b border-[#383838] flex items-center px-2 text-[10px] text-[#666] font-mono">
                00:00:00:00 <span className="ml-auto">00:00:30:00</span>
             </div>
             {/* Playhead */}
             <div className="absolute top-0 left-1/2 h-full w-0.5 bg-[#3EA6FF] z-20">
                <div className="absolute -top-0 -left-[5px] w-[11px] h-[10px] bg-[#3EA6FF]"></div>
             </div>

             {/* Tracks */}
             <div className="p-2 space-y-1">
                <div className="h-8 bg-[#2A2A2A] w-full relative border-b border-[#333]">
                   <span className="absolute left-1 top-1 text-[10px] text-[#555]">V1</span>
                   <div className="absolute left-10 right-10 top-1 bottom-1 bg-purple-900/50 border border-purple-500/50 rounded text-[10px] text-purple-200 flex items-center px-2 overflow-hidden">
                      DBDGO_Main_Ad_Sequence_Final_v3.mp4
                   </div>
                </div>
                <div className="h-8 bg-[#2A2A2A] w-full relative">
                   <span className="absolute left-1 top-1 text-[10px] text-[#555]">A1</span>
                    <div className="absolute left-10 right-10 top-1 bottom-1 bg-green-900/50 border border-green-500/50 rounded text-[10px] text-green-200 flex items-center px-2 overflow-hidden">
                      Background_Music_Upbeat.wav
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>

      {/* --- 16. Sustainability & Safety --- */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
                  {/* Abstract shapes */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                      <div>
                          <div className="inline-flex items-center gap-2 bg-green-900/50 border border-green-500/30 rounded-full px-4 py-1.5 mb-8">
                              <Leaf size={14} className="text-green-400" />
                              <span className="text-green-400 font-bold text-xs uppercase tracking-wide">Sustainable Logistics</span>
                          </div>
                          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Green Fleet. <br />Safe Delivery.</h2>
                          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                              We operate one of the youngest, most fuel-efficient fleets on the East Coast. Combined with our industry-leading safety protocols, we deliver peace of mind with every mile.
                          </p>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                                  <div className="bg-blue-500/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                      <Shield className="text-blue-400" size={24} />
                                  </div>
                                  <h4 className="text-white font-bold text-lg mb-1">DOT Compliant</h4>
                                  <p className="text-slate-400 text-sm">Top-tier safety ratings across all vehicles.</p>
                              </div>
                              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                                  <div className="bg-green-500/20 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                                      <Zap className="text-green-400" size={24} />
                                  </div>
                                  <h4 className="text-white font-bold text-lg mb-1">Eco-Idle™ Tech</h4>
                                  <p className="text-slate-400 text-sm">Reducing emissions during standby times.</p>
                              </div>
                          </div>
                      </div>

                      <div className="space-y-8">
                          {/* Stats Bars */}
                          {[
                              { label: "On-Time Delivery Rate", val: 99, color: "bg-orange-500" },
                              { label: "Fleet Safety Score", val: 98, color: "bg-blue-500" },
                              { label: "Carbon Offset (YTD)", val: 85, color: "bg-green-500" },
                          ].map((stat, i) => (
                              <div key={i}>
                                  <div className="flex justify-between mb-2 text-white font-bold">
                                      <span>{stat.label}</span>
                                      <span>{stat.val}%</span>
                                  </div>
                                  <div className="w-full bg-slate-700 h-4 rounded-full overflow-hidden">
                                      <motion.div 
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${stat.val}%` }}
                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                        className={`h-full rounded-full ${stat.color}`}
                                      />
                                  </div>
                              </div>
                          ))}

                          <div className="pt-8 flex items-center gap-6">
                                <div className="flex items-center gap-2 text-white/80">
                                    <CheckCircle2 size={20} className="text-green-400" />
                                    <span className="font-medium">Real-time GPS</span>
                                </div>
                                <div className="flex items-center gap-2 text-white/80">
                                    <CheckCircle2 size={20} className="text-green-400" />
                                    <span className="font-medium">24/7 Monitoring</span>
                                </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* --- 17. Offers / Promotions --- */}
      <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="text-center mb-12">
                   <h2 className="text-3xl font-black text-slate-900">Exclusive Offers</h2>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   {promotions.map((promo, i) => (
                       <motion.div 
                            key={i}
                            whileHover={{ y: -5 }}
                            className={`relative overflow-hidden rounded-2xl p-8 shadow-lg ${promo.bg}`}
                        >
                            <div className="relative z-10">
                                <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center backdrop-blur-sm mb-6">
                                    <Gift size={24} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                                <p className="opacity-80 mb-6 min-h-[3rem]">{promo.desc}</p>
                                <div className="bg-black/20 rounded-lg px-4 py-3 flex justify-between items-center backdrop-blur-md border border-white/10">
                                    <code className="font-mono font-bold text-lg tracking-wide">{promo.code}</code>
                                    <span className="text-[10px] font-bold uppercase bg-white text-slate-900 px-2 py-1 rounded cursor-pointer hover:bg-slate-100">Copy</span>
                                </div>
                            </div>
                       </motion.div>
                   ))}
               </div>
          </div>
      </section>

      {/* --- 18. How It Works --- */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-black text-slate-900">How It Works</h2>
                  <p className="text-slate-600 mt-4">Simplified logistics in three easy steps.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                  {/* Connecting Line (Desktop) */}
                  <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-100 -z-10"></div>

                  {[
                      { icon: Smartphone, title: "1. Book Instantly", desc: "Select your truck type, route, and schedule online in minutes." },
                      { icon: Package, title: "2. We Load & Drive", desc: "Our professional driver arrives for pickup and handles the transit." },
                      { icon: CheckCircle2, title: "3. Track & Relax", desc: "Monitor your shipment in real-time until safe delivery." }
                  ].map((step, i) => (
                      <div key={i} className="flex flex-col items-center text-center bg-white">
                          <div className="w-24 h-24 bg-slate-50 rounded-full border-4 border-white shadow-lg flex items-center justify-center mb-6">
                              <step.icon size={40} className="text-orange-600" />
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                          <p className="text-slate-600 leading-relaxed max-w-xs">{step.desc}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* --- 19. FAQ Section --- */}
      <section className="py-24 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-black text-slate-900">Frequently Asked Questions</h2>
              </div>
              <div className="space-y-4">
                  {faqs.map((faq, i) => (
                      <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                          <button 
                            onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            className="w-full flex justify-between items-center p-6 text-left font-bold text-slate-800 hover:bg-slate-50 transition-colors"
                          >
                              {faq.q}
                              <ChevronDown size={20} className={`text-slate-400 transition-transform ${openFaq === i ? 'rotate-180 text-orange-600' : ''}`} />
                          </button>
                          <AnimatePresence>
                              {openFaq === i && (
                                  <motion.div 
                                    initial={{ height: 0 }} 
                                    animate={{ height: "auto" }} 
                                    exit={{ height: 0 }} 
                                    className="overflow-hidden"
                                  >
                                      <div className="p-6 pt-0 text-slate-600 leading-relaxed">
                                          {faq.a}
                                      </div>
                                  </motion.div>
                              )}
                          </AnimatePresence>
                      </div>
                  ))}
              </div>
              <div className="text-center mt-10">
                  <p className="text-slate-500 mb-4">Still have questions?</p>
                  <Link to="/contact">
                    <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors flex items-center gap-2 mx-auto">
                        <HelpCircle size={18} /> Contact Support
                    </button>
                  </Link>
              </div>
          </div>
      </section>

      {/* --- 20. Testimonials --- */}
      <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-black text-slate-900">Client Testimonials</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-slate-50 p-8 rounded-2xl shadow-sm border border-slate-100">
                          <div className="flex gap-1 text-orange-500 mb-6">
                              {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                          </div>
                          <p className="text-lg text-slate-600 mb-6 italic leading-relaxed">"DBD Truck Rentals has completely transformed our supply chain. The drivers are professional, punctual, and the booking process is seamless."</p>
                          <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center font-bold text-slate-500 shadow-sm">JD</div>
                              <div>
                                  <p className="font-bold text-slate-900">John Doe</p>
                                  <p className="text-sm text-slate-500 uppercase font-bold">Logistics Manager</p>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* --- 21. Mobile App Showcase --- */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/10 -skew-x-12 translate-x-32 z-0"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                  >
                      <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/50 rounded-full px-4 py-1.5 mb-8">
                          <Smartphone size={16} className="text-orange-400" />
                          <span className="text-orange-400 font-bold text-xs uppercase tracking-wide">Available on iOS & Android</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black mb-6">Logistics in Your Pocket.</h2>
                      <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                          Manage your entire supply chain from anywhere. The DBDGO App gives you the power of a logistics control tower in the palm of your hand.
                      </p>
                      
                      <div className="space-y-6">
                          {[
                              { title: "Real-Time Tracking", desc: "Watch your cargo move on a live map with 30s updates." },
                              { title: "Direct Driver Chat", desc: "Communicate securely with your driver without sharing phone numbers." },
                              { title: "Instant Documents", desc: "Access BOLs, PODs, and invoices instantly after delivery." }
                          ].map((feat, i) => (
                              <div key={i} className="flex gap-4">
                                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                                      <CheckCircle2 className="text-orange-500" size={20} />
                                  </div>
                                  <div>
                                      <h4 className="font-bold text-white text-lg">{feat.title}</h4>
                                      <p className="text-slate-400 text-sm">{feat.desc}</p>
                                  </div>
                              </div>
                          ))}
                      </div>

                      <div className="mt-10 flex gap-4">
                          <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-200 transition-colors">
                              <span className="text-2xl"></span> App Store
                          </button>
                          <button className="bg-transparent border border-white/30 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-white/10 transition-colors">
                              <span className="text-xl">▶</span> Google Play
                          </button>
                      </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                      <div className="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-2xl">
                          <div className="h-[32px] w-[3px] bg-gray-800 absolute -start-[17px] top-[72px] rounded-s-lg"></div>
                          <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[124px] rounded-s-lg"></div>
                          <div className="h-[46px] w-[3px] bg-gray-800 absolute -start-[17px] top-[178px] rounded-s-lg"></div>
                          <div className="h-[64px] w-[3px] bg-gray-800 absolute -end-[17px] top-[142px] rounded-e-lg"></div>
                          <div className="rounded-[2rem] overflow-hidden w-[272px] h-[572px] bg-white relative">
                                {/* App Screen Simulation */}
                                <div className="bg-slate-900 text-white p-6 pb-12 rounded-b-3xl">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center font-bold">A</div>
                                        <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center"><Users size={16} /></div>
                                    </div>
                                    <h4 className="text-2xl font-black mb-1">Hello, Alex</h4>
                                    <p className="text-slate-400 text-xs">2 Active Shipments</p>
                                </div>
                                <div className="p-4 -mt-6">
                                    <div className="bg-white rounded-2xl p-4 shadow-lg border border-slate-100 mb-4">
                                        <div className="flex justify-between mb-2">
                                            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded">EN ROUTE</span>
                                            <span className="text-xs font-bold text-slate-400">20 min away</span>
                                        </div>
                                        <div className="h-24 bg-slate-100 rounded-xl mb-3 relative overflow-hidden">
                                             <div className="absolute inset-0 bg-blue-100 opacity-50" style={{backgroundImage: 'radial-gradient(circle, #cbd5e1 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-orange-500 rounded-full ring-4 ring-white shadow-md"></div>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="font-bold text-slate-900 text-sm">Newark → NYC</p>
                                                <p className="text-xs text-slate-500">Volvo VNL 860</p>
                                            </div>
                                            <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center text-white"><ArrowRight size={14} /></div>
                                        </div>
                                    </div>
                                    <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                         <div className="flex gap-3 mb-2">
                                             <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-blue-600"><CreditCard size={20} /></div>
                                             <div>
                                                 <p className="font-bold text-slate-900 text-sm">Invoices Due</p>
                                                 <p className="text-xs text-slate-500">2 Pending Payment</p>
                                             </div>
                                         </div>
                                    </div>
                                </div>
                          </div>
                      </div>
                  </motion.div>
              </div>
          </div>
      </section>

      {/* --- 22. Tech Partners Ecosystem --- */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
               <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-8">Powered by Industry Leaders</p>
               <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                   {[
                       { name: "VOLVO", icon: Truck },
                       { name: "SAMSARA", icon: Wifi },
                       { name: "STRIPE", icon: CreditCard },
                       { name: "THERMO KING", icon: Cpu }
                   ].map((partner, i) => (
                       <div key={i} className="flex items-center gap-2 group cursor-default">
                           <partner.icon size={32} className="text-slate-800 group-hover:text-orange-600 transition-colors" />
                           <span className="font-black text-2xl text-slate-800 tracking-tighter">{partner.name}</span>
                       </div>
                   ))}
               </div>
           </div>
      </section>

      {/* --- 23. CTA Footer Banner --- */}
      <section className="relative py-28 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          
          <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                  <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Ready to Roll?</h2>
                  <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
                      Join hundreds of businesses trusting DBD for their logistics needs. 
                      Sign up for our newsletter to get the latest fleet updates and deals.
                  </p>

                  {/* Newsletter Form */}
                  <div className="max-w-md mx-auto bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 flex mb-12">
                      <input 
                        type="email" 
                        placeholder="Enter your work email" 
                        className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/50 px-4 font-medium"
                      />
                      <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-orange-500 hover:text-white transition-all">
                          Subscribe
                      </button>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-6">
                      <Link to="/booking">
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all shadow-xl shadow-orange-600/30 ring-4 ring-orange-600/20"
                        >
                            Book a Truck Now
                        </motion.button>
                      </Link>
                      <a href="https://wa.me/15551234567" target="_blank" rel="noreferrer">
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all shadow-xl shadow-green-600/30 flex items-center justify-center gap-2"
                        >
                            WhatsApp Chat
                        </motion.button>
                      </a>
                  </div>
              </motion.div>
          </div>
      </section>

    </div>
  );
};

export default Home;