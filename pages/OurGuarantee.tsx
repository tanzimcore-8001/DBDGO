
import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Shield, Clock, DollarSign, HeartHandshake, CheckCircle2, ArrowRight, Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const OurGuarantee: React.FC = () => {
  // Background Blob Animation Variants
  const blobVariants: Variants = {
    animate: {
      x: [0, 100, -100, 0],
      y: [0, -100, 100, 0],
      scale: [1, 1.2, 0.8, 1],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  const guarantees = [
    {
      id: 1,
      icon: Clock,
      title: "On-Time or It's Free",
      desc: "If our driver is more than 60 minutes late without prior notice, your entire haul is on the house. No questions asked."
    },
    {
      id: 2,
      icon: DollarSign,
      title: "Price Lock Promise",
      desc: "The quote you see is the price you pay. Zero hidden fees, zero fuel surcharges after booking. 100% Transparency."
    },
    {
      id: 3,
      icon: Shield,
      title: "Total Cargo Protection",
      desc: "Every inch of your freight is insured up to $250,000 automatically. We treat your goods like our own."
    },
    {
      id: 4,
      icon: HeartHandshake,
      title: "24/7 Human Dispatch",
      desc: "No robots when it matters. You get a direct line to a US-based logistics expert, day or night."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden text-white selection:bg-orange-500 selection:text-white pt-20">
      
      {/* --- Animated Ambient Background --- */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          variants={blobVariants}
          animate="animate"
          className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px]" 
        />
        <motion.div 
          variants={blobVariants}
          animate="animate"
          transition={{ delay: 2 }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-orange-600/20 rounded-full blur-[120px]" 
        />
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        
        {/* --- Hero Section --- */}
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ filter: 'blur(20px)', opacity: 0, y: 50 }}
            animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
          >
            Our Guarantee
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.8, duration: 1 }}
             className="text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed"
          >
            We don't just move cargo. We move with a promise. <br/>
            Experience logistics without the risk.
          </motion.p>
        </div>

        {/* --- The 4 Guarantees (Glass Cards) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {guarantees.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ filter: 'blur(30px)', opacity: 0, scale: 0.8 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.1, 
                type: "spring", 
                stiffness: 50 
              }}
              whileHover={{ 
                y: -10, 
                boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
                borderColor: "rgba(255,255,255,0.4)"
              }}
              className="group relative p-10 rounded-[2.5rem] border border-white/10 overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)"
              }}
            >
              {/* Internal Glow on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex flex-col items-start h-full">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white group-hover:bg-white group-hover:text-slate-900 transition-colors duration-500 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  <item.icon size={32} />
                </div>
                <h3 className="text-3xl font-bold mb-4">{item.title}</h3>
                <p className="text-lg text-white/60 leading-relaxed">{item.desc}</p>
                
                <div className="mt-auto pt-8 flex items-center gap-2 text-sm font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-orange-400">
                  <CheckCircle2 size={16} /> Verified
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- NEW SECTION 1: The Clarity Gap --- */}
        <div className="mb-32">
            <h2 className="text-4xl font-bold text-center mb-16 text-white/90">The Clarity Gap</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                {/* The Other Guys */}
                <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-10 rounded-[3rem] border border-white/5 relative overflow-hidden flex flex-col items-center justify-center text-center h-96"
                style={{ background: "rgba(255,255,255,0.02)" }}
                >
                    <div className="absolute inset-0 backdrop-blur-[10px] bg-slate-900/50 z-10 flex flex-col items-center justify-center">
                        <h3 className="text-3xl font-bold text-white/20 blur-[2px] mb-4">Industry Standard</h3>
                        <div className="space-y-4 text-white/10 blur-[1px] font-semibold">
                            <p>Hidden Fuel Surcharges?</p>
                            <p>Broker Middlemen?</p>
                            <p>Delayed Updates?</p>
                        </div>
                        <X className="text-red-500/50 w-24 h-24 absolute opacity-20" />
                    </div>
                </motion.div>

                {/* DBDGO */}
                <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-10 rounded-[3rem] border border-white/20 relative overflow-hidden flex flex-col items-center justify-center text-center h-96"
                style={{ 
                    background: "rgba(255,255,255,0.05)",
                    backdropFilter: "blur(40px)",
                    boxShadow: "0 0 50px rgba(249, 115, 22, 0.1)"
                }}
                >
                    <h3 className="text-3xl font-black text-white mb-8">The DBD Standard</h3>
                    <div className="space-y-6 w-full max-w-sm">
                        {['Crystal Clear Pricing', 'Direct Driver Access', 'Real-Time Telemetry'].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/10">
                                <div className="bg-green-500 rounded-full p-1"><Check size={14} className="text-white" /></div>
                                <span className="font-bold">{item}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>

        {/* --- NEW SECTION 2: Instant Claim Protocol --- */}
        <div className="mb-32">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-white/90">Claims in Seconds. Not Days.</h2>
                <p className="text-white/50 mt-4">We built a guarantee you can actually use.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { step: "01", title: "Tap 'Report'", desc: "One button in your dashboard." },
                    { step: "02", title: "Auto-Verify", desc: "Our AI checks GPS logs instantly." },
                    { step: "03", title: "Refund Issued", desc: "Credits applied to your wallet immediately." }
                ].map((s, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -10, backgroundColor: "rgba(255,255,255,0.08)" }}
                        className="p-8 rounded-[2rem] border border-white/10 relative"
                        style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(15px)" }}
                    >
                        <div className="text-6xl font-black text-white/5 absolute top-4 right-6">{s.step}</div>
                        <div className="w-12 h-12 rounded-full bg-orange-600/20 flex items-center justify-center text-orange-500 mb-6 border border-orange-500/30">
                            <ArrowRight size={20} className={i === 2 ? 'opacity-0' : ''} />
                            {i === 2 && <Check size={20} />}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                        <p className="text-white/50 text-sm">{s.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* --- NEW SECTION 3: CEO Pledge --- */}
        <div className="mb-32 flex justify-center">
            <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                className="max-w-4xl w-full p-12 md:p-16 rounded-[3rem] border border-white/20 text-center relative overflow-hidden"
                style={{ 
                    background: "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)", 
                    backdropFilter: "blur(40px)" 
                }}
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50"></div>
                
                <h2 className="text-3xl md:text-5xl font-serif italic mb-8 text-white/90">
                    "Trust is the only currency that matters in logistics. If we break it, we pay for it."
                </h2>
                
                <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/20 mb-4">
                        <img src="https://scontent.fdac142-1.fna.fbcdn.net/v/t39.30808-6/555535057_122239012064163408_3563762104986663320_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=fOScfdjC1jgQ7kNvwFFoc2E&_nc_oc=AdmYehH5sZCftwDwlwLiafcdH6z21s6tXEoksgkpkhFjdDalHn_Z824BuGk42gTOH60&_nc_zt=23&_nc_ht=scontent.fdac142-1.fna&_nc_gid=oSeWH-Pdkl7AGEMI9owm9g&oh=00_AfhFCZwSBP7JAkehc8ioGOqJFtDqvQayr4Ur05EOB2Pi6g&oe=6928D953" alt="CEO" className="w-full h-full object-cover" />
                    </div>
                    <div className="font-bold text-lg">Tanzim Ahmed</div>
                    <div className="text-orange-500 text-sm font-bold uppercase tracking-widest">Founder & CEO</div>
                    
                    {/* Simulated Signature */}
                    <div className="mt-8 opacity-60 font-serif italic text-4xl transform -rotate-2">
                        TanzimCore
                    </div>
                </div>
            </motion.div>
        </div>

        {/* --- Trust Counters (Blurred Circles) --- */}
        <div className="flex flex-wrap justify-center gap-10 md:gap-20 mb-32">
          {[
            { val: "100%", label: "Satisfaction" },
            { val: "0%", label: "Hidden Fees" },
            { val: "24/7", label: "Support" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-48 h-48 rounded-full flex flex-col items-center justify-center border border-white/10 group"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)"
              }}
            >
              <div className="absolute inset-0 rounded-full border border-white/20 scale-110 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-700" />
              <h3 className="text-5xl font-black text-white mb-2 drop-shadow-lg">{stat.val}</h3>
              <p className="text-sm font-bold uppercase tracking-widest text-white/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* --- CTA Section --- */}
        <div className="text-center pb-20">
          <h2 className="text-3xl font-bold mb-12 text-white/80">Ready to experience the standard?</h2>
          
          <Link to="/booking">
            <motion.button
              initial={{ filter: 'blur(10px)' }}
              whileHover={{ 
                filter: 'blur(0px)', 
                scale: 1.1,
              }}
              transition={{ duration: 0.4 }}
              className="relative group px-12 py-6 rounded-full overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(25px)", // High blur initially
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 0 40px rgba(249, 115, 22, 0.3)"
              }}
            >
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
              
              <div className="relative z-10 flex items-center gap-3 text-2xl font-black text-white">
                Book with Confidence <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          </Link>
          <p className="mt-6 text-sm text-white/30 font-medium">
            *Terms apply. But mostly just common sense and good service.
          </p>
        </div>

      </div>
    </div>
  );
};

export default OurGuarantee;
