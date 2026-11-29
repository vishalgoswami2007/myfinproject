// src/components/Projects.tsx

import { Link } from "react-router-dom";
import { projects } from "../lib/data";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-border/50 bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
              Proof of Work
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Case Studies.
            </h2>
          </div>
          <Link 
            to="/projects" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-muted transition-colors border-b border-foreground pb-1"
          >
            View All Projects →
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link 
              to={`/projects/${project.id}`} 
              key={project.id}
              className="bg-[#121418] border border-border rounded-2xl p-6 flex flex-col hover:border-foreground/30 transition-all duration-300 group"
            >
              
              {/* Cover Image Area */}
              <div className="relative w-full h-48 rounded-xl overflow-hidden mb-6 border border-border/50 bg-[#08090B]">
                <img 
                  src={project.coverImage} 
                  alt={project.title} 
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-[#08090B]/80 backdrop-blur-md text-[10px] font-semibold tracking-widest text-foreground uppercase px-3 py-1 rounded-full border border-border/50">
                    {project.status}
                  </span>
                </div>
              </div>

              <h3 className="font-serif text-2xl font-semibold mb-2 group-hover:text-foreground transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-foreground/80 font-medium mb-4">{project.subtitle}</p>
              <p className="text-sm text-muted leading-relaxed mb-6 grow line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs border border-border/50 rounded-full px-3 py-1 text-muted">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-foreground group-hover:text-muted transition-colors">
                View Case Study
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}