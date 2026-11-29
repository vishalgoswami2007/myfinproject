// src/pages/SingleBlogPage.tsx

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../lib/data";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowLeft, Clock, Calendar } from "lucide-react";


export default function SingleBlogPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.id === slug);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll Progress bar calculate karne ke liye
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    
    // Initial call
    handleScroll();
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground">
        <h1 className="text-2xl font-serif mb-4">Article Not Found</h1>
        <Link to="/blogs" className="text-muted hover:text-foreground">← Back to Insights</Link>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  const renderContent = (content: string) => {
    return content.split('\n\n').map((paragraph, idx) => {
      const trimmed = paragraph.trim();
      if (!trimmed) return null;
      
      if (trimmed.startsWith('## ')) {
        return <h2 key={idx} className="font-serif text-3xl font-bold text-foreground mt-12 mb-6">{trimmed.replace('## ', '')}</h2>;
      }
      if (trimmed.startsWith('- ') || trimmed.startsWith('1. ')) {
        return (
          <ul key={idx} className="list-disc pl-6 mb-6 space-y-2 text-lg text-muted leading-relaxed">
            {trimmed.split('\n').map((li, i) => (
              <li key={i}>{li.replace(/^(- |\d+\. )/, '')}</li>
            ))}
          </ul>
        );
      }
      return <p key={idx} className="text-lg text-muted leading-relaxed mb-6">{trimmed}</p>;
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Reading Progress Bar - Fixed at very top of viewport */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-[#121418] z-100">
        <div 
          className="h-full bg-orange-500 transition-all duration-150 ease-out shadow-[0_0_10px_rgba(249,115,22,0.8)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <article className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6">
          
          <Link to="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-foreground transition-colors mb-12">
            <ArrowLeft size={16} /> Back to all articles
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Main Content */}
            <div className="lg:col-span-8">
              
              {/* Header */}
              <div className="mb-12">
                <span className="inline-block bg-[#121418] border border-border/50 text-foreground text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-6">
                  {post.category}
                </span>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
                  {post.title}
                </h1>
                
                <div className="flex items-center gap-6 text-sm text-muted mb-8 border-b border-border/50 pb-8">
                  <div className="flex items-center gap-2"><Calendar size={16} /> {post.date}</div>
                  <div className="flex items-center gap-2"><Clock size={16} /> {post.readTime}</div>
                  <div className="flex items-center gap-2">By <span className="text-foreground font-medium">Vishal Goswami</span></div>
                </div>
              </div>

              {/* Cover Image - Explicitly setting height & object-cover */}
              <div className="w-full h-100 md:h-125 rounded-2xl overflow-hidden mb-12 border border-border/50 bg-[#121418]">
                <img 
                  src={post.coverImage} 
                  alt={post.title} 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>

              {/* Content Body */}
              <div className="max-w-none">
                {renderContent(post.content)}
              </div>

            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-12">
              
              {/* Author Box */}
              <div className="bg-[#121418] border border-border/50 rounded-2xl p-8">
                <h3 className="font-serif text-xl font-bold mb-4">About the Author</h3>
                <div className="w-16 h-16 bg-foreground rounded-full mb-4 flex items-center justify-center text-background font-serif text-2xl font-bold">
                  VG
                </div>
                <h4 className="font-semibold text-foreground mb-2">Vishal Goswami</h4>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  Financial Analyst & Market Risk Strategist. Writing about quantitative finance, trading systems, and fintech from the desk.
                </p>
                <Link to="/about" className="text-sm font-semibold text-foreground hover:text-muted transition-colors">
                  Read Full Bio →
                </Link>
              </div>

              {/* Related Posts */}
              <div>
                <h3 className="font-serif text-xl font-bold mb-6 border-b border-border/50 pb-2">Related Articles</h3>
                <div className="space-y-6">
                  {relatedPosts.map((rp) => (
                    <Link to={`/blog/${rp.id}`} key={rp.id} className="group flex gap-4">
                      <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-border/50 bg-[#121418]">
                        <img src={rp.coverImage} alt={rp.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-foreground group-hover:text-muted transition-colors leading-snug mb-2 line-clamp-2">
                          {rp.title}
                        </h4>
                        <span className="text-xs text-muted">{rp.date}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

            </aside>

          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}