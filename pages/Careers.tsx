import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Truck, Wifi, Calendar, CheckSquare, Users, Award, Briefcase, Phone, Upload, MapPin, Loader2 } from 'lucide-react';

const content = {
  en: {
    hero: {
      headline: "Drive for the Only Company That Gives You Respect, Top Pay & Real Freedom",
      subheadline: "At DBDGO (by TanzimCore), we don’t just hire drivers — we partner with the best."
    },
    benefits: [
      { icon: DollarSign, text: "$1,800 – $2,800/week", subtext: "NY/NJ local & port runs" },
      { icon: Truck, text: "Brand New 2025 Volvo VNL Fleet", subtext: "Liquid Titanium Silver + Deep Indigo Blue" },
      { icon: Wifi, text: "100% Real-Time Control", subtext: "Drivers see the same live map as the customer" },
      { icon: Calendar, text: "Weekly Pay + Direct Deposit", subtext: "Every Friday, no excuses" },
      { icon: CheckSquare, text: "No Forced Dispatch", subtext: "You choose the loads you want" },
      { icon: Users, text: "Owner-Operators Welcome", subtext: "Keep 88–92% of the load, we handle paperwork" }
    ],
    positions: {
      title: "Open Positions",
      jobs: [
        { title: "CDL-A Company Driver", desc: "(With-Driver 32ft Container Runs) – NY/NJ" },
        { title: "Owner-Operator", desc: "(Bring your own truck or use ours)" }
      ]
    },
    form: {
      title: "Application Form",
      fullName: "Full Name",
      phone: "Phone (WhatsApp enabled)",
      cdl: "CDL Number",
      experience: "Years of Experience",
      preferredRun: "Preferred Run",
      runs: ["Local", "Port", "Regional"],
      resume: "Resume Upload (or type experience)",
      button: "Join the DBDGO Family – Apply in 60 Seconds"
    },
    cta: {
      headline: "Limited spots. Only the best drivers get in.",
      subheadline: "Apply now before someone else takes your truck."
    },
    footer: "DBDGO – Built by TanzimCore. Where drivers are treated like owners."
  },
  bn: {
    hero: {
      headline: "একমাত্র কোম্পানিতে ড্রাইভ করুন যা আপনাকে সম্মান, সেরা বেতন এবং আসল স্বাধীনতা দেয়",
      subheadline: "DBDGO-তে (TanzimCore দ্বারা নির্মিত), আমরা শুধু ড্রাইভার নিয়োগ করি না — আমরা সেরাদের সাথে অংশীদারিত্ব করি।"
    },
    benefits: [
      { icon: DollarSign, text: "$1,800 – $2,800/সপ্তাহ", subtext: "NY/NJ স্থানীয় এবং পোর্ট রান" },
      { icon: Truck, text: "ব্র্যান্ড নিউ 2025 ভলভো ভিএনএল ফ্লিট", subtext: "লিকুইড টাইটানিয়াম সিলভার + ডিপ ইন্ডিগো ব্লু" },
      { icon: Wifi, text: "100% রিয়েল-টাইম কন্ট্রোল", subtext: "ড্রাইভাররা গ্রাহকের মতো একই লাইভ ম্যাপ দেখতে পায়" },
      { icon: Calendar, text: "সাপ্তাহিক বেতন + সরাসরি জমা", subtext: "প্রতি শুক্রবার, কোনো অজুহাত নেই" },
      { icon: CheckSquare, text: "কোনো জোরপূর্বক প্রেরণ নেই", subtext: "আপনি আপনার পছন্দের লোড বেছে নিন" },
      { icon: Users, text: "মালিক-অপারেটরদের স্বাগতম", subtext: "লোডের 88-92% রাখুন, আমরা কাগজপত্র সামলাই" }
    ],
    positions: {
      title: "খালি পদ",
      jobs: [
        { title: "CDL-A কোম্পানি ড্রাইভার", desc: "(ড্রাইভার সহ 32ft কন্টেইনার রান) – NY/NJ" },
        { title: "মালিক-অপারেটর", desc: "(আপনার নিজের ট্রাক আনুন বা আমাদেরটি ব্যবহার করুন)" }
      ]
    },
    form: {
      title: "আবেদনপত্র",
      fullName: "পুরো নাম",
      phone: "ফোন (হোয়াটসঅ্যাপ সক্রিয়)",
      cdl: "সিডিএল নম্বর",
      experience: "অভিজ্ঞতার বছর",
      preferredRun: "পছন্দের রান",
      runs: ["স্থানীয়", "পোর্ট", "আঞ্চলিক"],
      resume: "রেজুমে আপলোড করুন (বা অভিজ্ঞতা টাইপ করুন)",
      button: "DBDGO পরিবারে যোগ দিন – 60 সেকেন্ডে আবেদন করুন"
    },
    cta: {
      headline: "সীমিত আসন। শুধুমাত্র সেরা ড্রাইভাররাই সুযোগ পায়।",
      subheadline: "অন্য কেউ আপনার ট্রাক নেওয়ার আগে এখনই আবেদন করুন।"
    },
    footer: "DBDGO – TanzimCore দ্বারা নির্মিত। যেখানে চালকদের মালিকের মতো সম্মান করা হয়।"
  }
};

const Careers: React.FC = () => {
    const [language, setLanguage] = useState<'en' | 'bn'>('en');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const selectedContent = content[language];

    const handleApply = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1500);
    }

    const LanguageToggle = () => (
        <div className="absolute top-28 right-6 z-30">
            <div className="bg-white/10 backdrop-blur-md p-1 rounded-full flex items-center border border-white/20">
                <button 
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'en' ? 'bg-white text-slate-900' : 'text-white'}`}
                >
                    EN
                </button>
                <button 
                    onClick={() => setLanguage('bn')}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${language === 'bn' ? 'bg-white text-slate-900' : 'text-white'}`}
                >
                    BN
                </button>
            </div>
        </div>
    );

  return (
    <div className="bg-slate-900 text-white pt-20">
      <LanguageToggle />
      {/* Hero */}
      <div className="relative text-center py-24 px-4 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1605218427368-35b86128038c?q=80&w=2070&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Driver" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black mb-6">{selectedContent.hero.headline}</h1>
          <p className="text-lg text-slate-300">{selectedContent.hero.subheadline}</p>
        </motion.div>
      </div>

      {/* Benefits */}
      <div className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {selectedContent.benefits.map((benefit, i) => (
            <motion.div key={i} whileHover={{ y: -5 }} className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
              <div className="w-12 h-12 bg-orange-600/20 text-orange-400 flex items-center justify-center rounded-xl mb-4">
                <benefit.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{benefit.text}</h3>
              <p className="text-slate-400">{benefit.subtext}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Open Positions */}
      <div className="py-20 px-4 bg-slate-950">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-10">{selectedContent.positions.title}</h2>
            <div className="space-y-6">
                {selectedContent.positions.jobs.map((job, i) => (
                    <div key={i} className="bg-slate-800 p-6 rounded-xl flex justify-between items-center text-left">
                        <div>
                            <h3 className="font-bold text-lg text-orange-400">{job.title}</h3>
                            <p className="text-slate-400 text-sm">{job.desc}</p>
                        </div>
                        <Award size={24} className="text-slate-500" />
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Application Form */}
      <div className="py-20 px-4">
          <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-10">{selectedContent.form.title}</h2>
              {isSubmitted ? (
                <div className="bg-green-500/10 border border-green-500/30 text-center p-10 rounded-xl">
                    <h3 className="text-2xl font-bold text-green-400">Application Received!</h3>
                    <p className="text-slate-300 mt-2">Our team will review your details and contact you via WhatsApp shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleApply} className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input icon={Briefcase} label={selectedContent.form.fullName} name="fullName" />
                        <Input icon={Phone} label={selectedContent.form.phone} name="phone" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input icon={Award} label={selectedContent.form.cdl} name="cdl" />
                        <Input icon={Calendar} label={selectedContent.form.experience} name="experience" type="number" />
                    </div>
                    <div>
                        <label className="text-xs text-slate-400 font-bold mb-2 flex items-center gap-2"><MapPin size={14} />{selectedContent.form.preferredRun}</label>
                        <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white">
                            {selectedContent.form.runs.map(run => <option key={run}>{run}</option>)}
                        </select>
                    </div>
                    <div>
                         <label className="text-xs text-slate-400 font-bold mb-2 flex items-center gap-2"><Upload size={14} />{selectedContent.form.resume}</label>
                         <textarea rows={3} placeholder={language === 'en' ? 'Or type your experience here...' : 'অথবা আপনার অভিজ্ঞতা এখানে টাইপ করুন...'} className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder:text-slate-500"></textarea>
                    </div>
                    <button type="submit" disabled={isSubmitting} className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:bg-slate-600">
                        {isSubmitting ? <Loader2 className="animate-spin" /> : selectedContent.form.button}
                    </button>
                </form>
              )}
          </div>
      </div>
      
      {/* CTA */}
      <div className="bg-gradient-to-t from-orange-600/20 to-transparent py-20 px-4">
        <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-2">{selectedContent.cta.headline}</h3>
            <p className="text-slate-400">{selectedContent.cta.subheadline}</p>
        </div>
      </div>

      {/* Footer Tagline */}
      <footer className="py-8 text-center border-t border-slate-800">
        <p className="text-sm text-slate-500">{selectedContent.footer}</p>
      </footer>
    </div>
  );
};

const Input = ({ icon: Icon, label, ...props }: any) => (
    <div>
        <label className="text-xs text-slate-400 font-bold mb-2 flex items-center gap-2"><Icon size={14} />{label}</label>
        <input {...props} className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white" />
    </div>
);

export default Careers;
