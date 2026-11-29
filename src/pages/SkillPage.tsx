// src/pages/SkillsPage.tsx

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesVisual from "../components/ServicesVisual"; // <- Services wala hi visual use karenge
import { detailedSkills } from "../lib/data";
import { Database, TrendingUp, ShieldAlert, Briefcase, ChevronRight, CheckCircle2 } from "lucide-react";
import SEO from "../components/SEO";

const iconMap = {
  data: Database,
  finance: TrendingUp,
  risk: ShieldAlert,
  consulting: Briefcase,
};

export default function SkillsPage() {
  const [activeTab, setActiveTab] = useState(detailedSkills[0].id);
  const activeCategory = detailedSkills.find((cat) => cat.id === activeTab) || detailedSkills[0];

  return (
     <>
      <SEO 
        title="Vishal Capitals | Institutional Financial Analytics & Risk Management"
        description="Vishal Goswami - Financial Analyst & Market Risk Strategist. Offering quantitative risk modeling, trading strategy backtesting, and financial analytics for global fintech and prop desks."
      />
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section with Network Animation */}
      <div className="relative pt-40 pb-16 overflow-hidden border-b border-border/50 min-h-112.5 flex items-center">
        
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
          <ServicesVisual />
        </div>

        {/* Text Content */}
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center w-full">
          <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
            Technical & Financial Stack
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            The Arsenal. <br />
            <span className="text-muted">Tested on the desk.</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            From Python backtesting engines to boardroom-ready Power BI dashboards. Here is the exact stack I use to deliver institutional-grade results.
          </p>
        </div>
      </div>

      {/* Interactive Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side - Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {detailedSkills.map((category) => {
              const Icon = iconMap[category.iconType];
              const isActive = activeTab === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveTab(category.id)}
                  className={`flex items-center justify-between p-6 rounded-2xl border text-left transition-all duration-300 ${
                    isActive
                      ? "bg-[#121418] border-foreground/50 shadow-[0_0_20px_rgba(245,243,239,0.05)]"
                      : "bg-transparent border-border/50 hover:bg-[#121418]/50 hover:border-border"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl border ${isActive ? 'border-foreground/30 bg-foreground/10' : 'border-border/50 bg-[#08090B]'}`}>
                      <Icon size={20} className={isActive ? "text-foreground" : "text-muted"} />
                    </div>
                    <span className={`font-semibold text-lg ${isActive ? "text-foreground" : "text-muted"}`}>
                      {category.label}
                    </span>
                  </div>
                  <ChevronRight size={18} className={`transition-transform duration-300 ${isActive ? 'text-foreground translate-x-1' : 'text-muted/30'}`} />
                </button>
              );
            })}
          </div>

          {/* Right Side - Skill Details */}
          <div className="lg:col-span-8">
            <div className="bg-[#121418] border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden h-full">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle,rgba(245,243,239,0.05)_1px,transparent_1px)] bg-size[16px_16px] opacity-20 pointer-events-none" />

              <h2 className="font-serif text-3xl font-bold mb-8 flex items-center gap-3">
                {activeCategory.label}
                <span className="text-xs font-sans font-medium tracking-widest text-muted uppercase border border-border px-3 py-1 rounded-full">
                  {activeCategory.skills.length} Core Skills
                </span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeCategory.skills.map((skill, index) => (
                  <div 
                    key={index} 
                    className="bg-[#08090B] border border-border/60 rounded-2xl p-6 hover:border-foreground/30 transition-colors duration-300 group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-foreground text-lg pr-4">{skill.name}</h3>
                      <CheckCircle2 size={18} className="text-muted group-hover:text-foreground transition-colors shrink-0 mt-1" />
                    </div>
                    
                    {/* Focus Tag */}
                    <div className="inline-block bg-foreground/5 border border-border/50 text-foreground/80 text-xs font-medium px-3 py-1 rounded-md mb-4">
                      {skill.focus}
                    </div>

                    <p className="text-sm text-muted leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-border/50">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">Ready to deploy this stack?</h2>
          <p className="text-muted mb-8 max-w-lg mx-auto">Let's discuss how we can use these tools to solve your specific financial or data challenges.</p>
          <a href="/contact" className="inline-block bg-foreground text-background px-8 py-4 rounded-full text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300">
            Book a Strategy Call →
          </a>
        </div>
      </div>

      <Footer />
    </div>
     </>
  );
}