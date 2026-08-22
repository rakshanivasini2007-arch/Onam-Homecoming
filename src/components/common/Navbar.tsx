import React, { useState, useEffect } from 'react';
import { useTravel } from '../../context/TravelContext';
import { useAuth } from '../../context/AuthContext';
import {
  Sparkles,
  Compass,
  Search,
  Ticket,
  MapPin,
  Users,
  User as UserIcon,
  Menu,
  X,
  LogIn,
  LogOut,
  LayoutDashboard,
  ShieldCheck
} from 'lucide-react';

export const Navbar: React.FC<{ onOpenSadyaGuide?: () => void }> = ({ onOpenSadyaGuide }) => {
  const { currentView, setCurrentView, bookings } = useTravel();
  const { user, isAuthenticated, openLoginModal, openSignupModal, logout, loginDemoUser } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeBookingsCount = bookings.filter((b) => b.status === 'confirmed').length;

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'search', label: 'Search Travel', icon: Search },
    { id: 'my-trips', label: 'My Trips', icon: Ticket, badge: activeBookingsCount > 0 ? activeBookingsCount : undefined },
    { id: 'pickup-coordination', label: 'Pickup Coordination', icon: MapPin },
    { id: 'travel-together', label: 'Travel Together', icon: Users },
  ];

  const handleNavClick = (viewId: any) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-emerald-950/95 shadow-xl backdrop-blur-md border-b border-amber-500/20 py-3 text-white'
            : currentView === 'home'
            ? 'bg-emerald-950/40 backdrop-blur-sm text-white py-4 border-b border-white/10'
            : 'bg-emerald-950/95 text-white py-3.5 shadow-md border-b border-amber-500/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 p-0.5 shadow-lg group-hover:scale-105 transition-transform">
              <div className="w-full h-full rounded-full bg-emerald-950 flex items-center justify-center">
                <span className="text-xl leading-none">🌸</span>
              </div>
            </div>
            <div>
              <span className="text-lg sm:text-xl font-serif font-bold tracking-tight text-amber-300 group-hover:text-amber-200 transition-colors flex items-center gap-1">
                Onam Homecoming
                <Sparkles className="w-3.5 h-3.5 text-amber-400 opacity-80" />
              </span>
              <span className="block text-[10px] tracking-wider text-emerald-200/80 uppercase font-medium">
                Ente Naad, Ente Onam
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-emerald-900/40 p-1.5 rounded-full border border-emerald-700/40">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 relative ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-emerald-950 shadow-md font-bold'
                      : 'text-emerald-100/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-950' : 'text-amber-400'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        isActive
                          ? 'bg-emerald-950 text-amber-300'
                          : 'bg-amber-400 text-emerald-950'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
            {onOpenSadyaGuide && (
              <button
                onClick={onOpenSadyaGuide}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-amber-300 hover:text-amber-200 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 transition-all ml-1 shadow-sm"
              >
                <span>🍌</span>
                <span>Sadya Guide</span>
              </button>
            )}
          </nav>

          {/* User / Auth Area */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-900/60 border border-amber-500/40 hover:border-amber-400 transition-all text-left group"
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-amber-400/60"
                  />
                  <div className="text-left">
                    <span className="block text-xs font-bold text-amber-200 leading-tight">
                      {user.name.split(' ')[0]}
                    </span>
                    <span className="block text-[10px] text-emerald-200/70 leading-none">
                      {user.hometown.split(' ')[0]}
                    </span>
                  </div>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-emerald-950 border border-amber-500/40 shadow-2xl p-2 z-50 animate-slide-in">
                    <div className="px-3 py-2.5 border-b border-emerald-800/80 mb-1">
                      <p className="text-xs font-semibold text-amber-300">{user.name}</p>
                      <p className="text-[11px] text-emerald-300/70 truncate">{user.email}</p>
                      <span className="inline-flex items-center gap-1 mt-1 text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30">
                        <ShieldCheck className="w-3 h-3 text-amber-400" />
                        Verified Homegoer
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setCurrentView('dashboard');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-emerald-100 hover:bg-emerald-800/60 hover:text-white transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-amber-400" />
                      Journey Dashboard
                    </button>

                    <button
                      onClick={() => {
                        setCurrentView('profile');
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-emerald-100 hover:bg-emerald-800/60 hover:text-white transition-colors"
                    >
                      <UserIcon className="w-4 h-4 text-amber-400" />
                      Profile & Preferences
                    </button>

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-rose-300 hover:bg-rose-950/50 hover:text-rose-200 transition-colors mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Log Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={openLoginModal}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-emerald-100 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5 text-amber-400" />
                  Log In
                </button>

                <button
                  onClick={loginDemoUser}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-emerald-950 shadow-md hover:shadow-amber-500/20 hover:scale-105 transition-all"
                >
                  Demo Account
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center gap-2">
            {!isAuthenticated && (
              <button
                onClick={loginDemoUser}
                className="text-xs px-2.5 py-1 rounded-full bg-amber-400 text-emerald-950 font-bold"
              >
                Demo
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-emerald-900/60 border border-amber-500/30 text-amber-300 hover:text-white focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] z-30 bg-emerald-950/98 backdrop-blur-xl lg:hidden flex flex-col p-6 overflow-y-auto animate-fade-in border-t border-amber-500/20">
          <div className="flex flex-col gap-2 mb-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-emerald-950 font-bold'
                      : 'text-emerald-100 hover:bg-emerald-900/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-950' : 'text-amber-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-950 text-amber-300 font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Mobile User Panel */}
          <div className="mt-auto border-t border-emerald-800/80 pt-4">
            {isAuthenticated && user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-900/50">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400" />
                  <div>
                    <h4 className="text-sm font-bold text-amber-200">{user.name}</h4>
                    <p className="text-xs text-emerald-300/80">{user.hometown}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleNavClick('dashboard')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-800 text-amber-200 text-xs font-semibold"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  View Dashboard
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-950/60 text-rose-200 text-xs font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Log Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    openLoginModal();
                    setMobileMenuOpen(false);
                  }}
                  className="py-3 rounded-xl bg-emerald-900 text-amber-300 text-xs font-bold border border-amber-500/30"
                >
                  Log In
                </button>
                <button
                  onClick={() => {
                    openSignupModal();
                    setMobileMenuOpen(false);
                  }}
                  className="py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-emerald-950 text-xs font-bold shadow-md"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
