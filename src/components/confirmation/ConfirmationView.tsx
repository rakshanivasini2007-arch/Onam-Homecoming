import React, { useEffect } from 'react';
import { useTravel } from '../../context/TravelContext';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Ticket,
  Download,
  Share2,
  MapPin,
  Calendar,
  Clock,
  Bus,
  Train,
  ArrowRight,
  Sparkles,
  QrCode,
  ShieldCheck,
  User
} from 'lucide-react';

export const ConfirmationView: React.FC = () => {
  const { activeBooking, setCurrentView, showToast } = useTravel();

  useEffect(() => {
    // Trigger celebratory flower petal and gold confetti burst
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#F59E0B', '#0B4626', '#EA580C', '#EAB308', '#FFFFFF']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#F59E0B', '#0B4626', '#EA580C', '#EAB308', '#FFFFFF']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  if (!activeBooking) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex flex-col items-center justify-center px-4 bg-[#FAF7F2]">
        <div className="p-8 rounded-3xl bg-white border border-amber-200 shadow-xl text-center max-w-md">
          <span className="text-4xl mb-4 block">🌸</span>
          <h3 className="text-xl font-bold text-emerald-950 mb-2">No Active Booking Found</h3>
          <p className="text-xs text-slate-500 mb-6">
            View your upcoming reservations in the My Trips section.
          </p>
          <button
            onClick={() => setCurrentView('my-trips')}
            className="px-6 py-3 rounded-xl bg-emerald-900 text-amber-300 text-xs font-bold"
          >
            Go to My Trips
          </button>
        </div>
      </div>
    );
  }

  const { travelOption, selectedSeats, passengerDetails, pnr, id, totalAmount, travelDate } = activeBooking;
  const isBus = travelOption.mode === 'bus';

  const handleDownloadTicket = () => {
    showToast(
      'Ticket Downloaded! 📄',
      `E-Ticket for PNR ${pnr} has been generated and saved. Keep it ready during travel!`,
      'success'
    );
  };

  const handleShareJourney = () => {
    const text = `🌸 I'm travelling home for Onam! Route: ${travelOption.fromCity} to ${travelOption.toCity} on ${travelDate}. PNR: ${pnr}. Track my arrival on Onam Homecoming.`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showToast('Copied to Clipboard!', 'Shareable Onam travel message copied for WhatsApp & family!', 'success');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-gradient-to-b from-emerald-950/20 via-[#FAF7F2] to-[#FAF7F2]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Celebration Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-400 text-emerald-950 text-3xl shadow-xl mb-4 animate-bounce">
            🎉
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-black text-emerald-950">
            “Your Journey Home is Confirmed!”
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-lg mx-auto">
            Get ready for Pookalams, family smiles, and delicious Onasadya. We have reserved your seats.
          </p>
        </div>

        {/* High-Fidelity Boarding Pass / Ticket Card */}
        <div className="rounded-3xl bg-white shadow-2xl border-2 border-amber-300 overflow-hidden relative">
          {/* Ticket Header Ribbon */}
          <div className="bg-emerald-950 text-white p-6 sm:p-7 flex flex-wrap items-center justify-between gap-4 border-b-4 border-amber-400">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center shadow-md">
                {isBus ? <Bus className="w-6 h-6" /> : <Train className="w-6 h-6" />}
              </div>
              <div>
                <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase block">
                  Official Onam E-Boarding Pass
                </span>
                <h3 className="text-xl font-bold text-white">{travelOption.provider}</h3>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-emerald-300 uppercase tracking-wider block">
                Booking PNR
              </span>
              <span className="text-2xl font-black font-mono text-amber-300 tracking-wider">
                {pnr}
              </span>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Route & Times */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80">
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase block">Origin</span>
                <span className="text-xl font-black text-emerald-950 block">{travelOption.fromCity}</span>
                <span className="text-xs text-slate-600 block mt-0.5">{travelOption.fromStation}</span>
                <span className="text-sm font-mono font-bold text-amber-800 mt-1 block">
                  {travelOption.departureTime}
                </span>
              </div>

              <div className="flex flex-col items-center justify-center text-center">
                <span className="text-xs font-semibold text-emerald-800 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {travelOption.duration}
                </span>
                <div className="w-full flex items-center my-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-700" />
                  <div className="h-0.5 flex-1 bg-amber-400" />
                  <ArrowRight className="w-4 h-4 text-amber-600" />
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase">
                  {travelDate}
                </span>
              </div>

              <div className="sm:text-right">
                <span className="text-[11px] font-bold text-slate-400 uppercase block">Destination</span>
                <span className="text-xl font-black text-emerald-950 block">{travelOption.toCity}</span>
                <span className="text-xs text-slate-600 block mt-0.5">{travelOption.toStation}</span>
                <span className="text-sm font-mono font-bold text-emerald-800 mt-1 block">
                  {travelOption.arrivalTime} (Next Day)
                </span>
              </div>
            </div>

            {/* Passenger & Seats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block mb-1">Seats Reserved</span>
                <span className="text-sm font-bold text-emerald-950 font-mono">
                  {selectedSeats.map((s) => `Seat ${s.number}`).join(', ')}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block mb-1">Primary Passenger</span>
                <span className="text-sm font-bold text-emerald-950 truncate block">
                  {passengerDetails[0]?.name}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block mb-1">Status</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md inline-block">
                  Confirmed & Active
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block mb-1">Total Paid</span>
                <span className="text-sm font-bold text-emerald-950 font-mono">
                  ₹{totalAmount} (All Inclusive)
                </span>
              </div>
            </div>

            {/* QR Code & Safety Seal */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-emerald-950 text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-xl text-slate-900 shadow">
                  <QrCode className="w-10 h-10" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-amber-300">Quick Gate & Conductor QR</h4>
                  <p className="text-[11px] text-emerald-200/80">
                    Show this QR code or SMS to the KSRTC / TTE conductor during boarding.
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-emerald-300 block">Booking Reference</span>
                <span className="text-xs font-mono font-bold text-white">{id}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={handleDownloadTicket}
                className="px-4 py-2.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 text-xs font-bold transition-colors flex items-center gap-2 shadow"
              >
                <Download className="w-4 h-4" />
                <span>Download Ticket PDF</span>
              </button>

              <button
                onClick={handleShareJourney}
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-amber-400 text-slate-700 text-xs font-bold transition-colors flex items-center gap-2"
              >
                <Share2 className="w-4 h-4 text-emerald-700" />
                <span>Share with Family</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => setCurrentView('pickup-coordination')}
                className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-black transition-all flex items-center gap-2 shadow-md"
              >
                <MapPin className="w-4 h-4" />
                <span>Coordinate Pickup Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setCurrentView('my-trips')}
                className="px-4 py-2.5 rounded-xl text-slate-600 hover:text-emerald-900 text-xs font-bold transition-colors"
              >
                View in My Trips
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
