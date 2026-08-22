import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  TravelOption,
  TravelMode,
  Seat,
  Booking,
  PassengerInfo,
  PickupInfo,
  TravelGroup,
  FilterState,
  PickupStatus
} from '../types/travel';
import {
  MOCK_TRAVEL_OPTIONS,
  MOCK_TRAVEL_GROUPS,
  MOCK_USER_INITIAL_BOOKINGS
} from '../data/mockData';

export type PageView =
  | 'home'
  | 'search'
  | 'seat-selection'
  | 'booking-confirmation'
  | 'dashboard'
  | 'my-trips'
  | 'pickup-coordination'
  | 'travel-together'
  | 'profile';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

interface TravelContextType {
  currentView: PageView;
  setCurrentView: (view: PageView) => void;
  fromCity: string;
  setFromCity: (city: string) => void;
  toCity: string;
  setToCity: (city: string) => void;
  travelDate: string;
  setTravelDate: (date: string) => void;
  returnDate: string;
  setReturnDate: (date: string) => void;
  travelMode: TravelMode;
  setTravelMode: (mode: TravelMode) => void;
  searchTravel: () => void;
  allTravelOptions: TravelOption[];
  filteredTravelOptions: TravelOption[];
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  selectedOption: TravelOption | null;
  setSelectedOption: (option: TravelOption | null) => void;
  selectedSeats: Seat[];
  toggleSeatSelection: (seat: Seat) => void;
  clearSelectedSeats: () => void;
  selectedCoach: string;
  setSelectedCoach: (coach: string) => void;
  activeBooking: Booking | null;
  setActiveBooking: (booking: Booking | null) => void;
  bookings: Booking[];
  createBooking: (passengers: PassengerInfo[], couponCode?: string) => Booking;
  cancelBooking: (bookingId: string) => void;
  updatePickupDetails: (bookingId: string, pickup: Partial<PickupInfo>) => void;
  travelGroups: TravelGroup[];
  joinTravelGroup: (groupId: string) => void;
  sendGroupMessage: (groupId: string, text: string, senderName: string, avatar: string) => void;
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
  startSeatSelection: (option: TravelOption) => void;
}

const initialFilters: FilterState = {
  mode: 'all',
  maxPrice: 3500,
  departureTime: 'all',
  sortBy: 'price_asc',
  operatorType: 'all'
};

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export const TravelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [fromCity, setFromCity] = useState<string>('Bengaluru');
  const [toCity, setToCity] = useState<string>('Kochi');
  const [travelDate, setTravelDate] = useState<string>('2026-09-04');
  const [returnDate, setReturnDate] = useState<string>('');
  const [travelMode, setTravelMode] = useState<TravelMode>('all');
  
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [allTravelOptions] = useState<TravelOption[]>(MOCK_TRAVEL_OPTIONS);
  const [selectedOption, setSelectedOption] = useState<TravelOption | null>(MOCK_TRAVEL_OPTIONS[0]);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [selectedCoach, setSelectedCoach] = useState<string>('3A');
  const [activeBooking, setActiveBooking] = useState<Booking | null>(null);

  // Persistent Bookings
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('onam_bookings');
    return saved ? JSON.parse(saved) : MOCK_USER_INITIAL_BOOKINGS;
  });

  // Persistent Travel Groups
  const [travelGroups, setTravelGroups] = useState<TravelGroup[]>(() => {
    const saved = localStorage.getItem('onam_travel_groups');
    return saved ? JSON.parse(saved) : MOCK_TRAVEL_GROUPS;
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    localStorage.setItem('onam_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('onam_travel_groups', JSON.stringify(travelGroups));
  }, [travelGroups]);

  // Window scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const searchTravel = () => {
    setFilters((prev) => ({
      ...prev,
      mode: travelMode
    }));
    setCurrentView('search');
    showToast('Journeys Found', `Displaying available travel options from ${fromCity} to ${toCity}`, 'success');
  };

  const startSeatSelection = (option: TravelOption) => {
    setSelectedOption(option);
    setSelectedSeats([]);
    if (option.mode === 'train' && option.coaches && option.coaches.length > 0) {
      setSelectedCoach(option.coaches[0].code);
    }
    setCurrentView('seat-selection');
  };

  const toggleSeatSelection = (seat: Seat) => {
    if (seat.isBooked) return;
    const exists = selectedSeats.some((s) => s.id === seat.id);
    if (exists) {
      setSelectedSeats((prev) => prev.filter((s) => s.id !== seat.id));
    } else {
      if (selectedSeats.length >= 6) {
        showToast('Seat Limit', 'You can select up to 6 seats per booking', 'warning');
        return;
      }
      setSelectedSeats((prev) => [...prev, seat]);
    }
  };

  const clearSelectedSeats = () => {
    setSelectedSeats([]);
  };

  const createBooking = (passengers: PassengerInfo[], couponCode?: string): Booking => {
    if (!selectedOption || selectedSeats.length === 0) {
      throw new Error('No option or seats selected');
    }

    const baseAmount = selectedSeats.reduce((sum, s) => sum + s.price, 0);
    let discount = 0;
    if (couponCode?.trim().toUpperCase() === 'ONAM2026') {
      discount = Math.min(300, Math.round(baseAmount * 0.15));
    } else if (couponCode?.trim().toUpperCase() === 'POOKALAM') {
      discount = 200;
    }

    const taxes = Math.round((baseAmount - discount) * 0.05);
    const totalAmount = baseAmount - discount + taxes;
    const pnr = 'ONM' + Math.floor(100000 + Math.random() * 900000);
    const bookingId = 'BK-ONAM-' + Math.floor(10000 + Math.random() * 90000);

    const newBooking: Booking = {
      id: bookingId,
      pnr,
      travelOption: selectedOption,
      travelDate: travelDate || '2026-09-04',
      returnDate: returnDate || undefined,
      selectedSeats,
      passengerDetails: passengers,
      baseAmount,
      discount,
      taxes,
      totalAmount,
      couponApplied: couponCode || undefined,
      bookingDate: new Date().toISOString().split('T')[0],
      status: 'confirmed',
      pickupInfo: {
        id: 'PK-' + Math.floor(100 + Math.random() * 900),
        bookingId,
        location: `${selectedOption.toCity} City Center`,
        dropStation: selectedOption.toStation,
        arrivalTime: selectedOption.arrivalTime,
        pickupTime: selectedOption.arrivalTime,
        contactPerson: passengers[0]?.name || 'Family Contact',
        phone: passengers[0]?.phone || '+91 98765 43210',
        status: 'waiting',
        distanceKm: 5.4,
        notes: 'Arriving at main platform bay.'
      }
    };

    setBookings((prev) => [newBooking, ...prev]);
    setActiveBooking(newBooking);
    setSelectedSeats([]);
    setCurrentView('booking-confirmation');
    showToast('Booking Confirmed! 🎉', `PNR ${pnr} has been generated. Happy Onam!`, 'success');
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' as const } : b))
    );
    showToast('Booking Cancelled', `Booking ${bookingId} has been cancelled successfully. Refund initiated.`, 'info');
  };

  const updatePickupDetails = (bookingId: string, pickup: Partial<PickupInfo>) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const currentPickup = b.pickupInfo || {
            id: 'PK-' + Date.now(),
            bookingId,
            location: '',
            dropStation: b.travelOption.toStation,
            arrivalTime: b.travelOption.arrivalTime,
            pickupTime: b.travelOption.arrivalTime,
            contactPerson: '',
            phone: '',
            status: 'confirmed' as PickupStatus
          };
          return {
            ...b,
            pickupInfo: { ...currentPickup, ...pickup }
          };
        }
        return b;
      })
    );
    showToast('Pickup Updated', 'Pickup coordination details updated and synced!', 'success');
  };

  const joinTravelGroup = (groupId: string) => {
    setTravelGroups((prev) =>
      prev.map((grp) => {
        if (grp.id === groupId) {
          const alreadyJoined = grp.isJoined;
          const newStatus = !alreadyJoined;
          return {
            ...grp,
            isJoined: newStatus,
            membersCount: newStatus ? grp.membersCount + 1 : grp.membersCount - 1
          };
        }
        return grp;
      })
    );
    showToast('Travel Together', 'Group status updated! You can now participate in route coordination.', 'success');
  };

  const sendGroupMessage = (groupId: string, text: string, senderName: string, avatar: string) => {
    const newMessage = {
      id: 'msg-' + Date.now(),
      senderName,
      senderAvatar: avatar,
      time: 'Just now',
      text
    };

    setTravelGroups((prev) =>
      prev.map((grp) => {
        if (grp.id === groupId) {
          return {
            ...grp,
            messages: [...grp.messages, newMessage]
          };
        }
        return grp;
      })
    );
  };

  // Compute filtered options
  const filteredTravelOptions = allTravelOptions.filter((option) => {
    // Mode filter
    if (filters.mode !== 'all' && option.mode !== filters.mode) {
      return false;
    }

    // Price filter
    if (option.basePrice > filters.maxPrice) {
      return false;
    }

    // Departure time filter
    if (filters.departureTime !== 'all') {
      const hour = parseInt(option.departureTime.split(':')[0], 10);
      if (filters.departureTime === 'morning' && !(hour >= 5 && hour < 12)) return false;
      if (filters.departureTime === 'afternoon' && !(hour >= 12 && hour < 17)) return false;
      if (filters.departureTime === 'evening' && !(hour >= 17 && hour < 21)) return false;
      if (filters.departureTime === 'night' && !(hour >= 21 || hour < 5)) return false;
    }

    return true;
  }).sort((a, b) => {
    if (filters.sortBy === 'price_asc') return a.basePrice - b.basePrice;
    if (filters.sortBy === 'duration_asc') return a.durationMinutes - b.durationMinutes;
    if (filters.sortBy === 'departure_asc') return a.departureTime.localeCompare(b.departureTime);
    if (filters.sortBy === 'rating_desc') return b.rating - a.rating;
    return 0;
  });

  return (
    <TravelContext.Provider
      value={{
        currentView,
        setCurrentView,
        fromCity,
        setFromCity,
        toCity,
        setToCity,
        travelDate,
        setTravelDate,
        returnDate,
        setReturnDate,
        travelMode,
        setTravelMode,
        searchTravel,
        allTravelOptions,
        filteredTravelOptions,
        filters,
        setFilters,
        resetFilters,
        selectedOption,
        setSelectedOption,
        selectedSeats,
        toggleSeatSelection,
        clearSelectedSeats,
        selectedCoach,
        setSelectedCoach,
        activeBooking,
        setActiveBooking,
        bookings,
        createBooking,
        cancelBooking,
        updatePickupDetails,
        travelGroups,
        joinTravelGroup,
        sendGroupMessage,
        toasts,
        showToast,
        removeToast,
        startSeatSelection,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => {
  const context = useContext(TravelContext);
  if (!context) throw new Error('useTravel must be used within a TravelProvider');
  return context;
};
