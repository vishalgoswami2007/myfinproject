// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import MarketPulse from "./components/MarketPulse";
import Blog from "./components/Blog";
import Footer from "./components/Footer";
import CookieBanner from "./components/CookieBanner";

// Home page — saare sections ek page pe
function HomePage() {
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

// Project "Coming Soon" page (baad me update karega)
function ProjectComingSoon() {
  return (
    <main className="min-h-screen bg-[#08090B] text-[#F5F3EF] flex flex-col items-center justify-center px-6">
      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Coming Soon</h1>
      <p className="text-muted mb-8 text-center max-w-md">
        This case study is currently in development. Check back soon for the full dashboard and architecture.
      </p>
      <a
        href="/"
        className="bg-foreground text-background px-6 py-3 rounded-full text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
      >
        ← Back to Portfolio
      </a>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<ProjectComingSoon />} />
      </Routes>
    </BrowserRouter>
  );
}