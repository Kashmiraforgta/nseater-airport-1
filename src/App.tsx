/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Download, 
  PlaneTakeoff, 
  PlaneLanding, 
  Calendar, 
  Clock, 
  Plus, 
  ArrowRight, 
  Car, 
  ShieldCheck, 
  Timer, 
  Armchair, 
  CheckCircle, 
  Star, 
  ChevronDown, 
  ChevronUp,
  Instagram,
  Youtube,
  Twitter,
  MapPin,
  ClipboardList,
  IndianRupee,
  Smartphone,
  Navigation,
  Trophy,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => (
  <nav className="flex items-center justify-between px-6 py-3 max-w-7xl mx-auto w-full">
    <div className="flex items-center gap-2">
      <img src="https://www.nseater.com/assets/nseater_logo.svg" alt="n seater logo" className="h-9" referrerPolicy="no-referrer" />
    </div>
    <div className="hidden md:flex items-center gap-8 mr-auto ml-12">
      <a href="#" className="text-xs font-bold text-gray-600 hover:text-brand transition-colors uppercase tracking-wider">Outstation</a>
      <a href="#" className="text-xs font-bold text-gray-600 hover:text-brand transition-colors uppercase tracking-wider">Airport</a>
      <a href="#" className="text-xs font-bold text-gray-600 hover:text-brand transition-colors uppercase tracking-wider">Local</a>
    </div>
    <div className="flex items-center gap-3">
      <button className="bg-brand text-white px-5 py-2 rounded-full text-xs font-black hover:bg-brand-hover transition-all flex items-center gap-2 shadow-md shadow-brand-light">
        <Download size={14} />
        App
      </button>
      <button className="border-2 border-gray-100 text-gray-900 px-6 py-2 rounded-full text-xs font-black hover:bg-gray-50 transition-all">
        Login
      </button>
    </div>
  </nav>
);

const VehicleCard = ({ title, capacity, bags, model, image, description }: any) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className="bg-white rounded-[20px] overflow-hidden shadow-lg shadow-gray-200/40 border border-gray-100 flex flex-col group"
  >
    <div className="h-40 overflow-hidden relative">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
    </div>
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-base font-black text-gray-900 mb-2">{title}</h3>
      <ul className="space-y-2 mb-4 flex-grow">
        <li className="flex items-center gap-2 text-[11px] font-bold text-gray-600">
          <div className="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center">
            <CheckCircle size={10} className="text-green-500" />
          </div>
          {capacity} Guests + {bags} Bags
        </li>
        <li className="flex items-center gap-2 text-[11px] font-bold text-gray-600">
          <div className="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center">
            <CheckCircle size={10} className="text-green-500" />
          </div>
          Air Conditioned (AC)
        </li>
        <li className="flex items-center gap-2 text-[11px] font-bold text-gray-600">
          <div className="w-4 h-4 rounded-full bg-green-50 flex items-center justify-center">
            <CheckCircle size={10} className="text-green-500" />
          </div>
          {model}
        </li>
      </ul>
      <button className="w-full bg-brand text-white py-3 rounded-lg font-black hover:bg-brand-hover transition-all mb-2 shadow-md shadow-brand-light transform active:scale-95 text-xs">
        Book Now
      </button>
      <p className="text-center text-[9px] text-gray-400 font-bold uppercase tracking-wider">{description}</p>
    </div>
  </motion.div>
);

const FAQItem = ({ question, answer, icon: Icon, sticker }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-2xl mb-4 overflow-hidden bg-white shadow-sm">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-lg p-1">
            {sticker ? (
              <img src={sticker} alt="" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            ) : (
              Icon && <Icon size={20} className="text-brand" />
            )}
          </div>
          <span className="font-bold text-gray-800">{question}</span>
        </div>
        {isOpen ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 pb-6 text-sm text-gray-600 leading-relaxed font-medium"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('Airport Transfer');
  const [tripType, setTripType] = useState('drop'); // 'pickup' or 'drop'
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('T1, Bangalore Airport (KIA)');
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleTripTypeChange = (type: string) => {
    setTripType(type);
    if (type === 'pickup') {
      setPickupLocation('T1, Bangalore Airport (KIA)');
      setDropLocation('');
    } else {
      setPickupLocation('');
      setDropLocation('T1, Bangalore Airport (KIA)');
    }
  };

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=1200",
      title: "Bangalore Airport (KIA) Transfers",
      description: "Experience the most reliable airport pickup and drop service in Bangalore. Professional drivers, flight tracking, and 100% on-time guarantee for a stress-free journey. ✈️"
    },
    {
      image: "https://images.unsplash.com/photo-1629905679177-4c4e2623654f?auto=format&fit=crop&q=80&w=1200",
      title: "Explore Bangalore with Hourly Rentals",
      description: "Visit iconic spots like Cubbon Park, Lalbagh, and Bangalore Palace at your own pace. Book our flexible hourly rentals for city tours and business meetings."
    },
    {
      image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=1200",
      title: "Premium Outstation Travel",
      description: "Planning a weekend getaway from Bangalore? Choose our premium sedans and SUVs for comfortable long-distance travel to Mysore, Coorg, or Nandi Hills."
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans text-[#1A1A1A]">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-4 grid lg:grid-cols-2 gap-10 items-start">
        <div 
          className="bg-white rounded-[24px] shadow-xl border border-gray-100 overflow-hidden"
        >
          {/* Tabs */}
          <div className="flex bg-brand-light p-1">
            {['Outstation', 'Airport Transfer', 'Hourly Rental'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-sm font-bold transition-all rounded-t-2xl relative ${
                  activeTab === tab 
                    ? 'text-brand bg-white' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTabBorder"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-brand"
                  />
                )}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* Pickup/Drop Toggle */}
            <div className="flex bg-white border border-gray-200 p-1 rounded-full mb-6">
              <button 
                onClick={() => handleTripTypeChange('pickup')}
                className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-full text-sm font-bold transition-all ${
                  tripType === 'pickup' 
                    ? 'bg-brand text-white shadow-lg shadow-brand-muted' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <PlaneTakeoff size={20} />
                Airport Pickup
              </button>
              <button 
                onClick={() => handleTripTypeChange('drop')}
                className={`flex-1 flex items-center justify-center gap-3 py-3.5 rounded-full text-sm font-bold transition-all ${
                  tripType === 'drop' 
                    ? 'bg-brand text-white shadow-lg shadow-brand-muted' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <PlaneLanding size={20} />
                Airport Drop
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-gray-800">Pickup At*</label>
                <div className="grid grid-cols-2 gap-0 border border-gray-200 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-3 p-3.5 bg-white hover:bg-gray-50 transition-colors border-r border-gray-200 cursor-pointer">
                    <Calendar size={18} className="text-brand" />
                    <span className="text-sm font-bold text-gray-700">15 March</span>
                    <ChevronDown size={14} className="ml-auto text-gray-400" />
                  </div>
                  <div className="flex items-center gap-3 p-3.5 bg-white hover:bg-gray-50 transition-colors cursor-pointer">
                    <Clock size={18} className="text-brand" />
                    <span className="text-sm font-bold text-gray-700">01:00 PM</span>
                    <ChevronDown size={14} className="ml-auto text-gray-400" />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center mb-0.5">
                  <label className="text-sm font-bold text-gray-800">Travel Plan *</label>
                  <button className="text-brand text-xs font-bold flex items-center gap-1 hover:underline">
                    + Add Stop
                  </button>
                </div>
                <div className="relative space-y-2.5 pl-10">
                  {/* Route Line */}
                  <div className="absolute left-4 top-4 bottom-4 w-[2px] flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                    <div className="flex-1 w-0 border-l-2 border-dashed border-gray-300 my-1" />
                    <PlaneLanding size={14} className="text-gray-400 transform rotate-45" />
                  </div>

                  <div className={`flex flex-col p-3.5 bg-white border rounded-xl shadow-sm transition-all ${tripType === 'pickup' ? 'border-gray-200' : 'border-brand'}`}>
                    <span className="text-[9px] font-bold text-gray-400 uppercase mb-0.5">Pickup</span>
                    {tripType === 'pickup' ? (
                      <span className="text-sm font-bold text-gray-700">{pickupLocation}</span>
                    ) : (
                      <input 
                        type="text" 
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        placeholder="Enter City, Address or Hotel" 
                        className="text-sm font-bold w-full outline-none placeholder:text-gray-300 text-gray-700"
                      />
                    )}
                  </div>
                  <div className={`flex flex-col p-3.5 bg-white border rounded-xl shadow-sm transition-all ${tripType === 'drop' ? 'border-gray-200' : 'border-brand'}`}>
                    <span className="text-[9px] font-bold text-gray-400 uppercase mb-0.5">Drop</span>
                    {tripType === 'drop' ? (
                      <span className="text-sm font-bold text-gray-700">{dropLocation}</span>
                    ) : (
                      <input 
                        type="text" 
                        value={dropLocation}
                        onChange={(e) => setDropLocation(e.target.value)}
                        placeholder="Enter City, Address or Hotel" 
                        className="text-sm font-bold w-full outline-none placeholder:text-gray-300 text-gray-700"
                      />
                    )}
                  </div>
                </div>
              </div>

              <button className="w-full bg-brand text-white py-4 rounded-xl font-black flex items-center justify-center gap-3 hover:bg-brand-hover transition-all shadow-xl shadow-brand-muted transform active:scale-[0.98]">
                Check Prices
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center min-h-[600px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col relative"
            >
              <div className="rounded-[40px] overflow-hidden mb-10 shadow-2xl aspect-[10/6] relative">
                <img 
                  src={slides[currentSlide].image} 
                  alt={slides[currentSlide].title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* External Navigation Arrows */}
              <button 
                onClick={(e) => { e.stopPropagation(); setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length); }}
                className="absolute -left-6 top-[30%] -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand shadow-xl border border-gray-100 hover:bg-gray-50 transition-all z-20"
              >
                <ChevronDown className="rotate-90" size={24} />
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); setCurrentSlide((prev) => (prev + 1) % slides.length); }}
                className="absolute -right-6 top-[30%] -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand shadow-xl border border-gray-100 hover:bg-gray-50 transition-all z-20"
              >
                <ChevronDown className="-rotate-90" size={24} />
              </button>

              <h1 className="text-3xl font-black mb-3 leading-[1.1] text-gray-900">
                {slides[currentSlide].title}
              </h1>
              <p className="text-gray-500 text-base mb-5 leading-relaxed font-medium max-w-xl">
                {slides[currentSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>
          
          <div className="flex items-center gap-6">
            <div className="flex gap-3">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-10 bg-brand' : 'w-2.5 bg-gray-200 hover:bg-gray-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { img: "https://www.nseater.com/assets/choose-vehicle.svg", label: 'New & Clean Vehicles' },
            { img: "https://www.nseater.com/assets/instant-booking-confirmation.svg", label: 'Verified Drivers' },
            { img: "https://www.nseater.com/assets/on-time-pickup.svg", label: 'On Time Picks' },
            { img: "https://www.nseater.com/assets/enjoy-your-travel.svg", label: 'Comfortable Rides' }
          ].map((feature, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.05, y: -3 }}
              className="flex flex-col items-center text-center gap-2 cursor-default"
            >
              <div className="w-14 h-14 flex items-center justify-center">
                <img src={feature.img} alt={feature.label} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <span className="font-bold text-sm text-gray-800">{feature.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Choose Your Ride */}
      <section className="bg-gray-50 py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-50 pointer-events-none">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-brand-muted rounded-full blur-3xl" />
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Choose Your Ride</h2>
            <div className="w-24 h-1.5 bg-brand mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <VehicleCard 
              title="Sedan"
              capacity="3"
              bags="2"
              model="Suzuki Dzire / Hyundai Aura"
              image="https://cdn.nseater.com/vehicle/69b52257df9baa3b15709122/photos/183m8.jpeg"
              description="Ideal for Solo & Couple Travellers"
            />
            <VehicleCard 
              title="SUV"
              capacity="4"
              bags="4"
              model="Ertiga / Rumion / Careens"
              image="https://cdn.nseater.com/vehicle/69a84015ad05971ce5849e8a/photos/ctojh.jpeg"
              description="Ideal for Families & Small Groups"
            />
            <VehicleCard 
              title="Premium SUV"
              capacity="5"
              bags="4"
              model="Innova Crysta"
              image="https://cdn.nseater.com/vehicle/69a67437ad05971ce584769d/photos/pij0z.jpeg"
              description="Ideal for Business Travellers"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl font-black inline-block border-b-4 border-brand pb-2">How Airport Cab Booking Works?</h2>
        </div>
        <div className="grid md:grid-cols-4 gap-10">
          {[
            { img: "https://www.nseater.com/assets/choose-vehicle.svg", title: 'Enter Trip Details', desc: 'Enter your pickup point, destination and travel date to check availability instantly.' },
            { img: "https://www.nseater.com/assets/instant-booking-confirmation.svg", title: 'Confirm Your Booking', desc: 'See the final fare with transparent pricing and confirm your airport transfer in seconds.' },
            { img: "https://www.nseater.com/assets/on-time-pickup.svg", title: 'Get Driver Details', desc: "Before your pickup time, you'll receive the driver's contact details and vehicle information for easy coordination." },
            { img: "https://www.nseater.com/assets/enjoy-your-travel.svg", title: 'Enjoy Your Airport Ride', desc: 'Your driver arrives at the scheduled time and ensures a safe, comfortable ride to or from the airport.' }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -8 }}
              className="relative flex flex-col items-center text-center group cursor-default"
            >
              <div className="w-24 h-24 mb-6 relative z-10 transition-transform group-hover:scale-105">
                <img src={item.img} alt={item.title} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <h3 className="font-black text-lg mb-2">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed px-2 font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mid CTA */}
      <section className="bg-brand py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <h2 className="text-3xl font-bold mb-4">Travel to the Airport in Comfort</h2>
            <p className="text-brand-light text-lg">Modern vehicles, professional drivers, and smooth airport transfers every time.</p>
          </div>
          <button className="bg-white text-brand px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors whitespace-nowrap">
            Book Your Ride
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold inline-block border-b-2 border-brand pb-2">What Guests Say</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: 'Rahul Sharma', text: 'Excellent airport pickup experience! The driver arrived on time and the car was very clean. The whole ride was smooth and comfortable.' },
              { name: 'Priya Nair', text: 'Booking was super easy and the pricing was transparent. My driver tracked my flight and was already waiting when I landed.' },
              { name: 'Amit Verma', text: 'Professional driver, comfortable car, and on-time service. I often travel for work and NSeater has become my go-to option.' },
              { name: 'Sneha Reddy', text: 'Great service! The driver helped with luggage and the ride was very comfortable. Perfect option for airport drop and pickup.' }
            ].map((t, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-default"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                    <User size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{t.name}</h4>
                    <div className="flex text-orange-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed italic">"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          <FAQItem 
            sticker="https://www.nseater.com/assets/choose-vehicle.svg"
            question="How does booking work on N Seater?"
            answer="Booking a ride with N Seater is as simple as it gets! You can select your travel dates, add multiple stops, and instantly view all available vehicles in our fleet. Pick the ride that best suits your needs and budget — no hidden charges, no surprises! Once booked, your ride details will be confirmed, and you're all set to travel."
          />
          <FAQItem 
            sticker="https://www.nseater.com/assets/instant-booking-confirmation.svg"
            question="How is pricing set?"
            answer="Our pricing is transparent and calculated based on distance, vehicle type, and current demand. You see the final price upfront before confirming your booking."
          />
          <FAQItem 
            sticker="https://www.nseater.com/assets/on-time-pickup.svg"
            question="Why should I choose N Seater over other rental services?"
            answer="N Seater offers verified drivers, clean vehicles, and a 100% on-time guarantee. We specialize in airport transfers with flight tracking to ensure we are there when you land."
          />
        </div>
        <div className="relative">
          <img src="/input_file_0.png" alt="FAQ Illustration" className="w-full h-auto" referrerPolicy="no-referrer" />
        </div>
      </section>

      {/* App Promo */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-brand-light rounded-[24px] p-8 flex flex-col lg:flex-row items-center gap-10 overflow-hidden relative border border-brand-muted shadow-lg shadow-brand-muted/20">
          <div className="flex-1 z-10">
            <h2 className="text-3xl font-black mb-4 leading-tight text-gray-900">
              The Easiest Way to Book Your Ride. Download Our App.
            </h2>
            <p className="text-gray-600 text-sm mb-6 font-medium leading-relaxed">
              Get instant access to your bookings, track your driver in real-time, and enjoy exclusive app-only discounts on every airport transfer.
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex gap-4">
                <img src="https://www.nseater.com/assets/playStore.png" alt="Google Play" className="h-14 cursor-pointer hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                <img src="https://www.nseater.com/assets/appleStore.png" alt="App Store" className="h-14 cursor-pointer hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10">
              <img src="/input_file_1.png" alt="App Preview" className="w-full h-auto rounded-3xl shadow-2xl" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[100px]" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-muted py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <img src="https://www.nseater.com/assets/nseater_logo.svg" alt="n seater logo" className="h-10 mb-6" referrerPolicy="no-referrer" />
            <p className="text-gray-700 max-w-md mb-8 leading-relaxed font-medium">
              Reliable, affordable, and hassle-free vehicle rentals for every journey. 
              Get the exact vehicle you see and book, with no surprises! Wide range of options, 
              easy booking, and 24/7 support.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-brand hover:text-white transition-all group">
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </div>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-brand hover:text-white transition-all group">
                <Youtube size={20} className="group-hover:scale-110 transition-transform" />
              </div>
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-brand hover:text-white transition-all group">
                <Twitter size={20} className="group-hover:scale-110 transition-transform" />
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gray-900">Our Services</h4>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li className="hover:text-brand cursor-pointer transition-colors">Outstation Cabs</li>
              <li className="hover:text-brand cursor-pointer transition-colors">Airport Transfers</li>
              <li className="hover:text-brand cursor-pointer transition-colors">Hourly Rentals</li>
              <li className="hover:text-brand cursor-pointer transition-colors">Corporate Travel</li>
              <li className="hover:text-brand cursor-pointer transition-colors">One Way Drops</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-gray-900">Partner with Us</h4>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li className="hover:text-brand cursor-pointer transition-colors">Attach Your Vehicle</li>
              <li className="hover:text-brand cursor-pointer transition-colors">Become a Driver</li>
              <li className="hover:text-brand cursor-pointer transition-colors">Franchise Opportunities</li>
              <li className="hover:text-brand cursor-pointer transition-colors">Corporate Tie-ups</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-brand flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 font-medium">
          <p>© 2024 N Seater. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-brand cursor-pointer">Privacy Policy</span>
            <span className="hover:text-brand cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
