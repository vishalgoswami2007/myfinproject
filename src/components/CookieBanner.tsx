// src/components/CookieBanner.tsx
"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem("cookie-consent");
    if (!hasAccepted) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-consent", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] p-4 animate-fade-in">
      <div className="max-w-7xl mx-auto bg-[#121418] border border-border rounded-xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl backdrop-blur-md">
        <div className="flex-1 pr-4">
          <p className="text-sm text-muted leading-relaxed">
            This website uses minimal analytics to ensure an institutional-grade experience. By continuing,
            you agree to our secure data practices aligned with global standards.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleAccept}
            className="bg-foreground text-background px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300 whitespace-nowrap"
          >
            I Understand
          </button>
          <button
            onClick={handleAccept}
            className="text-muted hover:text-foreground transition-colors p-1"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}