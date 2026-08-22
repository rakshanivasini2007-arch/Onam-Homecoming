import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types/travel';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'signup';
  openLoginModal: () => void;
  openSignupModal: () => void;
  closeAuthModal: () => void;
  login: (email: string, name?: string) => void;
  logout: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  loginDemoUser: () => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr-onam-101',
  name: 'Naveen Chandran',
  email: 'naveen.c@example.com',
  phone: '+91 98471 23456',
  hometown: 'Kochi (Ernakulam)',
  currentCity: 'Bengaluru',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
  dietPreference: 'Vegetarian (Sadya Lover)',
  savedPassengers: [
    { name: 'Naveen Chandran', age: 28, gender: 'male', phone: '+91 98471 23456', email: 'naveen.c@example.com' },
    { name: 'Aparna Nair', age: 26, gender: 'female', phone: '+91 98471 23457', email: 'aparna.n@example.com' }
  ]
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('onam_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    if (user) {
      localStorage.setItem('onam_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('onam_user');
    }
  }, [user]);

  const openLoginModal = () => {
    setAuthModalMode('login');
    setIsAuthModalOpen(true);
  };

  const openSignupModal = () => {
    setAuthModalMode('signup');
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = (email: string, name?: string) => {
    const newUser: UserProfile = {
      ...DEFAULT_USER,
      email,
      name: name || (email.split('@')[0].replace('.', ' ').toUpperCase())
    };
    setUser(newUser);
    closeAuthModal();
  };

  const loginDemoUser = () => {
    setUser(DEFAULT_USER);
    closeAuthModal();
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAuthModalOpen,
        authModalMode,
        openLoginModal,
        openSignupModal,
        closeAuthModal,
        login,
        logout,
        updateProfile,
        loginDemoUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
