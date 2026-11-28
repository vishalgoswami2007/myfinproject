// src/components/Projects.tsx

import { Link } from "react-router-dom";
import { projects } from "../lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
          Projects & Proof of Work
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12">
          Portfolio Showcase.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#121418] border border-border rounded-2xl p-8 flex flex-col hover:border-foreground/30 transition-colors duration-300 group"
            >
              {/* Mockup area */}
              <div className="bg-[#08090B] border border-border/50 rounded-xl h-40 flex items-center justify-center mb-6 overflow-hidden relative">
                <span className="text-muted text-xs tracking-widest uppercase relative z-10">
                  {project.title} UI
                </span>
                <div className="absolute inset-0 bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <h3 className="font-serif text-2xl font-semibold mb-2">{project.title}</h3>
              <p className="text-sm text-foreground/80 font-medium mb-4">{project.subtitle}</p>
              <p className="text-sm text-muted leading-relaxed mb-6 flex-grow">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs border border-border/50 rounded-full px-3 py-1 text-muted">
                    {t}
                  </span>
                ))}
              </div>

              <Link
                to={`/projects/${project.id}`}
                className="inline-block text-sm font-semibold text-foreground border-b border-foreground pb-1 hover:text-muted hover:border-muted transition-colors w-fit"
              >
                View Case Study →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}