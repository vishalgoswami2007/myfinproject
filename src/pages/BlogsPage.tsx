// src/pages/BlogsPage.tsx

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { blogPosts } from "../lib/data";

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Hero Section */}
      <div className="pt-40 pb-16 border-b border-border/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F3EF_1px,transparent_1px),linear-gradient(to_bottom,#F5F3EF_1px,transparent_1px)] bg-size[4rem_4rem]" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <p className="text-sm text-center font-semibold tracking-[0.2em] text-muted uppercase mb-4">
            Blogs & Market Insights
          </p>
          <h1 className="font-serif text-center text-5xl md:text-7xl font-bold mb-6">
            The Editorial.
          </h1>
          <p className="text-ls  text-center text-shadow-black">
            Deep-dive analysis on market microstructure, quantitative risk, and fintech trends. Written from the desk, for the global market.
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="group flex flex-col">
              {/* Image Thumbnail */}
              <div className="relative w-full h-60 rounded-2xl overflow-hidden mb-6 border border-border/50 bg-[#121418]">
                <img 
                  src={post.coverImage} 
                  alt={post.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#08090B]/80 backdrop-blur-md text-xs font-semibold tracking-wider text-foreground px-3 py-1.5 rounded-full border border-border/50">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Meta info */}
              <div className="flex items-center gap-3 text-xs text-muted mb-3 font-medium">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>

              {/* Title & Desc */}
              <h2 className="font-serif text-2xl font-bold mb-3 group-hover:text-muted transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="text-muted text-sm leading-relaxed mb-6 grow line-clamp-3">
                {post.description}
              </p>

              <div className="mt-auto inline-flex items-center text-sm font-semibold text-foreground group-hover:text-muted transition-colors">
                Read Article →
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}