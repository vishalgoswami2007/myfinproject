// src/components/Hero.tsx

import HeroQuantVisual from "./HeroQuantVisual";
import { Link } from "react-router-dom";
const capabilities = [
  "Quantitative Risk Modeling (VaR, CVaR)",
  "Python Trading Strategy Backtesting",
  "Power BI Executive Dashboards",
  "Financial Modeling & Valuation",
  "Live Order Flow & Market Microstructure",
  "SQL Database Querying & ETL",
  "Portfolio Stress Testing (2008 / COVID)",
  "Fintech Product Analytics",
  "Rule-Based Swing Trading Systems",
  "Advanced Excel Automation (VBA)",
  "Market Research & Content Strategy",
  "Institutional Client Pitching"
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-35 pb-24 md:pt-30 md:pb-32 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F3EF_1px,transparent_1px),linear-gradient(to_bottom,#F5F3EF_1px,transparent_1px)] bg-size[4rem_4rem]" />
      </div>

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-foreground/5 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-6 relative z-20">
        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Left Column - Text */}
          <div className="animate-fade-in">
            <p className="text-sm md:text-base font-semibold tracking-[0.2em] text-muted uppercase mb-6">
              Financial Analyst • Algo-Trading Developer & Trading Strategist | Helping Traders & Startups Automate Strategies , Backtest Models & Manage Market Risk
            </p>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-serif font-bold leading-[1.1] mb-8">
              Bridging Quantitative <br className="hidden md:block" /> Risk & Market Execution.
            </h1>

            <p className="text-lg md:text-xl text-muted max-w-2xl leading-relaxed mb-12">
              Helping US, UK, and European financial firms, prop desks, and fintech founders turn complex market data
              into actionable trading strategies, automated risk models, and institutional-grade financial analytics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/services"
                className="bg-foreground text-background px-8 py-4 rounded-full text-sm font-semibold text-center hover:bg-transparent hover:text-foreground border border-foreground transition-all duration-300"
              >
                Explore Freelance Services →
              </Link>
              <Link
                to="/blogs"
                className="bg-transparent text-foreground px-8 py-4 rounded-full text-sm font-semibold text-center hover:bg-foreground hover:text-background border border-border transition-all duration-300"
              >
                Read Market Insights
              </Link>
            </div>
          </div>

          {/* Right Column - Animation */}
          <div className="hidden lg:flex cursor-pointer justify-center items-center relative">
            <HeroQuantVisual />
          </div>

        </div>

        {/* Trust Strip - Full width below grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-20 border-t border-border">
          {capabilities.map((item) => (
            <div key={item} className="flex items-center gap-6 text-md text-muted">
              <span className="text-foreground text-xs">◆</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}