import React, { useState } from 'react';
import { useTravel } from '../../context/TravelContext';
import { Booking } from '../../types/travel';
import { TicketModal } from './TicketModal';
import { LiveTrackerModal } from '../common/LiveTrackerModal';
import {
  Ticket,
  Calendar,
  Clock,
  MapPin,
  Bus,
  Train,
  Download,
  Share2,
  XCircle,
  RefreshCw,
  Sparkles,
  ArrowRight,
  Eye,
  CheckCircle2,
  IndianRupee,
  Navigation
} from 'lucide-react';

export const MyTripsView: React.FC = () => {
  const { bookings, cancelBooking, setCurrentView, showToast } = useTravel();

  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [selectedBookingForModal, setSelectedBookingForModal] = useState<Booking | null>(null);
  const [selectedBookingForTracker, setSelectedBookingForTracker] = useState<Booking | null>(null);

  const upcomingTrips = bookings.filter((b) => b.status === 'confirmed');
  const completedTrips = bookings.filter((b) => b.status === 'completed');
  const cancelledTrips = bookings.filter((b) => b.status === 'cancelled');

  const displayedTrips =
    activeTab === 'upcoming'
      ? upcomingTrips
      : activeTab === 'completed'
      ? completedTrips
      : cancelledTrips;

  const handleCancel = (bookingId: string) => {
    if (window.confirm('Are you sure you want to cancel this booking? A 100% Onam refund will be initiated.')) {
      cancelBooking(bookingId);
    }
  };

  const handleModify = (booking: Booking) => {
    showToast('Reschedule Trip', 'Select your new travel date or bus/train from search results.', 'info');
    setCurrentView('search');
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF7F2]">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white py-8 border-b border-amber-500/20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-500/30">
                <Ticket className="w-3.5 h-3.5" />
                <span>My Festive Journeys</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">
                Manage My Trips & Boarding Passes
              </h1>
              <p className="text-xs text-emerald-200/80 mt-1">
                View E-Tickets, coordinate family pickups, modify bookings, or cancel trips hassle-free.
              </p>
            </div>

            <button
              onClick={() => setCurrentView('search')}
              className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold transition-all shadow-md flex items-center gap-2 self-start md:self-auto"
            >
              <span>Book Another Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Tabs Bar */}
        <div className="flex p-1.5 rounded-2xl bg-white border border-amber-200/80 shadow-sm max-w-md mb-8">
          {[
            { id: 'upcoming', label: 'Upcoming Trips', count: upcomingTrips.length },
            { id: 'completed', label: 'Completed', count: completedTrips.length },
            { id: 'cancelled', label: 'Cancelled', count: cancelledTrips.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-emerald-900 text-amber-300 shadow-sm'
                  : 'text-slate-600 hover:text-emerald-950'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeTab === tab.id
                    ? 'bg-amber-400 text-emerald-950'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Trips Feed */}
        {displayedTrips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayedTrips.map((booking) => {
              const isBus = booking.travelOption.mode === 'bus';
              return (
                <div
                  key={booking.id}
                  className="rounded-3xl bg-white p-6 shadow-xl shadow-amber-900/5 border border-amber-200/80 hover:border-amber-400 transition-all flex flex-col justify-between"
                >
                  {/* Top Bar */}
                  <div>
                    <div className="flex items-center justify-between pb-4 border-b border-amber-100">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-sm ${
                            isBus ? 'bg-emerald-800' : 'bg-amber-600'
                          }`}
                        >
                          {isBus ? <Bus className="w-4 h-4" /> : <Train className="w-4 h-4" />}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-emerald-950">
                            {booking.travelOption.provider}
                          </h3>
                          <span className="text-[10px] font-mono text-slate-500">
                            PNR: <strong>{booking.pnr}</strong>
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          booking.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : booking.status === 'completed'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>

                    {/* Route Details */}
                    <div className="py-4 grid grid-cols-3 gap-2 items-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">From</span>
                        <span className="font-bold text-slate-900 block">{booking.travelOption.fromCity}</span>
                        <span className="font-mono text-emerald-800 text-[11px]">
                          {booking.travelOption.departureTime}
                        </span>
                      </div>

                      <div className="text-center">
                        <span className="text-[10px] text-slate-400 flex items-center justify-center gap-1">
                          <Clock className="w-3 h-3 text-amber-500" />
                          {booking.travelOption.duration}
                        </span>
                        <div className="h-0.5 w-full bg-amber-300 my-1" />
                        <span className="text-[10px] font-bold text-slate-600 block">
                          {booking.travelDate}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">To</span>
                        <span className="font-bold text-slate-900 block">{booking.travelOption.toCity}</span>
                        <span className="font-mono text-emerald-800 text-[11px]">
                          {booking.travelOption.arrivalTime}
                        </span>
                      </div>
                    </div>

                    {/* Passengers & Seats */}
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 mb-4">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Seats:</span>
                        <span className="font-bold font-mono text-emerald-950">
                          {booking.selectedSeats.map((s) => s.number).join(', ')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Primary Passenger:</span>
                        <span className="font-semibold text-slate-800">
                          {booking.passengerDetails[0]?.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Total Amount:</span>
                        <span className="font-bold font-mono text-slate-900">
                          ₹{booking.totalAmount}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-amber-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedBookingForModal(booking)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 text-xs font-bold transition-colors flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Ticket</span>
                      </button>

                      <button
                        onClick={() => {
                          setSelectedBookingForModal(booking);
                          showToast('Ticket Ready', 'Preparing PDF download...', 'info');
                        }}
                        className="p-1.5 rounded-xl border border-slate-200 hover:border-amber-400 text-slate-600 hover:text-emerald-900 transition-colors"
                        title="Download E-Ticket"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>

                    {booking.status === 'confirmed' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedBookingForTracker(booking)}
                          className="px-2.5 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-950 text-xs font-bold transition-all flex items-center gap-1 border border-emerald-300"
                        >
                          <Navigation className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Live GPS</span>
                        </button>

                        <button
                          onClick={() => setCurrentView('pickup-coordination')}
                          className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold transition-all flex items-center gap-1 shadow-sm"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span>Pickup</span>
                        </button>

                        <button
                          onClick={() => handleCancel(booking.id)}
                          className="p-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Cancel Trip"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 px-4 rounded-3xl bg-white border border-amber-200/80 shadow-md max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-2xl mx-auto mb-4">
              🌴
            </div>
            <h3 className="text-lg font-serif font-bold text-emerald-950">
              No {activeTab} trips found
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-6">
              {activeTab === 'upcoming'
                ? 'Plan your journey back home to Kerala in time for Onam.'
                : 'Your journey history will be displayed here.'}
            </p>
            <button
              onClick={() => setCurrentView('search')}
              className="px-6 py-3 rounded-2xl bg-emerald-900 text-amber-300 text-xs font-bold shadow-md hover:bg-emerald-950 transition-all"
            >
              Search Buses & Trains
            </button>
          </div>
        )}
      </div>

      {/* Ticket Modal */}
      {selectedBookingForModal && (
        <TicketModal
          booking={selectedBookingForModal}
          onClose={() => setSelectedBookingForModal(null)}
        />
      )}

      {/* Live GPS Tracker Modal */}
      {selectedBookingForTracker && (
        <LiveTrackerModal
          booking={selectedBookingForTracker}
          onClose={() => setSelectedBookingForTracker(null)}
        />
      )}
    </div>
  );
};
