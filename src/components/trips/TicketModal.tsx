import React from 'react';
import { Booking } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import {
  X,
  Download,
  Share2,
  Calendar,
  Clock,
  MapPin,
  QrCode,
  Bus,
  Train,
  CheckCircle2,
  ShieldCheck,
  IndianRupee
} from 'lucide-react';

export const TicketModal: React.FC<{ booking: Booking; onClose: () => void }> = ({
  booking,
  onClose
}) => {
  const { showToast, setCurrentView } = useTravel();
  const { travelOption, selectedSeats, passengerDetails, pnr, id, totalAmount, travelDate, status } = booking;
  const isBus = travelOption.mode === 'bus';

  const handleDownload = () => {
    showToast('Download Started', `E-Ticket PDF for PNR ${pnr} has been generated.`, 'success');
  };

  const handleShare = () => {
    const text = `🌸 Onam E-Ticket for ${travelOption.fromCity} ➔ ${travelOption.toCity} on ${travelDate}. PNR: ${pnr}. Seats: ${selectedSeats.map(s => s.number).join(', ')}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showToast('Copied!', 'Ticket details copied to clipboard.', 'success');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-300">
        {/* Modal Top Header */}
        <div className="bg-emerald-950 text-white p-6 flex items-center justify-between border-b-4 border-amber-400">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center shadow">
              {isBus ? <Bus className="w-5 h-5" /> : <Train className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase block">
                Kerala Onam E-Ticket
              </span>
              <h3 className="text-lg font-bold text-white">{travelOption.provider}</h3>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-[9px] text-emerald-300 uppercase block">PNR</span>
              <span className="text-lg font-black font-mono text-amber-300">{pnr}</span>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-emerald-900 text-emerald-200 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-7 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Route Matrix */}
          <div className="grid grid-cols-3 gap-4 items-center p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">From</span>
              <span className="text-base font-black text-emerald-950 block">{travelOption.fromCity}</span>
              <span className="text-xs text-slate-500 block truncate">{travelOption.fromStation}</span>
              <span className="text-xs font-mono font-bold text-amber-800 mt-1 block">
                {travelOption.departureTime}
              </span>
            </div>

            <div className="text-center">
              <span className="text-xs text-slate-500 font-semibold">{travelOption.duration}</span>
              <div className="h-0.5 w-full bg-amber-400 my-1" />
              <span className="text-[10px] font-bold text-slate-600 block">{travelDate}</span>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">To</span>
              <span className="text-base font-black text-emerald-950 block">{travelOption.toCity}</span>
              <span className="text-xs text-slate-500 block truncate">{travelOption.toStation}</span>
              <span className="text-xs font-mono font-bold text-emerald-800 mt-1 block">
                {travelOption.arrivalTime}
              </span>
            </div>
          </div>

          {/* Passenger List */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-950 block mb-2">
              Passenger & Berth Allocations
            </span>
            <div className="space-y-2">
              {passengerDetails.map((p, pIdx) => (
                <div
                  key={pIdx}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800">{p.name}</span>
                    <span className="text-slate-500 ml-2">
                      ({p.age} yrs, {p.gender})
                    </span>
                  </div>
                  <span className="font-mono font-bold text-emerald-900 px-2.5 py-0.5 rounded bg-emerald-100">
                    Seat {selectedSeats[pIdx]?.number || 'Confirmed'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* QR & Verification */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 text-white">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-xl text-slate-900">
                <QrCode className="w-10 h-10" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-amber-300 block">Verified Operator Token</span>
                <span className="text-[11px] text-slate-400 font-mono">Ref: {id}</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 block">Fare Paid</span>
              <span className="text-lg font-bold text-amber-300 font-mono">₹{totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-emerald-900 text-amber-300 text-xs font-bold flex items-center gap-1.5 shadow"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF
            </button>
            <button
              onClick={handleShare}
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
          </div>

          <button
            onClick={() => {
              onClose();
              setCurrentView('pickup-coordination');
            }}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold flex items-center gap-1.5 shadow"
          >
            <MapPin className="w-3.5 h-3.5" />
            Coordinate Pickup
          </button>
        </div>
      </div>
    </div>
  );
};
