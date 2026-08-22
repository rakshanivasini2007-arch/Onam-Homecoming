import { TravelOption, TravelGroup, Booking } from '../types/travel';

export const POPULAR_CITIES = [
  { id: 'blr', name: 'Bengaluru', state: 'Karnataka', type: 'origin' },
  { id: 'chn', name: 'Chennai', state: 'Tamil Nadu', type: 'origin' },
  { id: 'hyd', name: 'Hyderabad', state: 'Telangana', type: 'origin' },
  { id: 'mum', name: 'Mumbai', state: 'Maharashtra', type: 'origin' },
  { id: 'del', name: 'Delhi', state: 'Delhi', type: 'origin' },
  { id: 'cok', name: 'Kochi (Ernakulam)', state: 'Kerala', type: 'destination' },
  { id: 'tvm', name: 'Thiruvananthapuram', state: 'Kerala', type: 'destination' },
  { id: 'clt', name: 'Kozhikode', state: 'Kerala', type: 'destination' },
  { id: 'tcr', name: 'Thrissur', state: 'Kerala', type: 'destination' },
  { id: 'kty', name: 'Kottayam', state: 'Kerala', type: 'destination' },
  { id: 'plk', name: 'Palakkad', state: 'Kerala', type: 'destination' },
  { id: 'cnr', name: 'Kannur', state: 'Kerala', type: 'destination' },
  { id: 'alp', name: 'Alappuzha', state: 'Kerala', type: 'destination' }
];

export const POPULAR_ROUTES = [
  {
    id: 'r1',
    from: 'Bengaluru',
    to: 'Kochi',
    tag: 'Highest Demand',
    busesCount: 42,
    trainsCount: 8,
    startingPrice: 1199,
    avgDuration: '9h 30m',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'r2',
    from: 'Chennai',
    to: 'Thiruvananthapuram',
    tag: 'Onam Special',
    busesCount: 36,
    trainsCount: 6,
    startingPrice: 1250,
    avgDuration: '12h 15m',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'r3',
    from: 'Bengaluru',
    to: 'Kozhikode',
    tag: 'Scenic Ghats',
    busesCount: 28,
    trainsCount: 5,
    startingPrice: 950,
    avgDuration: '7h 45m',
    image: 'https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'r4',
    from: 'Hyderabad',
    to: 'Thrissur',
    tag: 'Cultural Hub',
    busesCount: 18,
    trainsCount: 4,
    startingPrice: 1450,
    avgDuration: '14h 20m',
    image: 'https://images.unsplash.com/photo-1609766418204-94aae0ecfddc?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'r5',
    from: 'Mumbai',
    to: 'Kochi',
    tag: 'Coastal Route',
    busesCount: 14,
    trainsCount: 7,
    startingPrice: 1850,
    avgDuration: '22h 10m',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'r6',
    from: 'Delhi',
    to: 'Thiruvananthapuram',
    tag: 'Kerala Express',
    busesCount: 0,
    trainsCount: 5,
    startingPrice: 2450,
    avgDuration: '42h 00m',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_TRAVEL_OPTIONS: TravelOption[] = [
  {
    id: 'tr-01',
    provider: 'KSRTC SWIFT Gajaraj',
    mode: 'bus',
    busType: 'Multi-Axle Volvo AC Sleeper (2+1)',
    fromCity: 'Bengaluru',
    fromStation: 'Madiwala / Majestic',
    toCity: 'Kochi',
    toStation: 'Vytilla Mobility Hub',
    departureTime: '20:45',
    arrivalTime: '06:30',
    duration: '9h 45m',
    durationMinutes: 585,
    availableSeats: 8,
    totalSeats: 36,
    basePrice: 1450,
    rating: 4.8,
    reviewsCount: 642,
    amenities: ['Individual Screen', 'Charging Port', 'AC Blanket', 'Live Tracking', 'Water Bottle', 'Snack Box'],
    stops: [
      { station: 'Madiwala (BLR)', time: '20:45', isMajor: true },
      { station: 'Electronic City', time: '21:15', isMajor: false },
      { station: 'Hosur Toll', time: '21:45', isMajor: false },
      { station: 'Salem Bypass', time: '01:30', isMajor: true },
      { station: 'Palakkad KSRTC', time: '04:15', isMajor: true },
      { station: 'Thrissur KSRTC', time: '05:20', isMajor: true },
      { station: 'Aluva Flyover', time: '06:05', isMajor: false },
      { station: 'Vytilla Hub (Kochi)', time: '06:30', isMajor: true }
    ],
    isDirect: true,
    tag: 'KSRTC Official Special'
  },
  {
    id: 'tr-02',
    provider: 'Southern Railways',
    mode: 'train',
    trainNumber: '20631 / 20632',
    trainType: 'Vande Bharat Express (Fastest)',
    fromCity: 'Bengaluru',
    fromStation: 'KSR Bengaluru (SBC)',
    toCity: 'Kochi',
    toStation: 'Ernakulam Junction (ERS)',
    departureTime: '05:40',
    arrivalTime: '13:50',
    duration: '8h 10m',
    durationMinutes: 490,
    availableSeats: 14,
    totalSeats: 78,
    basePrice: 1680,
    rating: 4.9,
    reviewsCount: 1420,
    coaches: [
      { code: 'EC', name: 'Executive Chair (EC)', price: 2850, available: 4 },
      { code: 'CC', name: 'AC Chair Car (CC)', price: 1680, available: 10 }
    ],
    amenities: ['Hot Onam Festive Meal', '180° Rotating Seats', 'High Speed', 'Onboard Infotainment', 'CCTV Security'],
    stops: [
      { station: 'KSR Bengaluru', time: '05:40', isMajor: true },
      { station: 'Hosur', time: '06:25', isMajor: false },
      { station: 'Salem Jn', time: '08:15', isMajor: true },
      { station: 'Erode Jn', time: '09:05', isMajor: true },
      { station: 'Tiruppur', time: '09:45', isMajor: false },
      { station: 'Coimbatore Jn', time: '10:35', isMajor: true },
      { station: 'Palakkad Jn', time: '11:30', isMajor: true },
      { station: 'Thrissur', time: '12:28', isMajor: true },
      { station: 'Ernakulam Jn (ERS)', time: '13:50', isMajor: true }
    ],
    isDirect: true,
    tag: 'Fastest Journey'
  },
  {
    id: 'tr-03',
    provider: 'Kallada Travels G4',
    mode: 'bus',
    busType: 'Scania Metrolink AC Sleeper (2+1)',
    fromCity: 'Bengaluru',
    fromStation: 'Kalashipalyam / Silk Board',
    toCity: 'Kochi',
    toStation: 'Edappally Toll / Vytilla',
    departureTime: '21:30',
    arrivalTime: '07:15',
    duration: '9h 45m',
    durationMinutes: 585,
    availableSeats: 12,
    totalSeats: 32,
    basePrice: 1390,
    rating: 4.6,
    reviewsCount: 428,
    amenities: ['Bed Sheet & Blanket', 'USB Quick Charging', 'Movie Player', 'Emergency SOS', 'Reading Lamp'],
    stops: [
      { station: 'Silk Board (BLR)', time: '21:30', isMajor: true },
      { station: 'Electronic City', time: '21:55', isMajor: false },
      { station: 'Coimbatore Bypass', time: '03:10', isMajor: true },
      { station: 'Palakkad Chandranagar', time: '04:30', isMajor: true },
      { station: 'Thrissur Kuriachira', time: '05:45', isMajor: true },
      { station: 'Kochi Edappally', time: '07:00', isMajor: true },
      { station: 'Vytilla Mobility Hub', time: '07:15', isMajor: true }
    ],
    isDirect: true,
    tag: 'Popular Overnight'
  },
  {
    id: 'tr-04',
    provider: 'Indian Railways',
    mode: 'train',
    trainNumber: '16526',
    trainType: 'Island Express (Overnight AC)',
    fromCity: 'Bengaluru',
    fromStation: 'KSR Bengaluru (SBC)',
    toCity: 'Kochi',
    toStation: 'Ernakulam Town (ERN)',
    departureTime: '20:10',
    arrivalTime: '07:45',
    duration: '11h 35m',
    durationMinutes: 695,
    availableSeats: 22,
    totalSeats: 140,
    basePrice: 1040,
    rating: 4.5,
    reviewsCount: 980,
    coaches: [
      { code: '1A', name: 'First AC (1A)', price: 2350, available: 2 },
      { code: '2A', name: '2 Tier AC (2A)', price: 1420, available: 6 },
      { code: '3A', name: '3 Tier AC (3A)', price: 1040, available: 14 },
      { code: 'SL', name: 'Sleeper Class (SL)', price: 420, available: 0 }
    ],
    amenities: ['Pillow & Fresh Bedroll', 'Night Reading Lamp', 'Clean Toilets', 'Pantry Onboard'],
    stops: [
      { station: 'KSR Bengaluru (SBC)', time: '20:10', isMajor: true },
      { station: 'Bengaluru Cantt', time: '20:22', isMajor: false },
      { station: 'Krishnarajapuram', time: '20:40', isMajor: false },
      { station: 'Bangarapet', time: '21:30', isMajor: false },
      { station: 'Salem Jn', time: '00:40', isMajor: true },
      { station: 'Erode Jn', time: '01:50', isMajor: true },
      { station: 'Palakkad Jn', time: '04:55', isMajor: true },
      { station: 'Thrissur', time: '06:18', isMajor: true },
      { station: 'Aluva', time: '07:15', isMajor: false },
      { station: 'Ernakulam Town (ERN)', time: '07:45', isMajor: true }
    ],
    isDirect: true,
    tag: 'Budget Friendly'
  },
  {
    id: 'tr-05',
    provider: 'Greenline Travels Onam Special',
    mode: 'bus',
    busType: 'BharatBenz Premium Sleeper 2+1',
    fromCity: 'Bengaluru',
    fromStation: 'Indiranagar / Koramangala',
    toCity: 'Kozhikode',
    toStation: 'Kozhikode KSRTC / Mavoor Rd',
    departureTime: '22:15',
    arrivalTime: '06:00',
    duration: '7h 45m',
    durationMinutes: 465,
    availableSeats: 6,
    totalSeats: 30,
    basePrice: 1150,
    rating: 4.7,
    reviewsCount: 310,
    amenities: ['Ergonomic Cushions', 'Bottled Mineral Water', 'Live GPS Tracking', 'WIFI 5G', 'Emergency Kit'],
    stops: [
      { station: 'Indiranagar (BLR)', time: '22:15', isMajor: true },
      { station: 'Kengeri Satellite', time: '23:10', isMajor: false },
      { station: 'Mysuru Ring Road', time: '01:30', isMajor: true },
      { station: 'Gundlupet', time: '02:45', isMajor: false },
      { station: 'Sulthan Bathery', time: '04:10', isMajor: true },
      { station: 'Kalpetta (Wayanad)', time: '04:45', isMajor: true },
      { station: 'Thamarassery Churam', time: '05:30', isMajor: false },
      { station: 'Kozhikode (Mavoor Rd)', time: '06:00', isMajor: true }
    ],
    isDirect: true,
    tag: 'Wayanad Scenic Route'
  },
  {
    id: 'tr-06',
    provider: 'Kerala RTC Swift Airavat',
    mode: 'bus',
    busType: 'Super Fast Multi-Axle AC Sleeper',
    fromCity: 'Chennai',
    fromStation: 'Koyambedu CMBT / Guindy',
    toCity: 'Thiruvananthapuram',
    toStation: 'Thampanoor Central',
    departureTime: '18:30',
    arrivalTime: '07:15',
    duration: '12h 45m',
    durationMinutes: 765,
    availableSeats: 16,
    totalSeats: 36,
    basePrice: 1550,
    rating: 4.8,
    reviewsCount: 520,
    amenities: ['Individual Screen', 'Fast USB Port', 'KSRTC Welcome Drink', 'Pillow & Blanket'],
    stops: [
      { station: 'CMBT Koyambedu', time: '18:30', isMajor: true },
      { station: 'Tambaram', time: '19:15', isMajor: false },
      { station: 'Villupuram Jn', time: '21:30', isMajor: true },
      { station: 'Madurai Ring Road', time: '01:45', isMajor: true },
      { station: 'Tirunelveli Bypass', time: '03:50', isMajor: true },
      { station: 'Nagercoil Toll', time: '05:30', isMajor: true },
      { station: 'Neyyattinkara', time: '06:30', isMajor: false },
      { station: 'Thampanoor (TVM)', time: '07:15', isMajor: true }
    ],
    isDirect: true,
    tag: 'Festival Special'
  }
];

export const MOCK_TRAVEL_GROUPS: TravelGroup[] = [
  {
    id: 'grp-1',
    routeTitle: 'Bengaluru ➔ Kochi (Onam Eve Express)',
    fromCity: 'Bengaluru',
    toCity: 'Kochi',
    date: 'Sep 04, 2026',
    travelMode: 'bus',
    departureTime: '20:45 PM',
    membersCount: 7,
    maxMembers: 12,
    meetingPoint: 'Madiwala St. Johns Hospital Gate 2',
    description: 'We are travelling on KSRTC Swift AC Sleeper. Planning to pool shared taxi from Vytilla Hub to Kakkanad / Tripunithura in morning!',
    isJoined: false,
    members: [
      { id: 'u1', name: 'Vishnu Nair', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80', hometown: 'Tripunithura, Kochi', isHost: true },
      { id: 'u2', name: 'Anjali Menon', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', hometown: 'Kakkanad, Kochi' },
      { id: 'u3', name: 'Rahul Varma', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80', hometown: 'Aluva' },
      { id: 'u4', name: 'Sneha Mohan', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', hometown: 'Edappally' }
    ],
    messages: [
      { id: 'm1', senderName: 'Vishnu Nair', senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80', time: '10:15 AM', text: 'Namaskaram everyone! Meetup at Madiwala around 8:15 PM so we can grab Kerala chai before boarding!' },
      { id: 'm2', senderName: 'Anjali Menon', senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', time: '10:45 AM', text: 'Sounds great! I also have 2 luggage bags, so sharing a cab from Vytilla is super helpful.' }
    ]
  },
  {
    id: 'grp-2',
    routeTitle: 'Bengaluru ➔ Kozhikode (Wayanad Churam Riders)',
    fromCity: 'Bengaluru',
    toCity: 'Kozhikode',
    date: 'Sep 05, 2026',
    travelMode: 'bus',
    departureTime: '22:15 PM',
    membersCount: 5,
    maxMembers: 10,
    meetingPoint: 'Indiranagar CMH Road Metro Station',
    description: 'Heading back home for Uthrada Paachil! Bringing fresh homemade snacks. Grouping for auto/cab ride to Calicut Beach/Mavoor Rd.',
    isJoined: false,
    members: [
      { id: 'u5', name: 'Gautham K', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', hometown: 'Mavoor, Kozhikode', isHost: true },
      { id: 'u6', name: 'Devika Raj', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80', hometown: 'Koyilandy' }
    ],
    messages: [
      { id: 'm3', senderName: 'Gautham K', senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', time: 'Yesterday', text: 'Traffic via Mysore road might be high near Mandya toll, let us stay connected on live tracking!' }
    ]
  },
  {
    id: 'grp-3',
    routeTitle: 'Chennai ➔ Thiruvananthapuram (Vande Bharat Gang)',
    fromCity: 'Chennai',
    toCity: 'Thiruvananthapuram',
    date: 'Sep 04, 2026',
    travelMode: 'train',
    departureTime: '06:00 AM',
    membersCount: 8,
    maxMembers: 15,
    meetingPoint: 'Chennai Central Clock Tower Platform 1',
    description: 'Morning Vande Bharat train group. Let us coordinate platform assembly, share Onam card games during travel and arrange station pickups.',
    isJoined: false,
    members: [
      { id: 'u7', name: 'Arun Pillai', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', hometown: 'Kazhakkoottam, TVM', isHost: true },
      { id: 'u8', name: 'Meera Kurup', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', hometown: 'Kowdiar, TVM' }
    ],
    messages: [
      { id: 'm4', senderName: 'Arun Pillai', senderAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', time: '2 hours ago', text: 'Hey guys! Anyone got Coach C4? We can swap window seats if needed!' }
    ]
  }
];

export const MOCK_USER_INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'BK-ONAM-84920',
    pnr: 'ONM784920',
    travelOption: MOCK_TRAVEL_OPTIONS[0],
    travelDate: '2026-09-04',
    selectedSeats: [
      { id: 'U3', number: 'U3', deck: 'upper', type: 'sleeper', price: 1450, isBooked: true },
      { id: 'U4', number: 'U4', deck: 'upper', type: 'sleeper', price: 1450, isBooked: true }
    ],
    passengerDetails: [
      { name: 'Naveen Chandran', age: 28, gender: 'male', phone: '+91 98471 23456', email: 'naveen.c@example.com' },
      { name: 'Aparna Nair', age: 26, gender: 'female', phone: '+91 98471 23457', email: 'aparna.n@example.com' }
    ],
    baseAmount: 2900,
    discount: 200,
    taxes: 145,
    totalAmount: 2845,
    couponApplied: 'ONAM2026',
    bookingDate: '2026-08-20',
    status: 'confirmed',
    pickupInfo: {
      id: 'PK-991',
      bookingId: 'BK-ONAM-84920',
      location: 'Tripunithura Statue Junction',
      dropStation: 'Vytilla Mobility Hub',
      arrivalTime: '06:30 AM',
      pickupTime: '06:45 AM',
      contactPerson: 'Haridasan (Father)',
      phone: '+91 94470 12389',
      vehicleNumber: 'KL 07 CC 4590 (Swift)',
      status: 'confirmed',
      notes: 'Waiting near Pillar 14 at Vytilla Hub auto bay',
      distanceKm: 6.2
    }
  }
];

export const SMART_RECOMMENDATIONS = [
  {
    id: 'rec-1',
    badge: '🏆 Best Value & Comfort',
    title: 'Overnight AC Sleeper — Bengaluru to Kochi',
    provider: 'KSRTC SWIFT Gajaraj',
    departure: '20:45 PM',
    arrival: '06:30 AM (Next Day)',
    duration: '9h 45m',
    price: '₹1,450',
    tagline: 'Sleep smoothly and wake up at Vytilla in time for morning tea with family!',
    reasons: [
      'Zero hotel overhead with overnight transit',
      'Comfortable 2+1 pneumatic suspension sleeper berths',
      'Reliable Onam festival schedule with KSRTC live GPS'
    ],
    travelOptionId: 'tr-01'
  },
  {
    id: 'rec-2',
    badge: '⚡ Fastest Journey',
    title: 'Vande Bharat Express — Bengaluru to Ernakulam',
    provider: 'Southern Railways (Train 20631)',
    departure: '05:40 AM',
    arrival: '13:50 PM (Same Day)',
    duration: '8h 10m',
    price: '₹1,680',
    tagline: 'Reach home for a warm afternoon lunch and Pookalam prep!',
    reasons: [
      'Fastest transit time under 8.5 hours',
      'Includes celebratory Kerala Onam onboard catering',
      'Punctual arrival with panoramic Western Ghats views'
    ],
    travelOptionId: 'tr-02'
  },
  {
    id: 'rec-3',
    badge: '🌿 Scenic Sunset Route',
    title: 'Wayanad Churam Express — Bengaluru to Kozhikode',
    provider: 'Greenline Travels Onam Special',
    departure: '22:15 PM',
    arrival: '06:00 AM',
    duration: '7h 45m',
    price: '₹1,150',
    tagline: 'Witness morning mist in the Ghats before reaching Calicut for famous Halwa & Biryani!',
    reasons: [
      'Direct highway corridor with minimal halts',
      'Individual USB-C fast charging on every berth',
      'Complimentary Onam sweet box'
    ],
    travelOptionId: 'tr-05'
  }
];

export const FESTIVAL_STORIES = [
  {
    title: 'The Irreplaceable Taste of Onasadya',
    subtitle: '26 delicacies served on a fresh plantain leaf',
    desc: 'From hot Sarkara Varatti and banana chips to four varieties of Payasam, nothing compares to tasting home-cooked Sadya with grandparents, parents, and siblings gathered around.',
    tag: 'Culinary Heritage',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Pookalam: A Tapestry of Blossoms',
    subtitle: 'Early morning flower hunts & courtyard designs',
    desc: 'Waking up at dawn to pluck Thumba, Chethi, and Shankhupushpam flowers to create intricate floral carpets welcoming King Mahabali home.',
    tag: 'Tradition',
    image: 'https://images.unsplash.com/photo-1567306301408-9b74779a11af?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Vallamkali & Pulikali Festivities',
    subtitle: 'The rhythmic roar of snake boats on the backwaters',
    desc: 'The thunderous rhythm of Vanchipattu songs echoing across Punnamada Lake, accompanied by vibrant tiger dances and festive processions.',
    tag: 'Celebration',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'
  }
];

export const TESTIMONIALS = [
  {
    name: 'Gokul Krishna',
    role: 'Software Engineer, Bengaluru',
    quote: 'Booking a bus to Palakkad during Onam used to be a nightmare with surging prices and no seat certainty. Onam Homecoming made it completely hassle-free, and the WhatsApp pickup link sent directly to my dad gave my parents total peace of mind!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    route: 'Bengaluru ➔ Palakkad'
  },
  {
    name: 'Reshma Pillai',
    role: 'Product Designer, Chennai',
    quote: 'The “Travel Together” feature is pure genius! I connected with three other Malayalees on the same Vande Bharat train from Chennai Central. We shared Onam memories, played cards, and split an auto from Trivandrum Central.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    route: 'Chennai ➔ Thiruvananthapuram'
  },
  {
    name: 'Fahad Mohammed',
    role: 'Financial Analyst, Hyderabad',
    quote: 'The interface is stunning! The warm Kasavu gold and green colors truly give you that nostalgic feeling of going home. The live countdown to Thiruvonam made me count down the hours to board my sleeper bus!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    route: 'Hyderabad ➔ Kozhikode'
  }
];
