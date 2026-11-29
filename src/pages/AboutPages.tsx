// src/pages/AboutPage.tsx

import Navbar from "../components/Navbar";
import AboutRoadmap from "../components/AboutRoadmap"; 
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-20">
        <AboutRoadmap /> 
      </div>
      <Footer />
    </div>
  );
}