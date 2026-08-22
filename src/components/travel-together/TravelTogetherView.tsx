import React, { useState } from 'react';
import { useTravel } from '../../context/TravelContext';
import { useAuth } from '../../context/AuthContext';
import { TravelGroup } from '../../types/travel';
import {
  Users,
  MapPin,
  Calendar,
  Clock,
  MessageSquare,
  Sparkles,
  Send,
  ShieldCheck,
  Plus,
  Bus,
  Train,
  CheckCircle2
} from 'lucide-react';

export const TravelTogetherView: React.FC = () => {
  const { travelGroups, joinTravelGroup, sendGroupMessage, showToast } = useTravel();
  const { user } = useAuth();

  const [activeGroupId, setActiveGroupId] = useState<string>(travelGroups[0]?.id || 'grp-1');
  const [chatInput, setChatInput] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // New Group Form State
  const [newFromCity, setNewFromCity] = useState('Bengaluru');
  const [newToCity, setNewToCity] = useState('Thrissur');
  const [newDate, setNewDate] = useState('2026-09-04');
  const [newMeetingPoint, setNewMeetingPoint] = useState('Majestic Bus Stand Platform 1');
  const [newDescription, setNewDescription] = useState('Travelling for Uthradam. Looking for fellow commuters to split cab!');

  const activeGroup = travelGroups.find((g) => g.id === activeGroupId) || travelGroups[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    sendGroupMessage(
      activeGroup.id,
      chatInput.trim(),
      user?.name || 'Fellow Traveller',
      user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    );
    setChatInput('');
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Group Created! 🌸', `Travel group for ${newFromCity} to ${newToCity} is now live.`, 'success');
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 bg-[#FAF7F2]">
      {/* Header Banner */}
      <div className="bg-emerald-950 text-white py-8 border-b border-amber-500/20 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-500/30">
                <Users className="w-3.5 h-3.5" />
                <span>Community Route Sharing</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-amber-200">
                “Travel Together” Onam Network
              </h1>
              <p className="text-xs text-emerald-200/80 mt-1">
                Find fellow Malayalees travelling on your route. Split cabs, share station meetups, and travel home together safely.
              </p>
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold transition-all shadow-md flex items-center gap-2 self-start md:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Create Travel Group</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Groups List (Left) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-950 pl-1">
              Active Festive Groups ({travelGroups.length})
            </h3>

            {travelGroups.map((group) => {
              const isSelected = group.id === activeGroupId;
              return (
                <div
                  key={group.id}
                  onClick={() => setActiveGroupId(group.id)}
                  className={`p-5 rounded-3xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-amber-400 shadow-xl shadow-amber-900/10 scale-102 ring-2 ring-amber-300/40'
                      : 'bg-white/80 border-amber-200/70 hover:border-amber-400 hover:bg-white shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-xl bg-emerald-100 text-emerald-900">
                        {group.travelMode === 'bus' ? <Bus className="w-4 h-4" /> : <Train className="w-4 h-4" />}
                      </span>
                      <h4 className="text-sm font-bold text-emerald-950">{group.routeTitle}</h4>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-emerald-900">
                      {group.membersCount}/{group.maxMembers} joined
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                    {group.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald-700" />
                      {group.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {group.departureTime}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Group Details & Chat Board (Right) */}
          <div className="lg:col-span-7 space-y-6">
            {activeGroup && (
              <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl shadow-amber-900/5 border border-amber-200/80 space-y-6">
                {/* Group Details Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-amber-100">
                  <div>
                    <h3 className="text-lg font-bold text-emerald-950">
                      {activeGroup.routeTitle}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Meeting Point: <strong>{activeGroup.meetingPoint}</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => joinTravelGroup(activeGroup.id)}
                    className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-md flex items-center gap-2 ${
                      activeGroup.isJoined
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-emerald-950 hover:brightness-105'
                    }`}
                  >
                    {activeGroup.isJoined ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>Group Joined (Leave)</span>
                      </>
                    ) : (
                      <>
                        <Users className="w-4 h-4" />
                        <span>Join Travel Group</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Privacy Badge */}
                <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center gap-2 text-xs text-emerald-950">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    Privacy Shield Enabled: Personal phone numbers are kept private. Connect securely via Onam Homecoming chat.
                  </span>
                </div>

                {/* Members List */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950 mb-2">
                    Fellow Travellers ({activeGroup.members.length})
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {activeGroup.members.map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center gap-2 p-2 rounded-2xl bg-slate-50 border border-slate-200"
                      >
                        <img
                          src={m.avatar}
                          alt={m.name}
                          className="w-7 h-7 rounded-full object-cover ring-1 ring-amber-400"
                        />
                        <div>
                          <span className="block text-xs font-bold text-emerald-950 leading-tight">
                            {m.name}
                          </span>
                          <span className="block text-[10px] text-slate-500 leading-none">
                            {m.hometown}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chat Board */}
                <div className="space-y-3 pt-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-950">
                    Group Coordination Board
                  </label>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 h-64 overflow-y-auto space-y-3">
                    {activeGroup.messages.map((msg) => (
                      <div key={msg.id} className="flex items-start gap-2.5">
                        <img
                          src={msg.senderAvatar}
                          alt={msg.senderName}
                          className="w-7 h-7 rounded-full object-cover ring-1 ring-amber-400 mt-0.5"
                        />
                        <div className="bg-white p-3 rounded-2xl rounded-tl-sm border border-slate-200 shadow-sm max-w-sm">
                          <div className="flex items-center justify-between gap-4 mb-1">
                            <span className="text-xs font-bold text-emerald-950">
                              {msg.senderName}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {msg.time}
                            </span>
                          </div>
                          <p className="text-xs text-slate-700 leading-relaxed">
                            {msg.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chat Input */}
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Share pickup tips, meetup plans or Kerala snacks..."
                      className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-emerald-700"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-2xl bg-emerald-900 hover:bg-emerald-950 text-amber-300 font-bold text-xs shadow transition-all flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Post</span>
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-amber-300">
            <h3 className="text-lg font-bold text-emerald-950 mb-1">Create a Route Group</h3>
            <p className="text-xs text-slate-500 mb-4">
              Gather fellow passengers travelling on your bus/train for shared transport.
            </p>

            <form onSubmit={handleCreateGroup} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">From</label>
                  <input
                    type="text"
                    value={newFromCity}
                    onChange={(e) => setNewFromCity(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-700"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">To</label>
                  <input
                    type="text"
                    value={newToCity}
                    onChange={(e) => setNewToCity(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Departure Date</label>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Assembly / Meeting Point</label>
                <input
                  type="text"
                  value={newMeetingPoint}
                  onChange={(e) => setNewMeetingPoint(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Group Description</label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-900 text-amber-300 font-bold hover:bg-emerald-950 shadow"
                >
                  Publish Group
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
