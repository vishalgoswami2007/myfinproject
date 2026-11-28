// src/pages/ProjectsPage.tsx
import Projects from "../components/Projects";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      <Navbar />
      <div className="pt-20"><Projects /></div>
      <Footer />
    </div>
  );
}