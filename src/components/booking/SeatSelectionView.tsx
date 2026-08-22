import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { BusSeatLayout } from './BusSeatLayout';
import { TrainSeatLayout } from './TrainSeatLayout';
import { BookingSummary } from './BookingSummary';
import { ArrowLeft, Clock, MapPin, Sparkles } from 'lucide-react';

export const SeatSelectionView: React.FC = () => {
  const { selectedOption, setCurrentView, travelDate } = useTravel();

  if (!selectedOption) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex flex-col items-center justify-center px-4 bg-[#FAF7F2]">
        <div className="p-8 rounded-3xl bg-white border border-amber-200 shadow-xl text-center max-w-md">
          <span className="text-4xl mb-4 block">🌸</span>
          <h3 className="text-xl font-bold text-emerald-950 mb-2">No Journey Selected</h3>
          <p className="text-xs text-slate-500 mb-6">
            Please search and pick a bus or train option first to reserve your seats.
          </p>
          <button
            onClick={() => setCurrentView('search')}
            className="px-6 py-3 rounded-xl bg-emerald-900 text-amber-300 text-xs font-bold"
          >
            Go to Search Results
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF7F2]">
      {/* Route & Operator Top Banner */}
      <div className="bg-emerald-950 text-white py-6 border-b border-amber-500/20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setCurrentView('search')}
            className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 transition-colors mb-3 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Travel Options</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">
                  {selectedOption.provider}
                </h1>
                {selectedOption.tag && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-emerald-950 text-[10px] font-black uppercase">
                    {selectedOption.tag}
                  </span>
                )}
              </div>
              <p className="text-xs text-emerald-200/80 mt-1 flex flex-wrap items-center gap-3">
                <span>
                  {selectedOption.fromCity} ({selectedOption.departureTime}) ➔{' '}
                  {selectedOption.toCity} ({selectedOption.arrivalTime})
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {selectedOption.duration}
                </span>
                <span>•</span>
                <span>Travel Date: <strong className="text-white">{travelDate || 'Sep 04, 2026'}</strong></span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Layout on Left, Summary on Right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Seat Layout (Left) */}
          <div className="lg:col-span-7">
            {selectedOption.mode === 'bus' ? (
              <BusSeatLayout option={selectedOption} />
            ) : (
              <TrainSeatLayout option={selectedOption} />
            )}
          </div>

          {/* Passenger Details & Price Summary (Right) */}
          <div className="lg:col-span-5 sticky top-28">
            <BookingSummary option={selectedOption} />
          </div>
        </div>
      </div>
    </div>
  );
};
