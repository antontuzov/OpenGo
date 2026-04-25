import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ButterflyShowcase from './components/ButterflyShowcase';
import FeaturesGrid from './components/FeaturesGrid';
import HowItWorks from './components/HowItWorks';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import FlyingButterflies from './components/FlyingButterflies';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-dark-bg text-white relative">
        <ParticleBackground />
        <FlyingButterflies />
        <Navbar />
        <main className="relative z-10">
          <HeroSection />
          <ButterflyShowcase />
          <FeaturesGrid />
          <HowItWorks />
          <CTASection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
