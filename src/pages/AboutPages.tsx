// src/pages/AboutPage.tsx
import About from "../components/About";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      <Navbar />
      <div className="pt-20"><About /></div>
      <Footer />
    </div>
  );
}