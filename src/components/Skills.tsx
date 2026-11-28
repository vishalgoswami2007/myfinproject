// src/components/Skills.tsx

import { skillMarqueeRow1, skillMarqueeRow2 } from "../lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border/50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
          Technical & Financial Stack
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
          Complete Skill Master-List.
        </h2>
        <p className="text-muted max-w-2xl">
          Institutional-grade skill set spanning data engineering, quantitative risk, and
          international client communication.
        </p>
      </div>

      {/* Row 1 - Left to Right */}
      <div className="relative flex overflow-x-hidden mb-6">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...skillMarqueeRow1, ...skillMarqueeRow1].map((skill, index) => (
            <span
              key={`row1-${index}`}
              className="mx-3 bg-[#121418] border border-border/60 text-muted text-sm px-6 py-3 rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2 - Right to Left */}
      <div className="relative flex overflow-x-hidden">
        <div className="flex whitespace-nowrap animate-marquee-reverse">
          {[...skillMarqueeRow2, ...skillMarqueeRow2].map((skill, index) => (
            <span
              key={`row2-${index}`}
              className="mx-3 bg-[#121418] border border-border/60 text-muted text-sm px-6 py-3 rounded-full hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Fade edges */}
      <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-background to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-background to-transparent pointer-events-none z-10" />
    </section>
  );
}