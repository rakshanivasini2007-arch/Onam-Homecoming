import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { PookalamPetals } from '../common/PookalamPetals';
import { CountdownTimer } from '../common/CountdownTimer';
import { SearchCard } from './SearchCard';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Heart } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setCurrentView } = useTravel();

  return (
    <div className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-[#FAF7F2] text-white">
      {/* Background Kerala Backwaters and Sunset Aesthetic Layer */}
      <div
        className="absolute inset-0 opacity-25 bg-cover bg-center mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1920&q=80')`
        }}
      />

      <PookalamPetals />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 sm:pt-14 pb-8">
        {/* Festive Chip Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide uppercase shadow-lg backdrop-blur-md mb-6 animate-float-slow">
          <span className="text-base">🌸</span>
          <span>Kerala Onam 2026 Special Travel Portal</span>
          <span className="text-base">🌾</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-black tracking-tight text-white leading-tight max-w-4xl mx-auto">
          “This Onam, Every Journey{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-200 underline decoration-amber-400/40 decoration-wavy decoration-2">
            Leads Home.
          </span>”
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-emerald-100/90 max-w-2xl mx-auto font-light leading-relaxed">
          Plan your festive trip, compare premier KSRTC Swift buses and Vande Bharat trains, reserve your preferred seats, and coordinate seamless doorstep pickups with family.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => {
              const el = document.getElementById('quick-search-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-emerald-950 font-bold text-base shadow-xl hover:shadow-amber-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            <span>Plan My Journey</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => setCurrentView('search')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-900/80 hover:bg-emerald-800 text-amber-200 border border-amber-400/40 font-semibold text-base backdrop-blur-md transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span>Explore Travel Options</span>
          </button>
        </div>

        {/* Key Trust Highlights */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-emerald-200/80 font-medium">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            Direct KSRTC Swift & IRCTC Integrated
          </span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-400" />
            Live Seat Layout & Real-time Booking
          </span>
          <span className="flex items-center gap-1.5">
            <Heart className="w-4 h-4 text-red-400" />
            WhatsApp Family Pickup Alerts
          </span>
        </div>
      </div>

      {/* Countdown Timer */}
      <CountdownTimer />

      {/* Quick Search Card Section Anchor */}
      <div id="quick-search-section" className="relative z-20 px-4 sm:px-6 lg:px-8 mt-6">
        <SearchCard />
      </div>
    </div>
  );
};
