// src/components/Footer.tsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { X, CheckCircle2 } from "lucide-react";
import Typewriter from "./TypewriterText";
const email = "vishal.goswami.dev@gmail.com";
import logoImage from "../assets/logo.png"

export default function Footer() {
  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [showNewsletterModal, setShowNewsletterModal] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic Email Validation
    if (!newsletterEmail.trim() || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      setNewsletterError("Please enter a valid work email.");
      return;
    }

    setNewsletterError("");
    setShowNewsletterModal(true);
    setNewsletterEmail(""); // Reset input
  };

  return (
    <footer id="contact" className="pt-24 pb-12 border-t border-border/50 bg-[#08090B]">
      
      {/* Newsletter Success Modal */}
      {showNewsletterModal && (
        <div className="fixed inset-0 z-200 flex items-center justify-center p-4 bg-[#08090B]/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#121418] border border-border rounded-3xl p-8 md:p-12 max-w-md w-full relative shadow-2xl animate-fade-in text-center">
            <button 
              onClick={() => setShowNewsletterModal(false)}
              className="absolute top-4 right-4 text-muted hover:text-foreground transition-colors p-2"
            >
              <X size={20} />
            </button>
            
            <div className="w-20 h-20 bg-foreground/5 border border-foreground/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} className="text-foreground" />
            </div>
            
            <h3 className="font-serif text-2xl font-bold mb-3">Subscription Confirmed</h3>
            <p className="text-muted text-sm leading-relaxed mb-8">
              You have been added to the Institutional Insights list. Expect monthly quant research, risk briefs, and market structure analysis directly in your inbox.
            </p>
            
            <button 
              onClick={() => setShowNewsletterModal(false)}
              className="bg-foreground text-background px-8 py-3 rounded-full text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300 w-full"
            >
              Back to Site
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                   {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img 
                src={logoImage} 
                alt="Vishal Capitals Logo" 
                className="h-10 w-auto object-contain"
              />
              <span className="font-serif text-2xl font-bold tracking-tight text-foreground">
                Vishal Capitals.
              </span>
            </Link>
            
            {/* Description Text */}
            <p className="text-sm text-muted leading-relaxed mb-6">
              Institutional-grade financial analytics, quantitative risk modeling, and trading strategies
              for global fintech and prop desks.
            </p>
            
            {/* Timezone badges */}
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
                <Link to="/contact" className="hover:text-foreground transition-colors">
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
            
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Work Email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError("");
                }}
                className={`bg-[#121418] border ${newsletterError ? 'border-red-500/50' : 'border-border'} rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-foreground/50 transition-colors w-full`}
              />
              {newsletterError && <p className="text-red-500 text-xs px-1">{newsletterError}</p>}
              
              <button
                type="submit"
                className="bg-foreground cursor-pointer text-background px-4 py-3 rounded-xl text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
              >
                Subscribe →
              </button>
            </form>
          </div>
        </div>


        {/* Bottom Section */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
    
        </div>
       <Typewriter/>
      </div>
       
    </footer>
  );
}