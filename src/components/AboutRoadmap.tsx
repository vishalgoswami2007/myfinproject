// src/components/AboutRoadmap.tsx
import { useEffect, useRef, useState } from "react";
import { roadmapSteps } from "../lib/data";
import { Briefcase, BarChart3, ShieldCheck, Target , GraduationCap } from "lucide-react";

const iconMap = {
  briefcase: Briefcase,
  chart: BarChart3,
  shield: ShieldCheck,
  graduation: GraduationCap, 
  target: Target,
};

export default function AboutRoadmap() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how much of the timeline has been scrolled through
      const start = rect.top;
      const total = rect.height;
      
      if (start < windowHeight) {
        // Calculate progress based on how far down we've scrolled
        const scrolled = windowHeight - start;
        const percentage = (scrolled / total) * 100;
        setScrollProgress(Math.min(100, Math.max(0, percentage * 1.2))); // 1.2 to fill slightly faster
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="about-roadmap" className="py-24 border-t border-border/50 relative overflow-hidden bg-[#08090B]">
      
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F3EF_1px,transparent_1px),linear-gradient(to_bottom,#F5F3EF_1px,transparent_1px)] bg-size[3rem_3rem]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
            The Trajectory
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            From Desk to Quant.
          </h2>
        </div>

        <div ref={containerRef} className="relative">
          
          {/* Background Dotted Line - Always visible */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px border-l border-dashed border-border/60 transform md:-translate-x-1/2" />

          {/* Animated Solid Line - Fills as you scroll */}
          <div 
            className="absolute left-6 md:left-1/2 top-0 w-px bg-foreground shadow-[0_0_10px_rgba(245,243,239,0.5)] transition-all duration-300 ease-out transform md:-translate-x-1/2"
            style={{ height: `${scrollProgress}%` }}
          />

          <div className="space-y-20 md:space-y-32">
            {roadmapSteps.map((step, index) => {
              const Icon = iconMap[step.iconType];
              const isLeft = index % 2 === 0;

              return (
                <div key={index} className="relative flex flex-col md:flex-row items-start md:items-center w-full group">
                  
                  {/* Desktop Layout */}
                  <div className={`hidden md:flex w-full ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
                    <div className={`w-1/2 ${isLeft ? 'pr-20 text-right' : 'pl-20 text-left'}`}>
                      <span className="inline-block text-xs font-semibold tracking-widest text-muted uppercase mb-3">
                        {step.year}
                      </span>
                      <h3 className="font-serif text-2xl font-bold mb-2 text-foreground/90 group-hover:text-foreground transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-sm font-medium text-muted mb-4">{step.subtitle}</p>
                      <p className="text-sm text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    <div className="w-1/2" />
                  </div>

                  {/* Icon Node with Glowing Ring */}
                  <div className="absolute left-6 md:left-1/2 top-0 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2 z-10">
                    {/* Outer pulsing ring */}
                    <div className="absolute inset-0 rounded-full bg-foreground/20 animate-ping" style={{ animationDuration: '3s' }} />
                    
                    {/* Icon Container */}
                    <div className="relative w-14 h-14 bg-[#08090B] border border-border/80 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,1)] group-hover:border-foreground transition-colors duration-300">
                      <Icon size={22} className="text-foreground" />
                    </div>
                  </div>

                  {/* Mobile Layout */}
                  <div className="md:hidden pl-20 pt-1">
                    <span className="text-xs font-semibold tracking-widest text-muted uppercase mb-2 block">
                      {step.year}
                    </span>
                    <h3 className="font-serif text-xl font-bold mb-1 text-foreground/90">{step.title}</h3>
                    <p className="text-sm font-medium text-muted mb-3">{step.subtitle}</p>
                    <p className="text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}