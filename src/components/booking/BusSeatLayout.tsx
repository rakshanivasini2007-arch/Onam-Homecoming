import React, { useState } from 'react';
import { Seat, TravelOption } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import { Disc, User, Sparkles } from 'lucide-react';

export const BusSeatLayout: React.FC<{ option: TravelOption }> = ({ option }) => {
  const { selectedSeats, toggleSeatSelection } = useTravel();
  const [activeDeck, setActiveDeck] = useState<'lower' | 'upper'>('lower');

  // Generate realistic lower and upper deck sleeper seats
  // Lower Deck: L1..L18 (2+1 Sleeper)
  // Upper Deck: U1..U18 (2+1 Sleeper)
  const generateSeats = (deck: 'lower' | 'upper'): Seat[] => {
    const seats: Seat[] = [];
    const prefix = deck === 'lower' ? 'L' : 'U';
    const basePrice = option.basePrice + (deck === 'upper' ? 100 : 0);

    // Mock fixed booked seats for realism
    const bookedIndices = [2, 5, 8, 9, 14, 17];
    const ladiesIndices = [3, 4, 11];

    for (let i = 1; i <= 15; i++) {
      const seatId = `${prefix}${i}`;
      const isBooked = bookedIndices.includes(i);
      const isLadies = ladiesIndices.includes(i);

      seats.push({
        id: seatId,
        number: seatId,
        deck,
        type: 'sleeper',
        price: basePrice,
        isBooked,
        isLadies
      });
    }
    return seats;
  };

  const lowerSeats = generateSeats('lower');
  const upperSeats = generateSeats('upper');
  const currentSeats = activeDeck === 'lower' ? lowerSeats : upperSeats;

  // Split into left double berths and right single berths
  // e.g. rows: (Seat1, Seat2) [Aisle] (Seat3)
  const rows = [];
  for (let r = 0; r < 5; r++) {
    rows.push({
      left1: currentSeats[r * 3],
      left2: currentSeats[r * 3 + 1],
      right: currentSeats[r * 3 + 2]
    });
  }

  const isSeatSelected = (seatId: string) => selectedSeats.some((s) => s.id === seatId);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80">
      {/* Deck Selector Tabs */}
      <div className="flex items-center justify-between pb-5 border-b border-amber-100">
        <div>
          <h3 className="text-base font-bold text-emerald-950 flex items-center gap-1.5">
            <span>🛏️</span>
            <span>Select Sleeper Berths</span>
          </h3>
          <p className="text-xs text-slate-500">
            {option.busType || 'Volvo Multi-Axle AC Sleeper'}
          </p>
        </div>

        <div className="flex p-1 rounded-2xl bg-slate-100 border border-slate-200">
          <button
            onClick={() => setActiveDeck('lower')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeDeck === 'lower'
                ? 'bg-emerald-900 text-amber-300 shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lower Deck
          </button>
          <button
            onClick={() => setActiveDeck('upper')}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeDeck === 'upper'
                ? 'bg-emerald-900 text-amber-300 shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Upper Deck (+₹100)
          </button>
        </div>
      </div>

      {/* Bus Layout Container */}
      <div className="my-6 max-w-md mx-auto p-5 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-300 relative">
        {/* Driver Cabin Header */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200 text-xs text-slate-400 font-semibold uppercase tracking-wider">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Passenger Door</span>
          </div>
          <div className="flex items-center gap-1">
            <Disc className="w-5 h-5 text-slate-600 animate-spin-slow" />
            <span>Driver Cabin</span>
          </div>
        </div>

        {/* Sleeper Berths Grid */}
        <div className="space-y-4">
          {rows.map((row, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4">
              {/* Left Double Berths */}
              <div className="flex items-center gap-2">
                {[row.left1, row.left2].map((seat) => {
                  if (!seat) return null;
                  const selected = isSeatSelected(seat.id);
                  return (
                    <button
                      key={seat.id}
                      disabled={seat.isBooked}
                      onClick={() => toggleSeatSelection(seat)}
                      className={`relative w-14 sm:w-16 h-20 rounded-xl border-2 flex flex-col justify-between p-1.5 transition-all text-left ${
                        seat.isBooked
                          ? 'bg-slate-200 border-slate-300 opacity-50 cursor-not-allowed text-slate-400'
                          : selected
                          ? 'bg-amber-400 border-emerald-950 text-emerald-950 font-black shadow-lg scale-105 ring-2 ring-amber-300'
                          : seat.isLadies
                          ? 'bg-rose-50 border-rose-300 text-rose-900 hover:border-rose-400 hover:scale-102'
                          : 'bg-white border-emerald-600/50 text-emerald-950 hover:border-emerald-700 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold">{seat.number}</span>
                        {/* Pillow indicator */}
                        <div
                          className={`w-4 h-2 rounded-sm ${
                            selected ? 'bg-emerald-950/40' : 'bg-slate-300'
                          }`}
                        />
                      </div>

                      <div className="text-[10px] font-bold text-center">
                        {seat.isBooked ? 'Booked' : `₹${seat.price}`}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Aisle */}
              <div className="text-[10px] font-bold text-slate-300 tracking-widest uppercase rotate-90 shrink-0">
                Aisle
              </div>

              {/* Right Single Berth */}
              {row.right && (
                <button
                  disabled={row.right.isBooked}
                  onClick={() => toggleSeatSelection(row.right)}
                  className={`relative w-14 sm:w-16 h-20 rounded-xl border-2 flex flex-col justify-between p-1.5 transition-all text-left ${
                    row.right.isBooked
                      ? 'bg-slate-200 border-slate-300 opacity-50 cursor-not-allowed text-slate-400'
                      : isSeatSelected(row.right.id)
                      ? 'bg-amber-400 border-emerald-950 text-emerald-950 font-black shadow-lg scale-105 ring-2 ring-amber-300'
                      : row.right.isLadies
                      ? 'bg-rose-50 border-rose-300 text-rose-900 hover:border-rose-400 hover:scale-102'
                      : 'bg-white border-emerald-600/50 text-emerald-950 hover:border-emerald-700 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold">{row.right.number}</span>
                    <div
                      className={`w-4 h-2 rounded-sm ${
                        isSeatSelected(row.right.id) ? 'bg-emerald-950/40' : 'bg-slate-300'
                      }`}
                    />
                  </div>

                  <div className="text-[10px] font-bold text-center">
                    {row.right.isBooked ? 'Booked' : `₹${row.right.price}`}
                  </div>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="pt-4 border-t border-amber-100 flex flex-wrap items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-white border-2 border-emerald-600/60" />
          <span className="text-slate-600">Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-amber-400 border-2 border-emerald-950" />
          <span className="font-bold text-emerald-950">Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-rose-100 border-2 border-rose-300" />
          <span className="text-rose-800">Female Reserved</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-slate-200 border-2 border-slate-300" />
          <span className="text-slate-400">Booked</span>
        </div>
      </div>
    </div>
  );
};
