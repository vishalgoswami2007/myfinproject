// src/pages/AboutPage.tsx

import Navbar from "../components/Navbar";
import AboutRoadmap from "../components/AboutRoadmap"; 
import Footer from "../components/Footer";
import SEO from "../components/SEO";

export default function AboutPage() {
  return (
    <>
      <SEO 
        title="Vishal Capitals | Institutional Financial Analytics & Risk Management"
        description="Vishal Goswami - Financial Analyst & Market Risk Strategist. Offering quantitative risk modeling, trading strategy backtesting, and financial analytics for global fintech and prop desks."
      />
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="pt-20">
        <AboutRoadmap /> 
      </div>
      <Footer />
    </div>
     </>
  );
}