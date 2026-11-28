// src/components/Hero.tsx

const tickerItems = [
  "NIFTY 50 ▲",
  "S&P 500 ▲",
  "BTC/USD ▼",
  "US10Y ▲",
  "GOLD ▲",
  "EUR/USD ▼",
  "VIX ▼",
  "NIFTY BANK ▲",
];

const trustItems = [
  "Live brokerage floor exposure (Anand Rathi)",
  "Python / SQL / Power BI Stack",
  "Institutional Risk & VaR Modeling",
  "Global Freelance & Research Consulting",
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F3EF_1px,transparent_1px),linear-gradient(to_bottom,#F5F3EF_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-foreground/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Live Ticker */}
      <div className="absolute top-24 left-0 w-full overflow-hidden border-y border-border/30 bg-[#08090B]/50 backdrop-blur-sm py-2 z-10">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={`${item}-${idx}`} className="mx-8 text-xs font-mono text-muted/70">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        <div className="max-w-4xl animate-fade-in">
          <p className="text-sm md:text-base font-semibold tracking-[0.2em] text-muted uppercase mb-6">
            Financial Analyst • Market Risk & Trading Strategist
          </p>

          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-8">
            Bridging Quantitative <br className="hidden md:block" /> Risk & Market Execution.
          </h1>

          <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed mb-12">
            Helping US, UK, and European financial firms, prop desks, and fintech founders turn complex market data
            into actionable trading strategies, automated risk models, and institutional-grade financial analytics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-20">
            <a
              href="#services"
              className="bg-foreground text-background px-8 py-4 rounded-full text-sm font-semibold text-center hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
            >
              Explore Freelance Services →
            </a>
            <a
              href="#blogs"
              className="bg-transparent text-foreground px-8 py-4 rounded-full text-sm font-semibold text-center hover:bg-foreground hover:text-background border border-border transition-all duration-300"
            >
              Read Market Insights
            </a>
          </div>

          {/* Trust Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-border">
            {trustItems.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-muted">
                <span className="text-foreground text-xs">◆</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}