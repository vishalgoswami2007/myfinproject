// src/pages/ServicesPage.tsx
import Services from "../components/Services";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      <Navbar />
      <div className="pt-20"><Services /></div>
      <Footer />
    </div>
  );
}