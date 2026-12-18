import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import WhyUsSection from '@/components/WhyUsSection';
import PortfolioSection from '@/components/PortfolioSection';
import SocialProofSection from '@/components/SocialProofSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import AboutSection from '@/components/AboutSection';
import FeaturedProductSection from '@/components/FeaturedProductSection';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HeroSection />
        <FeaturedProductSection />
        <ServicesSection />
        <WhyUsSection />
        <PortfolioSection />
        <SocialProofSection />
        <AboutSection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
