// src/pages/SkillsPage.tsx
import Skills from "../components/Skills";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      <Navbar />
      <div className="pt-20"><Skills /></div>
      <Footer />
    </div>
  );
}