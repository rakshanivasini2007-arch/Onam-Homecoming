import React, { useState } from 'react';
import { TravelOption, PassengerInfo } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import { useAuth } from '../../context/AuthContext';
import {
  Ticket,
  User,
  Phone,
  Mail,
  Tag,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  ArrowRight,
  ShieldCheck,
  Trash2
} from 'lucide-react';

export const BookingSummary: React.FC<{ option: TravelOption }> = ({ option }) => {
  const { selectedSeats, toggleSeatSelection, createBooking, travelDate, showToast } = useTravel();
  const { user, isAuthenticated } = useAuth();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  // Initialize passenger list based on selected seats count
  const [passengers, setPassengers] = useState<PassengerInfo[]>(() => {
    return [
      {
        name: user?.name || '',
        age: 28,
        gender: 'male',
        phone: user?.phone || '',
        email: user?.email || ''
      }
    ];
  });

  // Ensure passenger array matches selected seats length
  React.useEffect(() => {
    if (selectedSeats.length === 0) return;
    setPassengers((prev) => {
      const next = [...prev];
      while (next.length < selectedSeats.length) {
        next.push({
          name: '',
          age: 25,
          gender: 'male',
          phone: prev[0]?.phone || '',
          email: prev[0]?.email || ''
        });
      }
      return next.slice(0, selectedSeats.length);
    });
  }, [selectedSeats.length]);

  const handlePassengerChange = (index: number, field: keyof PassengerInfo, value: any) => {
    setPassengers((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'ONAM2026' || code === 'POOKALAM') {
      setAppliedCoupon(code);
      showToast('Coupon Applied! 🌸', `Festive discount applied successfully with code ${code}`, 'success');
    } else {
      showToast('Invalid Coupon', 'Try ONAM2026 for 15% off or POOKALAM for ₹200 off', 'warning');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput('');
  };

  const baseAmount = selectedSeats.reduce((sum, s) => sum + s.price, 0);
  let discount = 0;
  if (appliedCoupon === 'ONAM2026') {
    discount = Math.min(300, Math.round(baseAmount * 0.15));
  } else if (appliedCoupon === 'POOKALAM') {
    discount = 200;
  }
  const taxes = Math.round((baseAmount - discount) * 0.05);
  const totalAmount = Math.max(0, baseAmount - discount + taxes);

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();

    if (selectedSeats.length === 0) {
      showToast('No Seats Selected', 'Please select at least 1 seat to proceed', 'warning');
      return;
    }

    for (let i = 0; i < passengers.length; i++) {
      if (!passengers[i].name.trim()) {
        showToast('Incomplete Passenger Info', `Please enter name for Passenger ${i + 1}`, 'warning');
        return;
      }
    }

    try {
      createBooking(passengers, appliedCoupon || undefined);
    } catch (err: any) {
      showToast('Booking Error', err.message || 'Could not complete booking', 'error');
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-amber-100 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
            <Ticket className="w-5 h-5 text-emerald-700" />
            <span>Booking Summary</span>
          </h3>
          <p className="text-xs text-slate-500">
            {option.fromCity} ➔ {option.toCity} ({travelDate})
          </p>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900">
          {selectedSeats.length} {selectedSeats.length === 1 ? 'Seat' : 'Seats'}
        </span>
      </div>

      {/* Selected Seats Chips */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-2">
          Selected Berths / Seats
        </label>
        {selectedSeats.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {selectedSeats.map((seat) => (
              <span
                key={seat.id}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-100 border border-amber-300 text-emerald-950 text-xs font-bold"
              >
                <span>Seat {seat.number} ({seat.deck ? `${seat.deck} deck` : seat.coach || 'Coach'})</span>
                <span className="text-amber-800 font-mono">₹{seat.price}</span>
                <button
                  type="button"
                  onClick={() => toggleSeatSelection(seat)}
                  className="p-0.5 hover:text-rose-600 ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-dashed border-amber-200 text-center text-xs text-amber-900">
            Click on any available seat on the deck layout to start booking
          </div>
        )}
      </div>

      {/* Passenger Details Form */}
      {selectedSeats.length > 0 && (
        <form onSubmit={handleSubmitBooking} className="space-y-4 pt-2">
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950">
              Passenger Details
            </label>

            {passengers.map((p, pIdx) => (
              <div
                key={pIdx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-950">
                    Passenger {pIdx + 1} — Seat {selectedSeats[pIdx]?.number}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-200 text-emerald-950 font-semibold">
                    Primary
                  </span>
                </div>

                <div>
                  <input
                    type="text"
                    required
                    value={p.name}
                    onChange={(e) => handlePassengerChange(pIdx, 'name', e.target.value)}
                    placeholder="Full Name (as on Govt ID)"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <input
                      type="number"
                      required
                      min="5"
                      max="99"
                      value={p.age}
                      onChange={(e) => handlePassengerChange(pIdx, 'age', parseInt(e.target.value, 10))}
                      placeholder="Age"
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                  <div>
                    <select
                      value={p.gender}
                      onChange={(e) => handlePassengerChange(pIdx, 'gender', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {pIdx === 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <input
                        type="tel"
                        required
                        value={p.phone}
                        onChange={(e) => handlePassengerChange(pIdx, 'phone', e.target.value)}
                        placeholder="Mobile for SMS Ticket"
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        value={p.email}
                        onChange={(e) => handlePassengerChange(pIdx, 'email', e.target.value)}
                        placeholder="Email for E-Ticket"
                        className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Festive Coupon Box */}
          <div className="pt-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-1.5">
              Festive Promo Coupon
            </label>
            {appliedCoupon ? (
              <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs font-semibold text-emerald-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Coupon '{appliedCoupon}' active</span>
                </div>
                <button
                  type="button"
                  onClick={handleRemoveCoupon}
                  className="text-xs text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="e.g. ONAM2026 or POOKALAM"
                  className="flex-1 px-3 py-2 rounded-xl bg-[#FAF7F2] border border-amber-200 text-xs uppercase font-mono font-bold focus:outline-none focus:border-emerald-700"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-emerald-950 text-xs font-bold transition-all shadow-sm"
                >
                  Apply
                </button>
              </div>
            )}
            <p className="text-[10px] text-amber-700 mt-1">
              Tip: Use code <strong className="font-mono">ONAM2026</strong> for 15% festive discount!
            </p>
          </div>

          {/* Price Breakdown */}
          <div className="pt-4 border-t border-amber-100 space-y-2 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Base Fare ({selectedSeats.length} seats)</span>
              <span className="font-mono">₹{baseAmount}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Festive Discount</span>
                <span className="font-mono">-₹{discount}</span>
              </div>
            )}

            <div className="flex justify-between text-slate-600">
              <span>GST & Station Surcharge (5%)</span>
              <span className="font-mono">₹{taxes}</span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-emerald-950 pt-2 border-t border-amber-200">
              <span>Total Payable</span>
              <span className="text-xl font-mono text-emerald-900 flex items-center">
                <IndianRupee className="w-4 h-4" />
                {totalAmount}
              </span>
            </div>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:brightness-105 text-emerald-950 font-black text-sm shadow-xl hover:shadow-amber-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 border border-amber-300"
          >
            <span>Confirm & Reserve My Seat</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            <span>Instant PNR Generation • 100% Refund upon cancellation</span>
          </div>
        </form>
      )}
    </div>
  );
};
