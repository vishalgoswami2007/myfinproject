// src/pages/BlogsPage.tsx
import { Link } from "react-router-dom";
import { blogPosts } from "../lib/data";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-24">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
          Blogs & Market Insights
        </p>
        <h1 className="font-serif text-5xl font-bold mb-12">First-person analytical perspective.</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="group block">
              <div className={`bg-linear-to-br ${post.coverGradient} border border-border rounded-xl h-48 mb-6 flex items-center justify-center group-hover:border-foreground/30 transition-colors relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(245,243,239,0.02)_25%,rgba(245,243,239,0.02)_50%,transparent_50%,transparent_75%,rgba(245,243,239,0.02)_75%,rgba(245,243,239,0.02))] bg-size[20px_20px]" />
                <span className="text-foreground/30 text-sm tracking-widest uppercase z-10">{post.category}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-muted mb-3 uppercase tracking-wider">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-3 group-hover:text-muted transition-colors">{post.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{post.description}</p>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}