

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera, Truck, Wrench, Package, Shield, Maximize2 } from 'lucide-react';

const galleryPhotos = [
  "https://i.postimg.cc/7hR3vN3T/image.png",
  "https://i.postimg.cc/d1T5YkXW/image.png",
  "https://i.postimg.cc/Qd9y6Mh1/image.png",
  "https://i.postimg.cc/fW0DkG3C/image.png",
  "https://i.postimg.cc/50t0T8Gv/image.png",
  "https://i.postimg.cc/Kz5jY01W/image.png"
];

const fleetImages = [
  galleryPhotos[0],
  galleryPhotos[1],
  galleryPhotos[2],
  galleryPhotos[3],
  galleryPhotos[4],
  galleryPhotos[5],
];

const garageImages = [
  { src: galleryPhotos[2], title: "Service Bay 1", desc: "Daily safety inspections" },
  { src: galleryPhotos[3], title: "Mechanic Crew", desc: "Certified Volvo technicians" },
  { src: galleryPhotos[0], title: "Parts Dept", desc: "Genuine OEM replacements" },
  { src: galleryPhotos[1], title: "Wash Station", desc: "Sparkling clean for every client" },
];

const cargoImages = [
  { src: galleryPhotos[4], title: "Precision Loading", desc: "Every inch utilized efficiently." },
  { src: galleryPhotos[5], title: "Secure Strapping", desc: "E-Track systems locking cargo in place." },
  { src: galleryPhotos[2], title: "Climate Control", desc: "Reefer units maintaining -20°F." },
];

const Gallery: React.FC = () => {
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: scrollRef });
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-50%"]);

  return (
    <div className="min-h-screen bg-slate-950 overflow-x-hidden" ref={scrollRef}>
      
      {/* --- 1. Hero Section --- */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/80 to-slate-950 z-10" />
          <img 
            src={galleryPhotos[0]} 
            className="w-full h-full object-cover opacity-60 animate-pulse-slow"
            alt="Gallery Hero"
          />
        </div>
        
        <div className="relative z-20 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-full text-white text-sm font-bold uppercase tracking-widest mb-8">
              <Camera size={16} /> The Visual Experience
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6">
              Art of <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">Logistics</span>
            </h1>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto font-light">
              Explore our premium fleet, state-of-the-art maintenance hubs, and the precision of our cargo handling operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- 2. The Fleet (Horizontal Scroll) --- */}
      <section className="py-24 relative z-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 mb-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <div className="p-3 bg-orange-600 rounded-xl text-white">
              <Truck size={32} />
            </div>
            <div>
              <h2 className="text-4xl font-black text-white">The Iron Fleet</h2>
              <p className="text-slate-400">Premium Volvo VNL 860s & Custom Trailers</p>
            </div>
          </motion.div>
        </div>

        {/* Infinite Marquee effect */}
        <div className="w-full overflow-hidden">
          <motion.div 
            className="flex gap-8 px-4"
            style={{ x }} // Parallax horizontal movement on scroll
          >
            {[...fleetImages, ...fleetImages, ...fleetImages].map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
                className="relative min-w-[400px] md:min-w-[600px] h-[350px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer"
              >
                <img src={img} className="w-full h-full object-cover" alt={`Fleet ${i}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <div>
                    <p className="text-orange-500 font-bold text-xs uppercase tracking-wider mb-1">Unit #{8800 + i}</p>
                    <h3 className="text-white font-bold text-2xl">Volvo VNL Series</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- 3. The Hub (Maintenance & Garage) --- */}
      <section className="py-24 bg-slate-900 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-orange-600/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
            >
              <Wrench className="text-slate-500 mx-auto mb-4" size={48} />
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Mission Control</h2>
              <p className="text-slate-400 text-lg">Where maintenance meets perfection. Our depot is open 24/7.</p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {garageImages.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-96 rounded-[2rem] overflow-hidden shadow-xl"
              >
                <img src={img.src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={img.title} />
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500" />
                
                {/* Animated Overlay Text */}
                <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                    <h3 className="text-2xl font-bold text-white mb-2">{img.title}</h3>
                    <p className="text-slate-300">{img.desc}</p>
                    <div className="mt-4 h-1 w-0 bg-orange-500 group-hover:w-full transition-all duration-700 rounded-full"></div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 p-2 rounded-full text-white">
                  <Maximize2 size={20} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. Inside The Box (Cargo Handling) --- */}
      <section className="py-32 bg-slate-950 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div>
              <div className="flex items-center gap-3 text-blue-500 mb-4 font-bold uppercase tracking-wider">
                <Package size={24} />
                <span>Storage & Integrity</span>
              </div>
              <h2 className="text-5xl font-black text-white leading-tight">
                Inside the <br/> <span className="text-blue-600">Box.</span>
              </h2>
            </div>
            <p className="text-slate-400 max-w-md text-lg text-right md:text-left">
              See how we secure, stack, and protect your valuable cargo. Safety starts before the engine turns on.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {cargoImages.map((img, i) => (
               <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="relative group"
               >
                 <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-white/10">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 z-10" />
                    <img src={img.src} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={img.title} />
                    
                    <div className="absolute bottom-8 left-8 z-20">
                      <div className="w-12 h-1 bg-blue-600 mb-4 rounded-full" />
                      <h3 className="text-3xl font-bold text-white mb-2">{img.title}</h3>
                      <p className="text-slate-400 font-medium">{img.desc}</p>
                    </div>

                    {/* Hover Reveal Overlay */}
                    <div className="absolute inset-0 bg-blue-600/90 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm translate-y-full group-hover:translate-y-0">
                        <div className="text-center p-8">
                            <Shield className="w-16 h-16 text-white mx-auto mb-4" />
                            <h4 className="text-2xl font-bold text-white mb-2">DBD Certified Safe</h4>
                            <p className="text-blue-100">Passed 15-point pre-trip inspection protocol.</p>
                        </div>
                    </div>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* --- 5. Footer CTA --- */}
      <section className="py-20 bg-white text-slate-900 text-center">
        <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl md:text-6xl font-black mb-8">Seen Enough?</h2>
            <p className="text-xl text-slate-600 mb-10">The pictures are great, but the service is better.</p>
            <div className="flex justify-center gap-4">
                 <a href="#/booking" className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors">
                    Book This Fleet
                 </a>
                 <a href="#/fleet" className="bg-slate-100 text-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-200 transition-colors border border-slate-200">
                    View Specs
                 </a>
            </div>
        </div>
      </section>

    </div>
  );
};

export default Gallery;