import { useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LookbookSection } from './components/LookbookSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { VisitAndBookSection } from './components/VisitAndBookSection';
import { STUDIO_SERVICES } from './data/studioData';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(STUDIO_SERVICES[0].id);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToBooking = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    const target = document.getElementById('book');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6] text-[#1A1614]">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main className="flex-1">
        <Hero onBookClick={() => scrollToBooking()} />
        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectService={(id) => scrollToBooking(id)}
        />
        <LookbookSection onBookLook={(id) => scrollToBooking(id)} />
        <ReviewsSection />
        <VisitAndBookSection
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />
    </div>
  );
}
