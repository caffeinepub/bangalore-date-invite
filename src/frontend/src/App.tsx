import { useState } from 'react';
import { HeroSection } from './components/sections/HeroSection';
import { ItinerarySection } from './components/sections/ItinerarySection';
import { DecisionSection } from './components/sections/DecisionSection';
import { ConfirmationSection } from './components/sections/ConfirmationSection';
import { InviteLayout } from './components/InviteLayout';

function App() {
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    // Smooth scroll to top when confirmed
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <InviteLayout>
      {!confirmed ? (
        <>
          <HeroSection />
          <ItinerarySection />
          <DecisionSection onConfirm={handleConfirm} />
        </>
      ) : (
        <ConfirmationSection />
      )}
    </InviteLayout>
  );
}

export default App;
