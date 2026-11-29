// src/components/Navbar.tsx
"use client";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logoImage from "../assets/logo.png";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About & Roadmap", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Skills & Tech", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Blogs", href: "/blogs" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-[#08090B]/90 backdrop-blur-md border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
       {/* LOGO SECTION */}
        <Link to="/" className="flex items-center gap-2">
        
          <img 
            src={logoImage} 
            alt="Vishal Capitals Logo" 
            className="h-10 w-auto object-contain" // h-10 matlab height 40px, width auto adjust hogi
          />
          {/* Company Name */}
          <span className="font-serif text-2xl font-bold tracking-tight text-foreground">
            Vishal Capitals.
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                to={link.href}
                className="text-sm font-medium text-muted hover:text-foreground transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
          >
            Book a Strategy Call →
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle mobile menu"
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#08090B] border-b border-border px-6 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block text-sm font-medium text-muted hover:text-foreground"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block w-full text-center bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-semibold"
          >
            Book a Strategy Call →
          </Link>
        </div>
      )}
    </header>
  );
}