// src/components/Blog.tsx

interface BlogPost {
  title: string;
  date: string;
  readTime: string;
  description: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "What Sitting on a Live Brokerage Desk Taught Me About Why 90% of Retail Traders Lose",
    date: "March 19, 2026",
    readTime: "8 min read",
    description:
      "My firsthand observations on order flow, over-leveraging, and why risk management beats prediction every single time.",
  },
  {
    title: "Building a Rule-Based Swing Trading System That Survives a 9-to-5 Analyst Schedule",
    date: "March 26, 2026",
    readTime: "6 min read",
    description:
      "How I combine daily timeframe price action, GTT orders, and strict position sizing without staring at screens all day.",
  },
  {
    title: "The Rise of AI & Python in Modern Risk Management: Why Traditional Excel Alone Isn't Enough",
    date: "September 12, 2026",
    readTime: "7 min read",
    description:
      "My take on how fintech and global trading desks in London, Frankfurt, and New York are automating risk workflows.",
  },
  {
    title: "Value-at-Risk (VaR) & Drawdown Control: Institutional Risk Rules Every Independent Trader Should Steal",
    date: "November 21, 2026",
    readTime: "9 min read",
    description:
      "Breaking down core FRM risk concepts into practical, everyday portfolio protection rules.",
  },
  {
    title: "Why US & European Prop Desks Prefer Data-Driven Analysts Over Gut-Feel Traders",
    date: "November 27, 2026",
    readTime: "5 min read",
    description:
      "A deep dive into the hiring shift across London and New York, and how mastering Python/SQL is now the ultimate edge for global finance careers.",
  },
];

export default function Blog() {
  return (
    <section id="blogs" className="py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
          Blogs & Market Insights
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12">
          First-person analytical perspective.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <article key={index} className="group cursor-pointer">
              <div className="bg-[#121418] border border-border rounded-xl h-48 mb-6 flex items-center justify-center group-hover:border-foreground/30 transition-colors">
                <span className="text-muted/30 text-xs tracking-widest uppercase">
                  Vishal Goswami — Editorial
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-muted mb-3 uppercase tracking-wider">
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-3 group-hover:text-muted transition-colors">
                {post.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">{post.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}