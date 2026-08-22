import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTravel } from '../../context/TravelContext';
import { X, Mail, Lock, User, Phone, MapPin, Sparkles, Check } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, authModalMode, closeAuthModal, openLoginModal, openSignupModal, login, loginDemoUser } = useAuth();
  const { showToast } = useTravel();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [hometown, setHometown] = useState('Kochi (Ernakulam)');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Missing Field', 'Please enter a valid email address', 'warning');
      return;
    }
    login(email, name);
    showToast(
      authModalMode === 'login' ? 'Welcome Back!' : 'Account Created!',
      `Logged in as ${name || email}. Plan your Onam journey!`,
      'success'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-emerald-950 rounded-3xl border border-amber-500/40 shadow-2xl overflow-hidden text-white">
        {/* Top Kasavu Stripe */}
        <div className="h-2 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-300" />

        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-2 rounded-full bg-emerald-900/60 text-amber-200 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-400/20 text-2xl mb-2 border border-amber-400/30">
              🌸
            </div>
            <h3 className="text-2xl font-serif font-bold text-amber-200">
              {authModalMode === 'login' ? 'Welcome Back Home' : 'Join Onam Homecoming'}
            </h3>
            <p className="text-xs text-emerald-200/80 mt-1">
              {authModalMode === 'login'
                ? 'Sign in to access your festive itineraries & coordinate pickups'
                : 'Plan seamless journeys, book tickets, and connect with fellow travellers'}
            </p>
          </div>

          {/* Quick Demo Access Button */}
          <div className="mb-5 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Quick Explorer Demo
              </span>
              <p className="text-[11px] text-emerald-200/70">Preloaded with upcoming tickets & mock data</p>
            </div>
            <button
              onClick={loginDemoUser}
              className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold transition-all shadow-md"
            >
              1-Click Demo
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {authModalMode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-emerald-200 mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Varma"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-emerald-400/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-emerald-200 mb-1">Phone Number (For WhatsApp Updates)</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98470 12345"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-emerald-400/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-emerald-200 mb-1">Native Hometown in Kerala</label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3" />
                    <select
                      value={hometown}
                      onChange={(e) => setHometown(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 focus:border-amber-400 focus:outline-none text-xs text-white"
                    >
                      <option value="Kochi (Ernakulam)">Kochi (Ernakulam)</option>
                      <option value="Thiruvananthapuram">Thiruvananthapuram</option>
                      <option value="Kozhikode">Kozhikode</option>
                      <option value="Thrissur">Thrissur</option>
                      <option value="Kottayam">Kottayam</option>
                      <option value="Palakkad">Palakkad</option>
                      <option value="Kannur">Kannur</option>
                      <option value="Alappuzha">Alappuzha</option>
                      <option value="Kollam">Kollam</option>
                      <option value="Malappuram">Malappuram</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-emerald-200 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-emerald-400/40"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-emerald-200">Password</label>
                {authModalMode === 'login' && (
                  <button
                    type="button"
                    onClick={() => showToast('Password Reset', 'Password reset instructions sent to your email.', 'info')}
                    className="text-[11px] text-amber-400 hover:underline"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-amber-400/70 absolute left-3.5 top-3" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-emerald-900/50 border border-emerald-700/60 focus:border-amber-400 focus:outline-none text-xs text-white placeholder-emerald-400/40"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-emerald-950 font-bold text-sm shadow-lg hover:shadow-amber-500/25 hover:brightness-105 transition-all flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              {authModalMode === 'login' ? 'Sign In to My Journey' : 'Create Onam Account'}
            </button>
          </form>

          {/* Switch mode */}
          <div className="text-center mt-5 pt-4 border-t border-emerald-800/60">
            {authModalMode === 'login' ? (
              <p className="text-xs text-emerald-300/80">
                Don't have an account?{' '}
                <button
                  onClick={openSignupModal}
                  className="text-amber-300 font-bold hover:underline"
                >
                  Create one now
                </button>
              </p>
            ) : (
              <p className="text-xs text-emerald-300/80">
                Already registered?{' '}
                <button
                  onClick={openLoginModal}
                  className="text-amber-300 font-bold hover:underline"
                >
                  Sign in here
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
