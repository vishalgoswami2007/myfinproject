// src/pages/SingleBlogPage.tsx
import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../lib/data";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function SingleBlogPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <h1 className="text-2xl font-serif">Blog Post Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      <Navbar />
      <article className="max-w-3xl mx-auto px-6 py-24">
        <Link to="/blogs" className="text-sm text-muted hover:text-foreground mb-8 inline-block transition-colors">
          ← Back to Insights
        </Link>
        
        <div className={`w-full h-64 md:h-80 bg-linear-to-br ${post.coverGradient} rounded-2xl mb-12 border border-border flex items-center justify-center relative overflow-hidden`}>
           <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(245,243,239,0.03)_25%,rgba(245,243,239,0.03)_50%,transparent_50%,transparent_75%,rgba(245,243,239,0.03)_75%,rgba(245,243,239,0.03))] bg-size[30px_30px]" />
           <span className="text-foreground/20 text-xl tracking-[0.3em] uppercase z-10">{post.category}</span>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted mb-6 uppercase tracking-wider">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-8">
          {post.title}
        </h1>

        <div className="prose prose-invert prose-lg max-w-none text-muted leading-relaxed">
          {/* Markdown text render kar rahe hain simple line breaks ke saath */}
          {post.content.split('\n\n').map((paragraph, idx) => {
            if (paragraph.startsWith('## ')) {
              return <h2 key={idx} className="text-2xl font-serif text-foreground mt-10 mb-4">{paragraph.replace('## ', '')}</h2>;
            }
            if (paragraph.startsWith('- ')) {
              return (
                <ul key={idx} className="list-disc pl-6 mb-4 space-y-2">
                  {paragraph.split('\n').map((li, i) => (
                    <li key={i}>{li.replace('- ', '')}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx} className="mb-6">{paragraph}</p>;
          })}
        </div>
      </article>
      <Footer />
    </div>
  );
}