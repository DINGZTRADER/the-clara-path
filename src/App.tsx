import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { HowItWorks } from './components/HowItWorks';
import { DirectorySearch } from './components/DirectorySearch';
import { LocalAuthorities } from './components/LocalAuthorities';
import { Testimonial } from './components/Testimonial';
import { Footer } from './components/Footer';
import { BookingWizard } from './components/BookingWizard';
import { ConversationKit } from './components/ConversationKit';
import { HeartHandshake } from 'lucide-react';

export function App() {
  const currentLogo = 'monogram' as const;
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [directoryQuery, setDirectoryQuery] = useState('');
  const [accessibility, setAccessibility] = useState({
    highContrast: false,
    dyslexiaFont: false,
    fontSize: 'normal' as 'normal' | 'lg' | 'xl'
  });

  // Apply accessibility classes dynamically
  useEffect(() => {
    if (accessibility.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }

    if (accessibility.dyslexiaFont) {
      document.body.classList.add('dyslexia-font');
    } else {
      document.body.classList.remove('dyslexia-font');
    }

    document.body.classList.remove('font-lg', 'font-xl');
    if (accessibility.fontSize === 'lg') document.body.classList.add('font-lg');
    if (accessibility.fontSize === 'xl') document.body.classList.add('font-xl');
  }, [accessibility]);

  return (
    <div id="top" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        currentLogo={currentLogo}
        accessibilitySettings={accessibility}
        onUpdateAccessibility={setAccessibility}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <main style={{ flex: 1 }}>
        <Hero
          onOpenBooking={() => setIsBookingOpen(true)}
          onSearchDirectory={setDirectoryQuery}
        />
        <Services />
        <HowItWorks onOpenBooking={() => setIsBookingOpen(true)} />
        <ConversationKit />
        <DirectorySearch query={directoryQuery} onQueryChange={setDirectoryQuery} />
        <LocalAuthorities />
        <Testimonial />
      </main>

      <Footer currentLogo={currentLogo} />

      <button className="cara-guide-launcher" type="button" onClick={() => setIsBookingOpen(true)} aria-label="Open Clara Guide">
        <HeartHandshake aria-hidden="true" />
        <span><strong>Need help finding a starting point?</strong><small>Open Clara Guide</small></span>
      </button>

      <BookingWizard
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
}

export default App;
