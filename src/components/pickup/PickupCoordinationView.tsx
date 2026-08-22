import React, { useState } from 'react';
import { useTravel } from '../../context/TravelContext';
import { useAuth } from '../../context/AuthContext';
import { PickupStatus } from '../../types/travel';
import {
  MapPin,
  Clock,
  User,
  Phone,
  Car,
  Share2,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Send,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const PickupCoordinationView: React.FC = () => {
  const { bookings, updatePickupDetails, showToast, setCurrentView } = useTravel();
  const { user } = useAuth();

  // Pick the latest confirmed booking or first booking
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const [selectedBookingId, setSelectedBookingId] = useState<string>(
    confirmedBookings[0]?.id || bookings[0]?.id || ''
  );

  const activeBooking = bookings.find((b) => b.id === selectedBookingId) || confirmedBookings[0];

  const [pickupLocation, setPickupLocation] = useState(
    activeBooking?.pickupInfo?.location || 'Tripunithura Statue Junction, Kochi'
  );
  const [contactPerson, setContactPerson] = useState(
    activeBooking?.pickupInfo?.contactPerson || 'Haridasan (Father)'
  );
  const [phone, setPhone] = useState(
    activeBooking?.pickupInfo?.phone || '+91 94470 12389'
  );
  const [vehicleNumber, setVehicleNumber] = useState(
    activeBooking?.pickupInfo?.vehicleNumber || 'KL 07 CC 4590 (Swift Dzire)'
  );
  const [pickupStatus, setPickupStatus] = useState<PickupStatus>(
    activeBooking?.pickupInfo?.status || 'confirmed'
  );
  const [notes, setNotes] = useState(
    activeBooking?.pickupInfo?.notes || 'Waiting near Pillar 14 at main station exit.'
  );

  if (!activeBooking) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex flex-col items-center justify-center px-4 bg-[#FAF7F2]">
        <div className="p-8 rounded-3xl bg-white border border-amber-200 shadow-xl text-center max-w-md">
          <span className="text-4xl mb-4 block">📍</span>
          <h3 className="text-xl font-bold text-emerald-950 mb-2">No Active Trips to Coordinate</h3>
          <p className="text-xs text-slate-500 mb-6">
            Book a train or bus journey first to set up doorstep station pickup with your family.
          </p>
          <button
            onClick={() => setCurrentView('search')}
            className="px-6 py-3 rounded-xl bg-emerald-900 text-amber-300 text-xs font-bold"
          >
            Search Travel Options
          </button>
        </div>
      </div>
    );
  }

  const handleSavePickup = (e: React.FormEvent) => {
    e.preventDefault();
    updatePickupDetails(activeBooking.id, {
      location: pickupLocation,
      contactPerson,
      phone,
      vehicleNumber,
      status: pickupStatus,
      notes
    });
  };

  const handleShareWhatsApp = () => {
    const text = `🌸 *Onam Homecoming Pickup Coordination*\n\nTrip: ${activeBooking.travelOption.fromCity} ➔ ${activeBooking.travelOption.toCity}\nArrival Station: ${activeBooking.travelOption.toStation}\nETA: ${activeBooking.travelOption.arrivalTime}\nPickup Location: ${pickupLocation}\nContact: ${contactPerson} (${phone})\nVehicle: ${vehicleNumber}\nStatus: ${pickupStatus.toUpperCase()}\n\nLive tracking synced with Onam Homecoming.`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    showToast('WhatsApp Link Opened', 'Ready to send pickup alert to family members!', 'success');
  };

  const statusProgression: { id: PickupStatus; label: string; desc: string; icon: any }[] = [
    {
      id: 'waiting',
      label: 'Waiting for Confirmation',
      desc: 'Details sent to family/driver',
      icon: Clock
    },
    {
      id: 'confirmed',
      label: 'Pickup Confirmed',
      desc: 'Family agreed on time and location',
      icon: CheckCircle2
    },
    {
      id: 'on_the_way',
      label: 'Driver on the Way',
      desc: 'Vehicle dispatched towards station',
      icon: Car
    },
    {
      id: 'arrived',
      label: 'Arrived at Station',
      desc: 'Vehicle waiting at designated bay',
      icon: Navigation
    }
  ];

  const currentStatusIndex = statusProgression.findIndex((s) => s.id === pickupStatus);

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF7F2]">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white py-8 border-b border-amber-500/20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Doorstep Family Coordination</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">
                Pickup Coordination Hub
              </h1>
              <p className="text-xs text-emerald-200/80 mt-1">
                Zero confusion when arriving in Kerala. Coordinate exact station pickup spots, vehicles, and live ETA with family.
              </p>
            </div>

            {/* Booking Selector */}
            {confirmedBookings.length > 1 && (
              <div className="flex items-center gap-2 bg-emerald-900/60 p-2 rounded-2xl border border-amber-500/30">
                <span className="text-xs text-emerald-200 pl-2">Select Trip:</span>
                <select
                  value={selectedBookingId}
                  onChange={(e) => setSelectedBookingId(e.target.value)}
                  className="bg-emerald-950 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-xl border border-amber-500/40 focus:outline-none cursor-pointer"
                >
                  {confirmedBookings.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.travelOption.fromCity} ➔ {b.travelOption.toCity} ({b.pnr})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form & Status Tracker (Left) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Progress Stepper */}
            <div className="bg-white rounded-3xl p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-bold text-emerald-950">Live Pickup Status</h3>
                  <p className="text-xs text-slate-500">Track and update family pickup progress</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-emerald-950 border border-amber-300">
                  {statusProgression.find((s) => s.id === pickupStatus)?.label}
                </span>
              </div>

              {/* Steps Visualizer */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 relative">
                {statusProgression.map((s, idx) => {
                  const Icon = s.icon;
                  const isDone = idx <= currentStatusIndex;
                  const isCurrent = s.id === pickupStatus;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setPickupStatus(s.id);
                        updatePickupDetails(activeBooking.id, { status: s.id });
                      }}
                      className={`p-3 rounded-2xl border-2 text-left transition-all ${
                        isCurrent
                          ? 'bg-emerald-950 border-amber-400 text-amber-300 shadow-lg scale-102 ring-2 ring-amber-300'
                          : isDone
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className={`w-5 h-5 ${isCurrent ? 'text-amber-400' : isDone ? 'text-emerald-700' : 'text-slate-400'}`} />
                        <span className="text-[10px] font-bold font-mono">0{idx + 1}</span>
                      </div>
                      <span className="block text-xs font-bold leading-snug">{s.label}</span>
                      <span className="block text-[9px] text-slate-500 mt-1 truncate">{s.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pickup Details Form */}
            <form onSubmit={handleSavePickup} className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-4">
              <h3 className="text-base font-bold text-emerald-950 pb-2 border-b border-amber-100 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-emerald-700" />
                <span>Configure Pickup Details</span>
              </h3>

              {/* Arrival Station Info Banner */}
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs">
                <span className="text-slate-500 block">Arrival Station:</span>
                <span className="font-bold text-emerald-950 text-sm">
                  {activeBooking.travelOption.toStation}
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Scheduled Arrival: <strong>{activeBooking.travelOption.arrivalTime}</strong> (Travel Date: {activeBooking.travelDate})
                </span>
              </div>

              {/* Location Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1">
                  Final Drop-off / Home Location in Kerala
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    placeholder="e.g. Kakkanad Infopark Gate / Tripunithura Statue"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              {/* Contact Person & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1">
                    Pickup Person / Relationship
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="e.g. Haridasan (Father)"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 94470 12389"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>
              </div>

              {/* Vehicle Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1">
                  Vehicle Details (Optional)
                </label>
                <div className="relative">
                  <Car className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    placeholder="e.g. KL 07 CC 4590 (White Swift) or Auto Bay 3"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              {/* Meeting Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1">
                  Station Meeting Notes
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Wait near KSRTC entrance clock or Platform 1 auto stand"
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 px-5 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  <span>Save & Sync Details</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="py-3 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>

          {/* Map & Distance Visualizer (Right) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Visual Simulated Map Card */}
            <div className="bg-white rounded-3xl p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-amber-100">
                <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-emerald-700" />
                  <span>Route & Distance Gauge</span>
                </h3>
                <span className="text-xs font-mono font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                  ~6.2 km (18 mins)
                </span>
              </div>

              {/* Map Canvas Graphic */}
              <div className="relative h-64 rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 overflow-hidden shadow-inner p-4 flex flex-col justify-between text-white">
                {/* SVG Route Visualization */}
                <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 300 200">
                  <path
                    d="M 50 150 Q 120 120 180 80 T 260 40"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                  />
                  <circle cx="50" cy="150" r="8" fill="#10B981" />
                  <circle cx="260" cy="40" r="8" fill="#EF4444" />
                </svg>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/60 text-[11px] font-bold text-amber-300 border border-amber-400/30">
                    🚦 Live Traffic: Smooth
                  </span>
                  <span className="text-xs font-mono text-emerald-300">
                    GPS Active
                  </span>
                </div>

                <div className="relative z-10 space-y-2 bg-black/60 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="text-emerald-200">From: {activeBooking.travelOption.toStation}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="text-amber-200 truncate">To: {pickupLocation}</span>
                  </div>
                </div>
              </div>

              {/* Quick Contact Card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Contact Assigned:</span>
                  <span className="font-bold text-emerald-950">{contactPerson}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Phone:</span>
                  <span className="font-bold text-slate-800 font-mono">{phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Vehicle:</span>
                  <span className="font-bold text-slate-800">{vehicleNumber}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
