import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-24 pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-slate-900 mb-6">Driving Business Forward</h1>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                DBD Truck Rentals was founded with a simple mission: to modernize the short-haul trucking industry in New York and New Jersey. We saw a gap for reliable, on-demand 32ft trailer rentals with professional drivers—so we built the fleet to fill it.
            </p>
        </div>

        {/* Stats/Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
            {[
                { icon: Shield, title: "Safety First", desc: "Our drivers are CDL certified with clean records and our fleet is maintained weekly." },
                { icon: Users, title: "Client Focused", desc: "We treat every pallet like it's our own. 24/7 support for every shipment." },
                { icon: Award, title: "Premium Fleet", desc: "We only run late-model Volvos. Reliability isn't an option, it's a guarantee." }
            ].map((item, i) => (
                <div key={i} className="text-center p-6 bg-slate-50 rounded-xl">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                        <item.icon className="text-orange-600" size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.desc}</p>
                </div>
            ))}
        </div>

        {/* Story Section */}
        <div className="bg-slate-900 rounded-3xl overflow-hidden text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-12 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-6">Our Journey</h2>
                    <div className="space-y-8 border-l-2 border-slate-700 pl-8 ml-4">
                        <div className="relative">
                            <div className="absolute -left-[41px] top-0 w-6 h-6 bg-orange-600 rounded-full border-4 border-slate-900"></div>
                            <h4 className="text-xl font-bold text-orange-500">2018</h4>
                            <p className="text-slate-400 mt-2">Founded in Newark, NJ with just 2 trucks.</p>
                        </div>
                        <div className="relative">
                             <div className="absolute -left-[41px] top-0 w-6 h-6 bg-slate-700 rounded-full border-4 border-slate-900"></div>
                            <h4 className="text-xl font-bold text-white">2020</h4>
                            <p className="text-slate-400 mt-2">Expanded to 15 trucks to meet e-commerce demand.</p>
                        </div>
                        <div className="relative">
                             <div className="absolute -left-[41px] top-0 w-6 h-6 bg-slate-700 rounded-full border-4 border-slate-900"></div>
                            <h4 className="text-xl font-bold text-white">2023</h4>
                            <p className="text-slate-400 mt-2">Launched real-time digital booking platform.</p>
                        </div>
                    </div>
                </div>
                <div className="h-96 lg:h-auto bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop")' }}></div>
            </div>
        </div>

      </div>
    </motion.div>
  );
};

export default About;