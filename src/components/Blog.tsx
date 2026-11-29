// src/components/Blog.tsx

import { Link } from "react-router-dom";
import { blogPosts } from "../lib/data";

export default function Blog() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section id="blogs" className="py-24 border-t border-border/50 bg-[#08090B]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
              Blogs & Market Insights
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              From the Desk.
            </h2>
          </div>
          <Link 
            to="/blogs" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-muted transition-colors border-b border-foreground pb-1"
          >
            View All Articles →
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="group flex flex-col">
              {/* Image Thumbnail */}
              <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 border border-border/50 bg-[#121418]">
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
              <h3 className="font-serif text-xl font-bold mb-3 group-hover:text-muted transition-colors line-clamp-2">
                {post.title}
              </h3>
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
    </section>
  );
}