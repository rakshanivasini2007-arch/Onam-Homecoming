import React from 'react';
import { Seat, TravelOption } from '../../types/travel';
import { useTravel } from '../../context/TravelContext';
import { Train, Sparkles, Check } from 'lucide-react';

export const TrainSeatLayout: React.FC<{ option: TravelOption }> = ({ option }) => {
  const { selectedSeats, toggleSeatSelection, selectedCoach, setSelectedCoach } = useTravel();

  const coaches = option.coaches || [
    { code: '3A', name: '3 Tier AC (3A)', price: option.basePrice, available: 14 },
    { code: '2A', name: '2 Tier AC (2A)', price: Math.round(option.basePrice * 1.4), available: 6 },
    { code: '1A', name: 'First AC (1A)', price: Math.round(option.basePrice * 2.2), available: 2 },
    { code: 'SL', name: 'Sleeper Class (SL)', price: 420, available: 18 }
  ];

  const currentCoach = coaches.find((c) => c.code === selectedCoach) || coaches[0];

  // Generate realistic train berths
  // Berth types: LB (Lower), MB (Middle), UB (Upper), SL (Side Lower), SU (Side Upper)
  const generateTrainBerths = (): Seat[] => {
    const berths: Seat[] = [];
    const berthTypes: ('Lower' | 'Middle' | 'Upper' | 'Side Lower' | 'Side Upper')[] = [
      'Lower',
      'Middle',
      'Upper',
      'Lower',
      'Middle',
      'Upper',
      'Side Lower',
      'Side Upper'
    ];

    const bookedNumbers = [3, 7, 11, 14, 19, 23];

    for (let i = 1; i <= 24; i++) {
      const type = berthTypes[(i - 1) % 8];
      const isBooked = bookedNumbers.includes(i);
      berths.push({
        id: `${selectedCoach}-${i}`,
        number: `${i}`,
        coach: selectedCoach,
        type: 'berth',
        berthType: type,
        price: currentCoach.price,
        isBooked
      });
    }
    return berths;
  };

  const berths = generateTrainBerths();

  // Group into cabins of 8 (6 main bay + 2 side)
  const cabins = [
    { name: 'Bay 1 (Seats 1 - 8)', seats: berths.slice(0, 8) },
    { name: 'Bay 2 (Seats 9 - 16)', seats: berths.slice(8, 16) },
    { name: 'Bay 3 (Seats 17 - 24)', seats: berths.slice(16, 24) }
  ];

  const isSeatSelected = (seatId: string) => selectedSeats.some((s) => s.id === seatId);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-6">
      {/* Train & Coach Selector */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-bold text-emerald-950 flex items-center gap-2">
              <Train className="w-5 h-5 text-amber-600" />
              <span>Select Train Coach & Berth</span>
            </h3>
            <p className="text-xs text-slate-500">
              {option.trainNumber} • {option.trainType}
            </p>
          </div>
        </div>

        {/* Coach Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {coaches.map((c) => (
            <button
              key={c.code}
              onClick={() => setSelectedCoach(c.code)}
              className={`p-3 rounded-2xl border text-left transition-all ${
                selectedCoach === c.code
                  ? 'bg-emerald-900 border-emerald-900 text-amber-300 shadow-md ring-2 ring-amber-400/40'
                  : 'bg-[#FAF7F2] border-amber-200/70 text-slate-700 hover:border-amber-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs">{c.code}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-800 text-white">
                  ₹{c.price}
                </span>
              </div>
              <span className="block text-[11px] font-medium truncate mt-1">
                {c.name.split('(')[0]}
              </span>
              <span className="block text-[10px] text-amber-500 font-bold mt-0.5">
                {c.available} seats left
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Train Coach Bay Diagram */}
      <div className="p-5 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-300 space-y-6">
        {cabins.map((bay, bIdx) => (
          <div key={bIdx} className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              {bay.name}
            </span>

            <div className="grid grid-cols-8 gap-2 items-center">
              {/* Main 6 berths */}
              <div className="col-span-6 grid grid-cols-3 gap-2">
                {bay.seats.slice(0, 6).map((seat) => {
                  const selected = isSeatSelected(seat.id);
                  return (
                    <button
                      key={seat.id}
                      disabled={seat.isBooked}
                      onClick={() => toggleSeatSelection(seat)}
                      className={`p-2.5 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                        seat.isBooked
                          ? 'bg-slate-200 border-slate-300 opacity-50 cursor-not-allowed text-slate-400'
                          : selected
                          ? 'bg-amber-400 border-emerald-950 text-emerald-950 font-black shadow-lg scale-105 ring-2 ring-amber-300'
                          : 'bg-white border-emerald-700/40 text-emerald-950 hover:border-emerald-700'
                      }`}
                    >
                      <span className="text-xs font-mono font-bold">{seat.number}</span>
                      <span className="text-[9px] uppercase font-bold tracking-tight text-slate-500">
                        {seat.berthType?.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Side 2 berths */}
              <div className="col-span-2 grid grid-cols-1 gap-2 pl-2 border-l border-slate-300">
                {bay.seats.slice(6, 8).map((seat) => {
                  const selected = isSeatSelected(seat.id);
                  return (
                    <button
                      key={seat.id}
                      disabled={seat.isBooked}
                      onClick={() => toggleSeatSelection(seat)}
                      className={`p-2 rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                        seat.isBooked
                          ? 'bg-slate-200 border-slate-300 opacity-50 cursor-not-allowed text-slate-400'
                          : selected
                          ? 'bg-amber-400 border-emerald-950 text-emerald-950 font-black shadow-lg scale-105 ring-2 ring-amber-300'
                          : 'bg-white border-amber-600/40 text-emerald-950 hover:border-amber-700'
                      }`}
                    >
                      <span className="text-xs font-mono font-bold">{seat.number}</span>
                      <span className="text-[9px] uppercase font-bold text-amber-700">
                        {seat.berthType === 'Side Lower' ? 'Side Low' : 'Side Up'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="pt-4 border-t border-amber-100 flex flex-wrap items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-white border-2 border-emerald-600/60" />
          <span className="text-slate-600">Available Berth</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-amber-400 border-2 border-emerald-950" />
          <span className="font-bold text-emerald-950">Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md bg-slate-200 border-2 border-slate-300" />
          <span className="text-slate-400">Booked / Tatkal</span>
        </div>
      </div>
    </div>
  );
};
