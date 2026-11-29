// src/components/Skills.tsx

import { detailedSkills } from "../lib/data";
import { Link } from "react-router-dom";

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-border/50 bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
          Technical & Financial Stack
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
          The Arsenal.
        </h2>
        <p className="text-muted max-w-2xl mx-auto mb-10">
          Institutional-grade skill set spanning data engineering, quantitative risk, and international client communication.
        </p>

        {/* Categories Tags */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {detailedSkills.map((category) => (
            <span 
              key={category.id} 
              className="bg-[#121418] border border-border px-6 py-3 rounded-full text-sm font-medium text-foreground"
            >
              {category.label}
            </span>
          ))}
        </div>

        <Link 
          to="/skills" 
          className="inline-block bg-foreground text-background px-8 py-4 rounded-full text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
        >
          View Full Skill Matrix →
        </Link>
      </div>
    </section>
  );
}