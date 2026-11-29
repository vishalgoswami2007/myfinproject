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

export default function HomePage() {
  // useEffect(() => {
  //   window.scrollTo(0, 0);
  // }, [pathname]);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <MarketPulse />
      <Blog />
      <Footer />
      <CookieBanner />
    </main>
  );
}