import React from 'react';
import { useTravel } from '../../context/TravelContext';
import { Sparkles, Heart, Compass, Phone, Shield, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView, showToast } = useTravel();

  return (
    <footer className="relative bg-emerald-950 text-white overflow-hidden border-t border-amber-500/30">
      {/* Kasavu Gold Ribbon Top Border */}
      <div className="kasavu-stripe" />

      {/* Decorative Kerala Landscape Silhouette Backwater Line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-500 flex items-center justify-center text-xl shadow-lg">
                🌸
              </div>
              <span className="text-2xl font-serif font-bold text-amber-300">
                Onam Homecoming
              </span>
            </div>
            <p className="text-sm text-emerald-200/80 leading-relaxed max-w-sm">
              Making every Onam journey feel like coming home. Plan your travel, book guaranteed bus and train seats, and coordinate pickups with your loved ones in Kerala.
            </p>

            <div className="p-4 rounded-2xl bg-emerald-900/60 border border-amber-500/20 max-w-sm">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                Onam 2026 Special Helpdesk
              </span>
              <p className="text-xs text-emerald-100/90">
                Dedicated 24/7 hotline for inter-state KSRTC & train coordination:
              </p>
              <p className="text-xs font-mono font-bold text-amber-200 mt-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-amber-400" /> 1800-425-ONAM (Toll Free)
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">
              Explore & Book
            </h4>
            <ul className="space-y-2.5 text-xs text-emerald-200/80">
              <li>
                <button
                  onClick={() => setCurrentView('search')}
                  className="hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  Search Buses & Trains
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('seat-selection')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Interactive Seat Map
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('pickup-coordination')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Pickup Coordination Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('travel-together')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Travel Together Groups
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('my-trips')}
                  className="hover:text-amber-300 transition-colors"
                >
                  Manage My Trips & Tickets
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Routes */}
          <div>
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">
              Popular Routes
            </h4>
            <ul className="space-y-2.5 text-xs text-emerald-200/80">
              <li>
                <button onClick={() => setCurrentView('search')} className="hover:text-amber-300 transition-colors">
                  Bengaluru ➔ Kochi
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('search')} className="hover:text-amber-300 transition-colors">
                  Chennai ➔ Thiruvananthapuram
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('search')} className="hover:text-amber-300 transition-colors">
                  Bengaluru ➔ Kozhikode
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('search')} className="hover:text-amber-300 transition-colors">
                  Hyderabad ➔ Thrissur
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('search')} className="hover:text-amber-300 transition-colors">
                  Mumbai ➔ Kochi
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter / Festive Alert */}
          <div>
            <h4 className="text-sm font-bold text-amber-300 uppercase tracking-wider mb-4">
              Festive Fare Alerts
            </h4>
            <p className="text-xs text-emerald-200/80 mb-3">
              Get notified the minute special Onam festival trains & KSRTC Gajaraj buses open for booking.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                showToast('Subscribed!', 'You will receive instant SMS & Email alerts for Onam Special Tatkal seats!', 'success');
              }}
              className="space-y-2"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-3 py-2 text-xs rounded-xl bg-emerald-900/60 border border-emerald-700/60 text-white placeholder-emerald-400/40 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="w-full py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md"
              >
                <Send className="w-3.5 h-3.5" />
                Notify Me
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-emerald-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-300/70">
          <p className="flex items-center gap-1 text-center sm:text-left">
            © 2026 Onam Homecoming. Made with{' '}
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 inline" /> for the Global Malayalee Diaspora.
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              100% Verified Travel Operators
            </span>
            <span className="text-amber-300 font-medium">
              “No matter how far you travel, Onam brings you home.”
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
