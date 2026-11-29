// src/components/ImageGallery.tsx

import { useState } from "react";
import { X } from "lucide-react";

const galleryImages = [
  {
    src: "/og-image-1.jpg",
    alt: "Vishal Capitals - Quantitative Risk Dashboard",
    title: "Risk Analytics Dashboard"
  },
  {
    src: "/og-image-2.jpg",
    alt: "Vishal Capitals - Trading Strategy Backtest",
    title: "Trading Backtest Engine"
  },
  {
    src: "/og-image-3.jpg",
    alt: "Vishal Capitals - Institutional Trading Desk",
    title: "Live Trading Desk"
  },
  {
    src: "/og-image-4.jpg",
    alt: "Vishal Capitals - Financial Analytics Setup",
    title: "Analyst Workspace"
  },
  {
    src: "/og-image.jpg",
    alt: "Vishal Capitals - Institutional Finance",
    title: "Institutional Setup"
  }
];

export default function ImageGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="py-24 border-t border-border/50 bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
            Our Workspace
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">
            Built for Precision.
          </h2>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              onClick={() => setSelectedImage(image.src)}
              className={`relative rounded-2xl overflow-hidden border border-border/50 cursor-pointer group bg-[#121418] h-75`}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#08090B]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-foreground font-semibold text-lg">{image.title}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox (Full Screen Image) */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-200 bg-[#08090B]/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-muted hover:text-foreground p-2"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <img 
            src={selectedImage} 
            alt="Gallery Preview" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg border border-border"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </section>
  );
}