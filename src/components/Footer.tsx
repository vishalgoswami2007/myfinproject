// src/components/Footer.tsx

import { Link } from "react-router-dom";

const email = "vishal.goswami.dev@gmail.com"; // Apna exact email daalna

export default function Footer() {
  return (
    <footer id="contact" className="pt-24 pb-12 border-t border-border/50 bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="font-serif text-2xl font-bold tracking-tight text-foreground mb-4 block">
              V.G.
            </Link>
            <p className="text-sm text-muted leading-relaxed mb-6">
              Institutional-grade financial analytics, quantitative risk modeling, and trading strategies
              for global fintech and prop desks.
            </p>
            <div className="flex flex-wrap gap-2 text-xs text-muted">
              <span className="border border-border px-2 py-1 rounded-full">IST</span>
              <span className="border border-border px-2 py-1 rounded-full">GMT</span>
              <span className="border border-border px-2 py-1 rounded-full">CET</span>
              <span className="border border-border px-2 py-1 rounded-full">EST</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-muted">
              <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-foreground transition-colors">About & Roadmap</Link></li>
              <li><Link to="/services" className="hover:text-foreground transition-colors">Freelance Services</Link></li>
              <li><Link to="/skills" className="hover:text-foreground transition-colors">Skills & Tech Stack</Link></li>
              <li><Link to="/projects" className="hover:text-foreground transition-colors">Projects & Case Studies</Link></li>
              <li><Link to="/blogs" className="hover:text-foreground transition-colors">Blogs & Insights</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <a href={`mailto:${email}`} className="hover:text-foreground transition-colors break-all">
                  {email}
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/vishal-goswami-81422136b" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="https://github.com/vishalgoswami2007" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                  GitHub (Python/SQL) ↗
                </a>
              </li>
              <li>
                <Link to="/" className="hover:text-foreground transition-colors">
                  Book a Strategy Call ↗
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-6">
              Institutional Insights
            </h4>
            <p className="text-sm text-muted mb-4">
              Receive monthly market risk briefs and quant research directly to your inbox.
            </p>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Work Email"
                className="bg-[#121418] border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/50 transition-colors w-full"
              />
              <button
                type="button"
                className="bg-foreground text-background px-4 py-3 rounded-xl text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
              >
                Subscribe →
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Signature */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Vishal Goswami. All rights reserved.
          </p>
          <p className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-foreground/90">
            Vishal Goswami
          </p>
          <div className="flex gap-4 text-xs text-muted">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}