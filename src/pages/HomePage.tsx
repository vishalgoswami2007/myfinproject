// src/pages/HomePage.tsx


import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import MarketPulse from "../components/MarketPulse";
import Blog from "../components/Blog";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";
import SEO from "../components/SEO";
import ImageGallery from "../components/ImageGallery";

export default function HomePage() {
  // useEffect(() => {
  //   window.scrollTo(0, 0);
  // }, [pathname]);

  return (
    <>
      <SEO 
        title="Vishal Capitals | Institutional Financial Analytics & Risk Management"
        description="Vishal Goswami - Financial Analyst & Market Risk Strategist. Offering quantitative risk modeling, trading strategy backtesting, and financial analytics for global fintech and prop desks."
      />
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <MarketPulse />
      <ImageGallery />
      <Blog />
      <Footer />
      <CookieBanner />
    </main>
    </>
  );
}