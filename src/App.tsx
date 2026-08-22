import React, { useState } from 'react';
import { TravelProvider, useTravel } from './context/TravelContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/Toast';
import { AuthModal } from './components/common/AuthModal';
import { SadyaGuideModal } from './components/common/SadyaGuideModal';
import { AudioAmbiencePlayer } from './components/common/AudioAmbiencePlayer';

// Views
import { HeroSection } from './components/home/HeroSection';
import { HowItWorks } from './components/home/HowItWorks';
import { SmartRecommendations } from './components/home/SmartRecommendations';
import { PopularRoutes } from './components/home/PopularRoutes';
import { FestivalStory } from './components/home/FestivalStory';
import { Testimonials } from './components/home/Testimonials';

import { TravelSearchView } from './components/search/TravelSearchView';
import { SeatSelectionView } from './components/booking/SeatSelectionView';
import { ConfirmationView } from './components/confirmation/ConfirmationView';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { MyTripsView } from './components/trips/MyTripsView';
import { PickupCoordinationView } from './components/pickup/PickupCoordinationView';
import { TravelTogetherView } from './components/travel-together/TravelTogetherView';
import { ProfileView } from './components/profile/ProfileView';

const MainContent: React.FC = () => {
  const { currentView } = useTravel();
  const [isSadyaGuideOpen, setIsSadyaGuideOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar onOpenSadyaGuide={() => setIsSadyaGuideOpen(true)} />

      <main className="flex-1">
        {currentView === 'home' && (
          <>
            <HeroSection />
            <HowItWorks />
            <SmartRecommendations />
            <PopularRoutes />
            <FestivalStory />
            <Testimonials />
          </>
        )}

        {currentView === 'search' && <TravelSearchView />}
        {currentView === 'seat-selection' && <SeatSelectionView />}
        {currentView === 'booking-confirmation' && <ConfirmationView />}
        {currentView === 'dashboard' && <UserDashboard />}
        {currentView === 'my-trips' && <MyTripsView />}
        {currentView === 'pickup-coordination' && <PickupCoordinationView />}
        {currentView === 'travel-together' && <TravelTogetherView />}
        {currentView === 'profile' && <ProfileView />}
      </main>

      <Footer />
      <AuthModal />
      <SadyaGuideModal
        isOpen={isSadyaGuideOpen}
        onClose={() => setIsSadyaGuideOpen(false)}
      />
      <AudioAmbiencePlayer />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <TravelProvider>
        <MainContent />
      </TravelProvider>
    </AuthProvider>
  );
}
