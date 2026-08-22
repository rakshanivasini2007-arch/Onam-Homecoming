import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTravel } from '../../context/TravelContext';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Heart,
  Save,
  ShieldCheck,
  Sparkles,
  Camera
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useTravel();

  const [name, setName] = useState(user?.name || 'Naveen Chandran');
  const [email, setEmail] = useState(user?.email || 'naveen.c@example.com');
  const [phone, setPhone] = useState(user?.phone || '+91 98471 23456');
  const [hometown, setHometown] = useState(user?.hometown || 'Kochi (Ernakulam)');
  const [currentCity, setCurrentCity] = useState(user?.currentCity || 'Bengaluru');
  const [dietPreference, setDietPreference] = useState(user?.dietPreference || 'Vegetarian (Sadya Lover)');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      email,
      phone,
      hometown,
      currentCity,
      dietPreference
    });
    showToast('Profile Updated! 🌸', 'Your Onam travel preferences have been saved.', 'success');
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF7F2]">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white py-8 border-b border-amber-500/20 shadow-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">
            Profile & Travel Preferences
          </h1>
          <p className="text-xs text-emerald-200/80 mt-1">
            Manage your native Kerala hometown, family contacts, and Onam preferences.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-amber-900/5 border border-amber-200/80">
          {/* Avatar Area */}
          <div className="flex items-center gap-5 pb-6 border-b border-amber-100">
            <div className="relative">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                alt={name}
                className="w-20 h-20 rounded-3xl object-cover ring-4 ring-amber-400 shadow-md"
              />
              <button
                type="button"
                onClick={() => showToast('Avatar Update', 'Avatar selection synced with Google profile.', 'info')}
                className="absolute -bottom-1 -right-1 p-1.5 rounded-full bg-emerald-900 text-amber-300 border-2 border-white shadow"
                title="Change Avatar"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <h3 className="text-lg font-bold text-emerald-950">{name}</h3>
              <p className="text-xs text-slate-500">{email}</p>
              <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                Verified Onam Homegoer
              </span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSave} className="mt-6 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-emerald-950 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-emerald-950 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-emerald-950 uppercase tracking-wider mb-1">
                  Phone (for SMS Ticket & Alerts)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-emerald-950 uppercase tracking-wider mb-1">
                  Current City of Residence
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-emerald-700 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={currentCity}
                    onChange={(e) => setCurrentCity(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-emerald-950 uppercase tracking-wider mb-1">
                  Native Hometown in Kerala
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-amber-600 absolute left-3.5 top-3.5" />
                  <select
                    value={hometown}
                    onChange={(e) => setHometown(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700 cursor-pointer"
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
                    <option value="Wayanad">Wayanad</option>
                    <option value="Idukki">Idukki</option>
                    <option value="Kasaragod">Kasaragod</option>
                    <option value="Pathanamthitta">Pathanamthitta</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-emerald-950 uppercase tracking-wider mb-1">
                  Festive Dietary Preference
                </label>
                <div className="relative">
                  <Heart className="w-4 h-4 text-red-500 absolute left-3.5 top-3.5" />
                  <select
                    value={dietPreference}
                    onChange={(e) => setDietPreference(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-300 text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-700 cursor-pointer"
                  >
                    <option value="Vegetarian (Sadya Lover)">Vegetarian (Sadya Lover)</option>
                    <option value="Non-Vegetarian (Kerala Fish Curry & Biryani)">Non-Vegetarian (Kerala Fish Curry & Biryani)</option>
                    <option value="Jain / Satvik Festive">Jain / Satvik Festive</option>
                    <option value="Vegan Sadya">Vegan Sadya</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-amber-100 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 font-bold text-xs shadow-md transition-all flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Preferences</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
