import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Anchor, Container, Truck, Calendar, Info, Loader2, Shield, CheckCircle2, ArrowRight, Ship, FileText, MapPin, Box, X, Check, Weight, Thermometer, Clock, Wallet, Phone, Navigation } from 'lucide-react';
import { fleetData } from './Fleet';
import { Truck as TruckType } from '../types';
import { DatePicker } from '../components/DatePicker';
import { useAuth } from '../context/AuthContext';


const steps = [
    { id: 1, title: "Movement", icon: Ship },
    { id: 2, title: "Terminal", icon: Anchor },
    { id: 3, title: "Container", icon: Container },
    { id: 4, title: "Route", icon: MapPin },
    { id: 5, title: "Schedule", icon: Calendar },
    { id: 6, title: "Services", icon: Box }
];

const PortServices: React.FC = () => {
  const navigate = useNavigate();
  const { user, deductBalance } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isTruckModalOpen, setIsTruckModalOpen] = useState(false);
  const [selectedTruck, setSelectedTruck] = useState<TruckType | null>(null);
  const [tempSelectedTruck, setTempSelectedTruck] = useState<TruckType | null>(null);
  const [isBookingActive, setIsBookingActive] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState(800);
  
  // New Payment State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');
  const [paymentAmount, setPaymentAmount] = useState('100'); // '50' or '100' percent
  const [errorMsg, setErrorMsg] = useState('');
  
  const [formData, setFormData] = useState({
    movementType: 'import',
    portTerminal: 'PNYNJ',
    containerNumber: '',
    sealNumber: '',
    containerSize: '40ft',
    containerType: 'dry',
    grossWeight: '',
    weightUnit: 'lbs',
    pickupAddress: '',
    deliveryAddress: '',
    distance: '',
    distanceUnit: 'mi',
    date: '',
    timeSlot: 'any',
    asap: false,
    customsClearance: false,
    chassisRental: true,
    overnightParking: false,
    liftgate: false,
    hazmat: false,
    loadType: 'live',
    twicRequired: 'yes',
    overweight: 'no',
    reeferTemp: '',
    gensetNeeded: 'no',
    freeTime: '',
    detentionHours: '',
    specialInstructions: ''
  });

  useEffect(() => {
    let total = 0;
    const baseRate = 800;
    const distance = parseFloat(formData.distance) || 0;
    const unit = formData.distanceUnit;
    const threshold = unit === 'mi' ? 50 : 80;

    if (distance > 0) {
        total += baseRate;
        if (distance > threshold) {
            const extraDistance = distance - threshold;
            const extraBlocks = Math.ceil(extraDistance / threshold);
            total += extraBlocks * 200;
        }
    } else {
        total = baseRate;
    }

    if (formData.asap) total += 150;
    if (formData.customsClearance) total += 150;

    setEstimatedPrice(total);
  }, [formData.distance, formData.distanceUnit, formData.asap, formData.customsClearance]);

  const handleNext = () => { if (currentStep < 6) setCurrentStep(prev => prev + 1); };
  const handleBack = () => { if (currentStep > 1) setCurrentStep(prev => prev + 1); };
  
  const handleRequestDriver = () => setIsTruckModalOpen(true);
  
  const handleConfirmTruck = () => {
    setSelectedTruck(tempSelectedTruck);
    setIsTruckModalOpen(false);
    if (!user) {
        navigate('/login');
        return;
    }
    setPaymentStatus('idle');
    setErrorMsg('');
    setIsPaymentModalOpen(true);
  };

  const handleConfirmPayment = () => {
    if (!user) return;

    const percentage = parseInt(paymentAmount) / 100;
    const amountToPay = estimatedPrice * percentage;

    if (user.walletBalance < amountToPay) {
      setErrorMsg('Insufficient Wallet Balance.');
      return;
    }

    setPaymentStatus('processing');
    setErrorMsg('');

    setTimeout(() => {
      const success = deductBalance(amountToPay);
      if (success) {
        setPaymentStatus('success');
        setIsBookingActive(true);
      } else {
        setPaymentStatus('idle');
        setErrorMsg('Payment Failed. Please try again.');
      }
    }, 1500);
  };

  const closePaymentModal = () => {
    setIsPaymentModalOpen(false);
    if (paymentStatus === 'success') {
      setTimeout(() => setPaymentStatus('idle'), 500);
    }
  };
  
  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-20">
      <div className="bg-slate-900 text-white pt-20 pb-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555529733-0e670560f7e1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                  <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 px-4 py-1.5 rounded-full text-blue-300 text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-md">
                      <Anchor size={14} /> Global Logistics
                  </div>
                  <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
                      Port Drayage <span className="text-blue-500">Mastered.</span>
                  </h1>
              </motion.div>
          </div>
      </div>

      {/* --- NEW Informational Sections --- */}
      <div className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section 1: Your Port Advantage */}
          <div className="text-center mb-20">
            <h2 className="text-3xl font-black text-slate-900 mb-4">Your Port Advantage</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Reliability, transparency, and expert handling for every container.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {[
              { icon: Shield, title: "TWIC Certified Drivers", desc: "Every driver is credentialed for secure port access." },
              { icon: MapPin, title: "Real-Time GPS Tracking", desc: "Monitor your container's journey from port to door." },
              { icon: Phone, title: "24/7 Dispatch Support", desc: "A human expert is always available to assist you." },
              { icon: FileText, title: "Seamless Customs Help", desc: "We help coordinate with brokers to minimize delays." }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <item.icon size={32} />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Section 2: The 3-Step Drayage Flow */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">The 3-Step Drayage Flow</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">From terminal to destination, simplified.</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-12 left-0 right-0 w-full">
                <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="w-full h-10">
                    <path d="M 10 5 C 30 10, 40 0, 60 5 S 80 10, 90 5" stroke="#e2e8f0" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                </svg>
            </div>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {[
                { icon: FileText, title: "1. Submit Request", desc: "Fill out our simple 6-step form with your container and route details." },
                { icon: Truck, title: "2. Choose Your Truck", desc: "Select a premium Volvo truck from our available live fleet." },
                { icon: Navigation, title: "3. Track Live", desc: "Get a real-time GPS link the moment your truck is dispatched." }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-100 shadow-lg flex items-center justify-center mb-6 z-10">
                    <step.icon size={40} className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed max-w-xs">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      
      {/* Section 3: Major Terminals */}
      <div className="bg-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-black text-white mb-8">Major Terminals Covered</h2>
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-slate-400 font-bold">
            <span>Port of NY/NJ</span><span className="text-slate-600">•</span>
            <span>Port Newark</span><span className="text-slate-600">•</span>
            <span>Maher</span><span className="text-slate-600">•</span>
            <span>APM Terminals</span><span className="text-slate-600">•</span>
            <span>PNCT</span><span className="text-slate-600">•</span>
            <span>Long Beach</span><span className="text-slate-600">•</span>
            <span>Los Angeles</span><span className="text-slate-600">•</span>
            <span>Savannah</span><span className="text-slate-600">•</span>
            <span>Houston</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            
            {/* Left: Form Wizard */}
            <div className="lg:col-span-2">
                <AnimatePresence>
                    {isBookingActive && (
                        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="bg-green-500/10 border border-green-500/30 p-6 rounded-2xl mb-8 flex items-center gap-4">
                            <CheckCircle2 size={32} className="text-green-500" />
                            <div>
                                <h3 className="font-bold text-green-800">Port Service Active</h3>
                                <p className="text-sm text-green-700">Selected Truck: <span className="font-bold">{selectedTruck?.name} ({selectedTruck?.type})</span></p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                
                <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8">
                    {/* Stepper */}
                    <div className="flex justify-between items-start mb-10">
                        {steps.map((s, i) => (
                            <React.Fragment key={s.id}>
                                <div className="flex flex-col items-center gap-2 text-center w-16">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${currentStep >= s.id ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-200 text-slate-400'}`}>
                                        {currentStep > s.id ? <Check size={18} /> : <s.icon size={18} />}
                                    </div>
                                    <span className={`text-xs font-bold uppercase transition-colors ${currentStep >= s.id ? 'text-blue-600' : 'text-slate-400'}`}>{s.title}</span>
                                </div>
                                {i < steps.length - 1 && <div className="flex-1 h-0.5 mt-5" style={{ background: `linear-gradient(to right, ${currentStep > s.id ? '#2563eb' : '#e2e8f0'} 50%, #e2e8f0 50%)` }} />}
                            </React.Fragment>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                            {currentStep === 1 && <Step1 formData={formData} setFormData={setFormData} />}
                            {currentStep === 2 && <Step2 formData={formData} setFormData={setFormData} />}
                            {currentStep === 3 && <Step3 formData={formData} setFormData={setFormData} />}
                            {currentStep === 4 && <Step4 formData={formData} setFormData={setFormData} />}
                            {currentStep === 5 && <Step5 formData={formData} setFormData={setFormData} />}
                            {currentStep === 6 && <Step6 formData={formData} setFormData={setFormData} />}
                        </motion.div>
                    </AnimatePresence>

                    <div className="flex justify-between items-center mt-12 pt-6 border-t border-slate-100">
                        <button onClick={handleBack} disabled={currentStep === 1} className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded-xl disabled:opacity-50">Back</button>
                        {currentStep < 6 ? (
                            <button onClick={handleNext} className="px-8 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 flex items-center gap-2">Next Step <ArrowRight size={16} /></button>
                        ) : (
                            <button onClick={handleRequestDriver} className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-600/20 flex items-center gap-2">Request Driver</button>
                        )}
                    </div>
                </div>
            </div>

            {/* Right: Live Quote */}
            <div className="sticky top-28">
                <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2"><Info className="text-blue-500" /> Live Quote</h3>
                    <div className="space-y-4 mb-6 text-sm">
                        <div className="flex justify-between border-b border-white/10 pb-2"><span>Base Rate</span><span className="font-mono">$800.00</span></div>
                        <div className="flex justify-between border-b border-white/10 pb-2"><span>Distance</span><span className="font-mono">{formData.distance || 0} {formData.distanceUnit}</span></div>
                        {formData.asap && <div className="flex justify-between text-yellow-400"><span>ASAP Rush Fee</span><span className="font-mono">+$150.00</span></div>}
                        {formData.customsClearance && <div className="flex justify-between text-yellow-400"><span>Customs Help</span><span className="font-mono">+$150.00</span></div>}
                    </div>
                    <div className="pt-4 border-t border-white/10">
                        <p className="text-xs text-slate-400 uppercase font-bold mb-1">Estimated Total</p>
                        <p className="text-4xl font-black text-white">${estimatedPrice.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
      
      <TruckSelectorModal 
        isOpen={isTruckModalOpen} 
        onClose={() => setIsTruckModalOpen(false)}
        selectedTruck={tempSelectedTruck}
        onSelectTruck={setTempSelectedTruck}
        onConfirm={handleConfirmTruck}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={closePaymentModal}
        onConfirm={handleConfirmPayment}
        total={estimatedPrice}
        user={user}
        paymentAmount={paymentAmount}
        setPaymentAmount={setPaymentAmount}
        errorMsg={errorMsg}
        status={paymentStatus}
        navigate={navigate}
      />
    </div>
  );
};

// --- FORM STEP COMPONENTS ---

const Step1 = ({ formData, setFormData }: any) => (
    <div>
        <h2 className="text-2xl font-bold mb-6">1. Select Movement Type</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RadioCard icon={Container} label="Import Drayage" value="import" name="movementType" formData={formData} setFormData={setFormData} />
            <RadioCard icon={Ship} label="Export Drayage" value="export" name="movementType" formData={formData} setFormData={setFormData} />
        </div>
    </div>
);

const Step2 = ({ formData, setFormData }: any) => (
    <div>
        <h2 className="text-2xl font-bold mb-6">2. Port Terminal</h2>
        <FormInput icon={Anchor} label="Select Port Terminal" name="portTerminal" value={formData.portTerminal} onChange={(e) => setFormData({...formData, portTerminal: e.target.value})} component="select">
            <option value="PNYNJ">Port of NY/NJ</option>
            <option value="PNCT">Port Newark Container Terminal</option>
            <option value="MAHER">Maher Terminals</option>
            <option value="APM">APM Terminals</option>
            <option value="POLB">Port of Long Beach</option>
            <option value="POLA">Port of LA</option>
            <option value="SAV">Port of Savannah</option>
            <option value="HOU">Port of Houston</option>
        </FormInput>
    </div>
);

const Step3 = ({ formData, setFormData }: any) => (
    <div>
        <h2 className="text-2xl font-bold mb-6">3. Container Details</h2>
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormInput icon={FileText} label="Container Number" name="containerNumber" value={formData.containerNumber} onChange={e => setFormData({...formData, containerNumber: e.target.value})} placeholder="e.g., MSKU-123456-7" />
                <FormInput icon={Shield} label="Seal Number (optional)" name="sealNumber" value={formData.sealNumber} onChange={e => setFormData({...formData, sealNumber: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <FormInput label="Size" name="containerSize" value={formData.containerSize} onChange={e => setFormData({...formData, containerSize: e.target.value})} component="select">
                    <option>20ft</option><option>40ft</option><option>40ft HC</option><option>45ft</option>
                </FormInput>
                <FormInput label="Type" name="containerType" value={formData.containerType} onChange={e => setFormData({...formData, containerType: e.target.value})} component="select">
                    <option>Dry</option><option>Reefer</option><option>Open Top</option><option>Flat Rack</option>
                </FormInput>
                <FormInput icon={Weight} label="Gross Weight" name="grossWeight" value={formData.grossWeight} onChange={e => setFormData({...formData, grossWeight: e.target.value})} placeholder="e.g., 40000" />
                 <FormInput label="Unit" name="weightUnit" value={formData.weightUnit} onChange={e => setFormData({...formData, weightUnit: e.target.value})} component="select">
                    <option>lbs</option><option>kg</option>
                </FormInput>
            </div>
            <div className="pt-6 mt-6 border-t border-slate-100 space-y-4">
                 <h3 className="font-bold text-slate-600">Additional Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormInput label="Live Load or Drop & Hook?" name="loadType" value={formData.loadType} onChange={e => setFormData({...formData, loadType: e.target.value})} component="select"><option>Live Load</option><option>Drop & Hook</option></FormInput>
                    <FormInput label="TWIC-Certified Driver Only?" name="twicRequired" value={formData.twicRequired} onChange={e => setFormData({...formData, twicRequired: e.target.value})} component="select"><option>Yes</option><option>No</option></FormInput>
                    <FormInput label="Overweight / Over-dimension?" name="overweight" value={formData.overweight} onChange={e => setFormData({...formData, overweight: e.target.value})} component="select"><option>No</option><option>Yes (permit required)</option></FormInput>
                    <FormInput icon={Thermometer} label="Reefer Temp Required" name="reeferTemp" value={formData.reeferTemp} onChange={e => setFormData({...formData, reeferTemp: e.target.value})} placeholder="e.g., +5°C" />
                    <FormInput label="Genset needed for Reefer?" name="gensetNeeded" value={formData.gensetNeeded} onChange={e => setFormData({...formData, gensetNeeded: e.target.value})} component="select"><option>No</option><option>Yes</option></FormInput>
                    <FormInput icon={Clock} label="Free Time (hours)" name="freeTime" value={formData.freeTime} onChange={e => setFormData({...formData, freeTime: e.target.value})} placeholder="e.g., 2" />
                    <FormInput label="Detention after how many hours?" name="detentionHours" value={formData.detentionHours} onChange={e => setFormData({...formData, detentionHours: e.target.value})} placeholder="e.g., 2" />
                    <FormInput label="Special Instructions" name="specialInstructions" value={formData.specialInstructions} onChange={e => setFormData({...formData, specialInstructions: e.target.value})} placeholder="e.g., Gate code #1234" />
                </div>
            </div>
        </div>
    </div>
);

const Step4 = ({ formData, setFormData }: any) => (
    <div>
        <h2 className="text-2xl font-bold mb-6">4. Pickup / Delivery</h2>
        <div className="space-y-4">
            <FormInput icon={MapPin} label="Pickup Address" name="pickupAddress" value={formData.pickupAddress} onChange={e => setFormData({...formData, pickupAddress: e.target.value})} placeholder="Auto-fills from port if empty" />
            <FormInput icon={MapPin} label="Delivery Address" name="deliveryAddress" value={formData.deliveryAddress} onChange={e => setFormData({...formData, deliveryAddress: e.target.value})} placeholder="Final destination" />
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Distance</label>
                <div className="flex gap-2">
                    <input type="number" value={formData.distance} onChange={e => setFormData({...formData, distance: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold" placeholder="e.g., 100" />
                    <div className="flex bg-slate-100 rounded-xl p-1 border border-slate-200">
                        <button type="button" onClick={() => setFormData({...formData, distanceUnit: 'mi'})} className={`px-3 py-1 text-sm font-bold rounded-lg transition-all ${formData.distanceUnit === 'mi' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}>Mi</button>
                        <button type="button" onClick={() => setFormData({...formData, distanceUnit: 'km'})} className={`px-3 py-1 text-sm font-bold rounded-lg transition-all ${formData.distanceUnit === 'km' ? 'bg-white shadow text-slate-800' : 'text-slate-500'}`}>KM</button>
                    </div>
                </div>
                <p className="text-xs text-slate-400 mt-2">In a real app, this would be auto-calculated using Google Maps.</p>
            </div>
        </div>
    </div>
);

const Step5 = ({ formData, setFormData }: any) => (
    <div>
        <h2 className="text-2xl font-bold mb-6">5. Preferred Date & Time</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <DatePicker label="Preferred Date" value={formData.date} onChange={(date) => setFormData({...formData, date})} minDate={new Date().toISOString().split('T')[0]} />
             <FormInput label="Time Slot" name="timeSlot" value={formData.timeSlot} onChange={e => setFormData({...formData, timeSlot: e.target.value})} component="select">
                 <option>Morning (6AM–12PM)</option>
                 <option>Afternoon (12PM-5PM)</option>
                 <option>Evening (5PM-9PM)</option>
                 <option>Any Time</option>
             </FormInput>
        </div>
         <Checkbox label="ASAP / Same Day (+$150 Rush Fee)" name="asap" checked={formData.asap} onChange={e => setFormData({...formData, asap: e.target.checked})} />
    </div>
);

const Step6 = ({ formData, setFormData }: any) => (
    <div>
        <h2 className="text-2xl font-bold mb-6">6. Additional Services</h2>
        <div className="space-y-3">
            <Checkbox label="Customs Clearance Help (+$150)" name="customsClearance" checked={formData.customsClearance} onChange={e => setFormData({...formData, customsClearance: e.target.checked})} />
            <Checkbox label="Chassis Rental Included" name="chassisRental" checked={formData.chassisRental} onChange={e => setFormData({...formData, chassisRental: e.target.checked})} />
            <Checkbox label="Overnight Parking Allowed" name="overnightParking" checked={formData.overnightParking} onChange={e => setFormData({...formData, overnightParking: e.target.checked})} />
            <Checkbox label="Liftgate / Ramp Needed" name="liftgate" checked={formData.liftgate} onChange={e => setFormData({...formData, liftgate: e.target.checked})} />
            <Checkbox label="Hazmat / Overweight Permit" name="hazmat" checked={formData.hazmat} onChange={e => setFormData({...formData, hazmat: e.target.checked})} />
        </div>
    </div>
);


// --- UI HELPER COMPONENTS ---

const RadioCard = ({ icon: Icon, label, value, name, formData, setFormData }: any) => (
    <button type="button" onClick={() => setFormData({ ...formData, [name]: value })} className={`relative group p-6 rounded-2xl border-2 transition-all duration-300 text-left hover:shadow-lg ${formData[name] === value ? 'border-blue-600 bg-blue-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${formData[name] === value ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'}`}><Icon size={24} /></div>
        <h3 className={`text-xl font-bold mb-1 ${formData[name] === value ? 'text-blue-900' : 'text-slate-900'}`}>{label}</h3>
        {formData[name] === value && <div className="absolute top-6 right-6 text-blue-600"><CheckCircle2 size={24} /></div>}
    </button>
);

const FormInput = ({ icon: Icon, label, name, component = 'input', children, ...props }: any) => (
    <div>
        {label && <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{label}</label>}
        <div className="relative">
            {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />}
            {component === 'input' && <input name={name} {...props} className={`w-full ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10`} />}
            {component === 'select' && <select name={name} {...props} className={`w-full ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 appearance-none`}>{children}</select>}
        </div>
    </div>
);

const Checkbox = ({ label, name, ...props }: any) => (
    <label className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer has-[:checked]:bg-blue-50 has-[:checked]:border-blue-200">
        <input type="checkbox" name={name} {...props} className="w-5 h-5 accent-blue-600" />
        <span className="font-bold text-slate-700">{label}</span>
    </label>
);

// --- TRUCK SELECTOR MODAL ---

const TruckSelectorModal = ({ isOpen, onClose, selectedTruck, onSelectTruck, onConfirm }: any) => (
    <AnimatePresence>
        {isOpen && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" />
                <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">
                    <div className="p-8 border-b border-slate-100 text-center">
                        <h2 className="text-2xl font-bold">Choose Your Truck</h2>
                        <p className="text-sm text-slate-500">Select one of our available premium Volvo trucks for your haul.</p>
                    </div>
                    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-h-[60vh] overflow-y-auto">
                        {fleetData.map(truck => (
                            <div key={truck.id} onClick={() => onSelectTruck(truck)} className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${selectedTruck?.id === truck.id ? 'border-green-500 bg-green-50' : 'border-slate-100 hover:border-blue-200'}`}>
                                <img src={truck.imageUrl} alt={truck.name} className="w-full h-40 object-cover rounded-lg mb-4" />
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-slate-800">{truck.name}</h3>
                                        <p className="text-xs text-green-600 font-bold">Available Now</p>
                                    </div>
                                    {selectedTruck?.id === truck.id && <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white"><Check size={16} /></div>}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                        <button onClick={onConfirm} disabled={!selectedTruck} className="bg-red-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-red-700 disabled:bg-slate-300">
                            Confirm & Proceed to Booking
                        </button>
                    </div>
                </motion.div>
            </div>
        )}
    </AnimatePresence>
);

const PaymentModal = ({ isOpen, onClose, onConfirm, total, user, paymentAmount, setPaymentAmount, errorMsg, status, navigate }: any) => {
    const amountToPay = total * (parseInt(paymentAmount) / 100);
  
    return (
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-10 text-center">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 mb-2">Payment Successful!</h2>
                    <p className="text-slate-500 mb-8">Your Port Drayage service is confirmed.</p>
                    <div className="space-y-3">
                      <button onClick={() => { onClose(); navigate('/dashboard'); }} className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800">Go to Dashboard</button>
                      <button onClick={() => { onClose(); navigate('/'); }} className="w-full bg-slate-100 text-slate-700 font-bold py-3 rounded-lg hover:bg-slate-200">Back to Home</button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div key="payment" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="p-8 border-b border-slate-100">
                      <h2 className="text-2xl font-bold">Confirm Payment</h2>
                      <p className="text-sm text-slate-500">Pay from your secure DBD Wallet.</p>
                    </div>
                    <div className="p-8 space-y-6">
                      <div className="bg-slate-900 text-white p-6 rounded-2xl">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="text-slate-400 text-xs font-bold uppercase">Wallet Balance</p>
                            <p className="text-2xl font-black">${user?.walletBalance.toFixed(2)}</p>
                          </div>
                          <Wallet className="text-blue-500" size={32} />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer has-[:checked]:border-blue-500">
                          <input type="radio" name="pay-amount" checked={paymentAmount === '100'} onChange={() => setPaymentAmount('100')} className="accent-blue-600 w-5 h-5" />
                          <div className="flex-1 flex justify-between font-bold"><span>Pay Full Amount (100%)</span><span>${total.toFixed(2)}</span></div>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl cursor-pointer has-[:checked]:border-blue-500">
                          <input type="radio" name="pay-amount" checked={paymentAmount === '50'} onChange={() => setPaymentAmount('50')} className="accent-blue-600 w-5 h-5" />
                          <div className="flex-1 flex justify-between font-bold"><span>Pay Deposit (50%)</span><span>${(total / 2).toFixed(2)}</span></div>
                        </label>
                      </div>
                      {errorMsg && <p className="text-red-600 text-sm font-bold text-center">{errorMsg}</p>}
                    </div>
                    <div className="p-6 bg-slate-50 border-t border-slate-100">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-bold text-slate-600">Amount Due Now</span>
                        <span className="text-2xl font-black text-slate-900">${amountToPay.toFixed(2)}</span>
                      </div>
                      <button onClick={onConfirm} disabled={status === 'processing'} className="w-full bg-green-600 text-white font-bold py-4 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 disabled:bg-slate-400">
                        {status === 'processing' ? <Loader2 className="animate-spin" /> : 'Confirm & Pay'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    );
};

export default PortServices;