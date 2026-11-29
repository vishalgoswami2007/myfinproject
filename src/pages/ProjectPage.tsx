// src/pages/ProjectsPage.tsx

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectsVisual from "../components/ProjectsVisual"; // <- Import karo
import { projects } from "../lib/data";
import { ExternalLink } from "lucide-react";
import SEO from "../components/SEO";

// Custom Github Icon (Taaki error na aaye)
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function ProjectsPage() {
  return (
    <>
      <SEO 
        title="Vishal Capitals | Institutional Financial Analytics & Risk Management"
        description="Vishal Goswami - Financial Analyst & Market Risk Strategist. Offering quantitative risk modeling, trading strategy backtesting, and financial analytics for global fintech and prop desks."
      />
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section with Animation */}
      <div className="relative pt-40 pb-24 overflow-hidden border-b border-border/50">
        {/* Background Canvas Animation */}
        <ProjectsVisual />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
            Proof of Work
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            Case Studies. <br />
            <span className="text-muted">Built for scale.</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Real-world applications of quantitative finance, data engineering, and risk management.
          </p>
        </div>
      </div>

      {/* Vertical Projects List (Baaki same rahega) */}
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-32">
        {projects.map((project, index) => (
          <div key={project.id} className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}>
            
            <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
              <div className="relative rounded-3xl overflow-hidden border border-border group aspect-4/3">
                <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-linear-to-t from-[#08090B] via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 p-8">
                  <span className="inline-block text-xs font-semibold tracking-widest text-foreground/80 uppercase border border-foreground/20 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full mb-3">
                    {project.status}
                  </span>
                  <h2 className="font-serif text-4xl font-bold text-white">{project.title}</h2>
                </div>
              </div>
            </div>

            <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}>
              <p className="text-xl font-medium text-foreground mb-6">{project.subtitle}</p>
              <div className="space-y-4 mb-8">
                {project.caseStudy.map((paragraph, i) => (
                  <p key={i} className="text-muted leading-relaxed">{paragraph}</p>
                ))}
              </div>
              <div className="mb-8">
                <h4 className="text-xs font-semibold tracking-widest text-muted uppercase mb-3">Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="text-sm border border-border/60 bg-[#121418] rounded-md px-3 py-1.5 text-foreground/80">{t}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-4 pt-6 border-t border-border/50">
                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-muted transition-colors border border-border/60 px-5 py-2.5 rounded-lg">
                  <GithubIcon /> Source Code
                </a>
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-background bg-foreground hover:bg-transparent hover:text-foreground border border-foreground px-5 py-2.5 rounded-lg transition-all duration-300">
                  <ExternalLink size={18} /> Live Dashboard
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border/50">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">Need something similar?</h2>
          <p className="text-muted mb-8 max-w-lg mx-auto">Whether it's a risk engine, a backtester, or a custom dashboard, let's discuss your requirements.</p>
          <a href="/contact" className="inline-block bg-foreground text-background px-8 py-4 rounded-full text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300">Start a Project →</a>
        </div>
      </div>

      <Footer />
    </div>
     </>
  );
}