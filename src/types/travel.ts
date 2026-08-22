export type TravelMode = 'all' | 'bus' | 'train';

export interface Seat {
  id: string;
  number: string;
  deck?: 'lower' | 'upper';
  type: 'seater' | 'sleeper' | 'berth';
  berthType?: 'Lower' | 'Middle' | 'Upper' | 'Side Lower' | 'Side Upper' | 'Window' | 'Aisle';
  price: number;
  isBooked: boolean;
  isLadies?: boolean;
  coach?: string;
}

export interface TravelAmenity {
  id: string;
  name: string;
  icon: string;
}

export interface TravelOption {
  id: string;
  provider: string;
  operatorLogo?: string;
  mode: 'bus' | 'train';
  trainNumber?: string;
  busType?: string; // e.g. "KSRTC Swift Multi-Axle AC Sleeper", "Scania Dream Class"
  trainType?: string; // e.g. "Vande Bharat Express", "Superfast Mail/Express"
  fromCity: string;
  fromStation: string;
  toCity: string;
  toStation: string;
  departureTime: string; // "20:30"
  arrivalTime: string;   // "06:45"
  duration: string;      // "10h 15m"
  durationMinutes: number;
  availableSeats: number;
  totalSeats: number;
  basePrice: number;
  rating: number;
  reviewsCount: number;
  coaches?: {
    code: string;
    name: string;
    price: number;
    available: number;
  }[];
  amenities: string[];
  stops: {
    station: string;
    time: string;
    isMajor: boolean;
  }[];
  isDirect: boolean;
  tag?: string; // "Fastest", "Bestseller", "Onam Special", "AC Sleeper"
}

export interface PassengerInfo {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phone: string;
  email: string;
}

export type PickupStatus = 'confirmed' | 'waiting' | 'on_the_way' | 'arrived';

export interface PickupInfo {
  id: string;
  bookingId: string;
  location: string;
  dropStation: string;
  arrivalTime: string;
  pickupTime: string;
  contactPerson: string;
  phone: string;
  vehicleNumber?: string;
  status: PickupStatus;
  notes?: string;
  distanceKm?: number;
}

export interface Booking {
  id: string;
  pnr: string;
  travelOption: TravelOption;
  travelDate: string;
  returnDate?: string;
  selectedSeats: Seat[];
  passengerDetails: PassengerInfo[];
  baseAmount: number;
  discount: number;
  taxes: number;
  totalAmount: number;
  couponApplied?: string;
  bookingDate: string;
  status: 'confirmed' | 'completed' | 'cancelled';
  pickupInfo?: PickupInfo;
}

export interface TravelGroupMember {
  id: string;
  name: string;
  avatar: string;
  hometown: string;
  isHost?: boolean;
}

export interface TravelGroupMessage {
  id: string;
  senderName: string;
  senderAvatar: string;
  time: string;
  text: string;
  isSystem?: boolean;
}

export interface TravelGroup {
  id: string;
  routeTitle: string;
  fromCity: string;
  toCity: string;
  date: string;
  travelMode: 'bus' | 'train';
  departureTime: string;
  membersCount: number;
  maxMembers: number;
  meetingPoint: string;
  description: string;
  members: TravelGroupMember[];
  messages: TravelGroupMessage[];
  isJoined?: boolean;
}

export interface FilterState {
  mode: TravelMode;
  maxPrice: number;
  departureTime: 'all' | 'morning' | 'afternoon' | 'evening' | 'night';
  sortBy: 'price_asc' | 'duration_asc' | 'departure_asc' | 'rating_desc';
  operatorType: 'all' | 'ksrtc' | 'private' | 'railways';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  hometown: string;
  currentCity: string;
  avatar: string;
  dietPreference: string;
  savedPassengers: PassengerInfo[];
}
