// src/pages/ContactPage.tsx
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      <Navbar />
      <div className="pt-20">
        {/* Humne Footer ko hi contact page me use kiya hai kyunki wahan form hai */}
        <Footer /> 
      </div>
    </div>
  );
}