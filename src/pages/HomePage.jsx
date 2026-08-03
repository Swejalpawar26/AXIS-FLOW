import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import ProblemSection from '../components/ProblemSection.jsx';
import FeaturesSection from '../components/FeaturesSection.jsx';
import ScreenshotsSection from '../components/ScreenshotsSection.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import ComparisonSection from '../components/ComparisonSection.jsx';
import ReviewsSection from '../components/ReviewsSection.jsx';
import SupportSection from '../components/SupportSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import FinalCta from '../components/FinalCta.jsx';
import Footer from '../components/Footer.jsx';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProblemSection />
      <FeaturesSection />
      <ScreenshotsSection />
      <HowItWorks />
      <ComparisonSection />
      <ReviewsSection />
      <SupportSection />
      <FaqSection />
      <FinalCta />
      <Footer />
    </>
  );
}
