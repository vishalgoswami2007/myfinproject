// src/pages/ContactPage.tsx

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactVisual from "../components/ContactVisual";
import { Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    budget: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-24 relative overflow-hidden">
        
        {/* Subtle Financial Canvas Animation (Background) */}
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
    
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F3EF_1px,transparent_1px),linear-gradient(to_bottom,#F5F3EF_1px,transparent_1px)] bg-size[4rem_4rem]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,243,239,0.05)_0%,transparent_70%)]" />
          <div className="pt-32 pb-24 relative overflow-hidden">
          <ContactVisual />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
              Contact
            </p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
              Let's build something <br />
              <span className="text-muted">institutional.</span>
            </h1>
            <p className="text-lg text-muted">
              Whether you need a custom risk engine, a quantitative backtest, or a complete data analytics pipeline—I'm ready to help.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Side - Info */}
            <div className="space-y-10">
              
              {/* Contact Details */}
              <div className="space-y-6">
                <h3 className="font-serif text-2xl font-bold border-b border-border/50 pb-4">Contact Information</h3>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#121418] border border-border/50 rounded-xl">
                    <Mail size={20} className="text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Email</p>
                    <a href="mailto:vishal.goswami.dev@gmail.com" className="text-sm text-muted hover:text-foreground transition-colors">
                      vishal.goswami.dev@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#121418] border border-border/50 rounded-xl">
                    <MapPin size={20} className="text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Location</p>
                    <p className="text-sm text-muted">Gurgaon, India (Working Globally)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-[#121418] border border-border/50 rounded-xl">
                    <Clock size={20} className="text-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Response Time</p>
                    <p className="text-sm text-muted">Usually within 12-24 hours (IST / GMT / EST)</p>
                  </div>
                </div>
              </div>

              {/* Availability (Simple Text) */}
              <div className="pt-6">
                <p className="text-sm text-muted">
                  <span className="font-semibold text-foreground">Currently accepting</span> new projects for Q3 / Q4. 
                  Limited slots available.
                </p>
              </div>

            </div>

            {/* Right Side - Form */}
            <div className="bg-[#121418] border border-border/50 rounded-3xl p-8 md:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/5 blur-[80px] rounded-full pointer-events-none" />

              <h3 className="font-serif text-3xl font-bold mb-2 relative z-10">Send a Message</h3>
              <p className="text-sm text-muted mb-8 relative z-10">Fill out the form below and I'll get back to you shortly.</p>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in relative z-10">
                  <CheckCircle2 size={48} className="text-green-500 mb-4" />
                  <h4 className="font-serif text-2xl font-bold mb-2">Message Sent!</h4>
                  <p className="text-muted text-sm">Thank you for reaching out. I'll review your inquiry and respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-[#08090B] border border-border/60 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-foreground/50 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2">Work Email</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-[#08090B] border border-border/60 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-foreground/50 transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2">Company / Region</label>
                      <input 
                        type="text" 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-[#08090B] border border-border/60 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-foreground/50 transition-colors"
                        placeholder="e.g. Fintech Startup, UK"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2">Project Budget</label>
                      <select 
                        value={formData.budget}
                        onChange={(e) => setFormData({...formData, budget: e.target.value})}
                        className="w-full bg-[#08090B] border border-border/60 rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-foreground/50 transition-colors appearance-none"
                      >
                        <option value="" disabled>Select budget range</option>
                        <option value="1">$500 - $1,000</option>
                        <option value="2">$1,000 - $3,000</option>
                        <option value="3">$3,000 - $5,000</option>
                        <option value="4">$5,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-2">Project Scope / Message</label>
                    <textarea 
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-[#08090B] border border-border/60 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-foreground/50 transition-colors resize-none"
                      placeholder="Briefly describe your project, timeline, and what you're looking to build..."
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-foreground text-background px-8 py-4 rounded-xl text-sm font-bold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
                  >
                    Send Inquiry →
                  </button>

                  <p className="text-center text-xs text-muted mt-4">
                    Your data is secure. I do not share client information with third parties.
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}