import { Navigation, Footer } from '@/components/layout';
import {
  HeroSection,
  PhilosophySection,
  PillarsSection,
  FeaturesSection,
  BetaFormSection,
} from '@/components/sections';

export default function HomePage() {
  return (
    <main className="relative">
      <Navigation />
      <HeroSection />
      <PhilosophySection />
      <PillarsSection />
      <FeaturesSection />
      <BetaFormSection />
      <Footer />
    </main>
  );
}
