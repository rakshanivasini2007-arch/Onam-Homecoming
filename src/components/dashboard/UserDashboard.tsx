import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Users,
  Compass,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Heart,
  Car
} from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { bookings, travelGroups, setCurrentView } = useTravel();
  const { user } = useAuth();

  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const nextTrip = confirmedBookings[0];

  const totalSpent = bookings.reduce((sum, b) => (b.status === 'confirmed' ? sum + b.totalAmount : sum), 0);
  const activePickupCount = confirmedBookings.filter((b) => b.pickupInfo?.status !== 'arrived').length;

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF7F2]">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white py-10 border-b border-amber-500/20 shadow-md relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                alt={user?.name || 'User'}
                className="w-16 h-16 rounded-3xl object-cover ring-4 ring-amber-400 shadow-xl"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold uppercase mb-1 border border-amber-500/30">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Onam 2026 Homegoer</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">
                  Welcome back, {user?.name || 'Traveller'}!
                </h1>
                <p className="text-xs sm:text-sm text-emerald-200/80 mt-0.5">
                  “Your journey home to {user?.hometown || 'Kerala'} is getting closer every day.”
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentView('search')}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-emerald-950 font-bold text-xs shadow-lg hover:shadow-amber-500/25 transition-all flex items-center gap-2"
              >
                <Compass className="w-4 h-4" />
                <span>Search New Route</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {/* Next Upcoming Journey Card */}
        {nextTrip ? (
          <div className="rounded-3xl bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-6 sm:p-8 shadow-2xl border-2 border-amber-400 relative overflow-hidden">
            {/* Top Kasavu Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase">
                  <span>🚀</span>
                  <span>Next Immediate Departure</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-black text-amber-200">
                  {nextTrip.travelOption.fromCity} ➔ {nextTrip.travelOption.toCity}
                </h2>

                <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-100">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    Date: <strong className="text-white">{nextTrip.travelDate}</strong>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Departure: <strong className="text-white">{nextTrip.travelOption.departureTime}</strong>
                  </span>
                  <span>•</span>
                  <span className="font-mono text-amber-300">
                    PNR: {nextTrip.pnr}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-black/30 border border-white/10 text-xs max-w-lg">
                  <span className="text-emerald-300 font-bold block mb-0.5">
                    Operator: {nextTrip.travelOption.provider}
                  </span>
                  <span className="text-slate-300 text-[11px]">
                    Boarding: {nextTrip.travelOption.fromStation} | Reserved Seats:{' '}
                    {nextTrip.selectedSeats.map((s) => s.number).join(', ')}
                  </span>
                </div>
              </div>

              {/* Action shortcuts */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <button
                  onClick={() => setCurrentView('my-trips')}
                  className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>View Boarding Pass</span>
                </button>

                <button
                  onClick={() => setCurrentView('pickup-coordination')}
                  className="px-6 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-amber-200 border border-amber-400/30 font-semibold text-xs transition-all flex items-center justify-center gap-2"
                >
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Coordinate Pickup</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-white border border-amber-200 text-center shadow-md">
            <span className="text-4xl block mb-2">🌴</span>
            <h3 className="text-lg font-bold text-emerald-950">No Upcoming Trips Planned Yet</h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Don't wait for last minute rush. Search guaranteed seats to celebrate Onam with family!
            </p>
            <button
              onClick={() => setCurrentView('search')}
              className="px-6 py-2.5 rounded-xl bg-emerald-900 text-amber-300 text-xs font-bold"
            >
              Find My Journey
            </button>
          </div>
        )}

        {/* 4 Stat Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl bg-white shadow-xl shadow-amber-900/5 border border-amber-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Active Bookings
              </span>
              <span className="text-3xl font-black text-emerald-950 font-mono">
                {confirmedBookings.length}
              </span>
              <span className="text-[10px] text-emerald-700 font-bold block mt-1">
                Guaranteed Seats
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <Ticket className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white shadow-xl shadow-amber-900/5 border border-amber-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Pickup Requests
              </span>
              <span className="text-3xl font-black text-amber-600 font-mono">
                {activePickupCount}
              </span>
              <span className="text-[10px] text-amber-700 font-bold block mt-1">
                Station Sync Active
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center">
              <Car className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white shadow-xl shadow-amber-900/5 border border-amber-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Travel Groups
              </span>
              <span className="text-3xl font-black text-purple-900 font-mono">
                {travelGroups.filter((g) => g.isJoined).length || 3}
              </span>
              <span className="text-[10px] text-purple-700 font-bold block mt-1">
                Fellow Malayalees
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-900 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white shadow-xl shadow-amber-900/5 border border-amber-200/80 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Travel Budget
              </span>
              <span className="text-3xl font-black text-emerald-950 font-mono">
                ₹{totalSpent}
              </span>
              <span className="text-[10px] text-emerald-700 font-bold block mt-1">
                Festive Savings: ₹350
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <CreditCard className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Quick Route Shortcuts & Festive Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl bg-white shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-4">
            <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Onam Travel Packing Checklist</span>
            </h3>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>Kasavu Mundu / Saree for Thiruvonam day</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>Digital E-Ticket PDF & Govt ID Proof (Aadhaar / DL)</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>Power Bank & charging cable for overnight bus travel</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>WhatsApp Pickup alert sent to family members</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                <span>Onasadya Countdown in {user?.hometown || 'Kochi'}</span>
              </h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Avial, Thoran, Olan, Kalan, Parippu, Sambar, Rasam, and steaming Ada Pradhaman are waiting for you at home.
              </p>
            </div>

            <button
              onClick={() => setCurrentView('travel-together')}
              className="w-full py-3 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 font-bold text-xs shadow transition-all flex items-center justify-center gap-2"
            >
              <Users className="w-4 h-4" />
              <span>Explore "Travel Together" Community</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
