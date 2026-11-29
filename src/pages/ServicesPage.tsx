// src/pages/ServicesPage.tsx

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesVisual from "../components/ServicesVisual";
import { detailedServices } from "../lib/data";
import { BarChart3, Code2, ShieldCheck, PenTool, CheckCircle2, ArrowRight } from "lucide-react";
import SEO from "../components/SEO";

const iconMap = {
  chart: BarChart3,
  code: Code2,
  shield: ShieldCheck,
  pen: PenTool,
};

export default function ServicesPage() {
  return (

     <>
      <SEO 
        title="Vishal Capitals | Institutional Financial Analytics & Risk Management"
        description="Vishal Goswami - Financial Analyst & Market Risk Strategist. Offering quantitative risk modeling, trading strategy backtesting, and financial analytics for global fintech and prop desks."
      />
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section with Animation */}
      <div className="relative pt-40 pb-20 overflow-hidden border-b border-border/50 min-h-125 flex items-center">
        
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
          <ServicesVisual />
        </div>

        {/* Text Content (z-10 ensures it's above the canvas) */}
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center w-full">
          <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
            Global Freelance Services
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            Institutional-grade. <br />
            <span className="text-muted">Delivered remotely.</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            I partner with hedge funds, prop desks, and fintech founders across the US, UK, and Europe to build robust analytics, quantitative trading systems, and risk frameworks.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {detailedServices.map((service) => {
            const Icon = iconMap[service.iconType];

            return (
              <div 
                key={service.id} 
                className="bg-[#121418] border border-border rounded-3xl p-10 flex flex-col hover:border-foreground/20 transition-all duration-500 group relative overflow-hidden"
              >
                {/* Subtle Glow on Hover */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Icon & Tag */}
                <div className="flex items-start justify-between mb-8 relative z-10">
                  <div className="w-14 h-14 bg-[#08090B] border border-border rounded-2xl flex items-center justify-center group-hover:border-foreground/50 transition-colors duration-300">
                    <Icon size={24} className="text-foreground" />
                  </div>
                  <span className="text-xs font-semibold tracking-widest text-muted uppercase border border-border/50 px-3 py-1 rounded-full">
                    B2B / Consulting
                  </span>
                </div>

                {/* Title & Tagline */}
                <h2 className="font-serif text-3xl font-bold mb-3 relative z-10">{service.title}</h2>
                <p className="text-sm font-medium text-foreground/60 mb-6 relative z-10">{service.tagline}</p>
                <p className="text-muted leading-relaxed mb-8 grow relative z-10">
                  {service.description}
                </p>

                {/* Deliverables */}
                <div className="mb-8 relative z-10">
                  <h4 className="text-xs font-semibold tracking-widest text-muted uppercase mb-4">
                    Key Deliverables
                  </h4>
                  <ul className="space-y-3">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80">
                        <CheckCircle2 size={16} className="text-muted shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Ideal For */}
                <div className="pt-6 border-t border-border/50 relative z-10">
                  <p className="text-xs text-muted">
                    <span className="font-semibold text-foreground/80">Ideal for:</span> {service.idealFor}
                  </p>
                </div>

                {/* CTA Button */}
                <div className="mt-8 relative z-10">
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-foreground/80 transition-colors"
                  >
                    Discuss this service
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="border-t border-border/50 bg-[#08090B]">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="font-serif text-4xl font-bold mb-6">
            Need something custom?
          </h2>
          <p className="text-muted mb-10 max-w-xl mx-auto">
            Every fund and fintech has a unique data problem. If you don't see exactly what you need, let's discuss a custom scope of work.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-foreground text-background px-8 py-4 rounded-full text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
          >
            Book a Strategy Call →
          </Link>
        </div>
      </div>

      <Footer />
    </div>
     </>
  );
}