// src/lib/data.ts

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  status: string;
  expectedRelease: string;
}

export const projects: Project[] = [
  {
    id: "alphaguard",
    title: "AlphaGuard",
    subtitle: "Institutional Portfolio Risk & VaR Engine",
    description:
      "Automated Multi-Asset Risk Management System using Python, SciPy, and Power BI. Features 95% & 99% VaR, CVaR, Maximum Drawdown, and Stress-Testing modules.",
    tech: ["Python", "SciPy", "Power BI"],
    status: "In Development",
    expectedRelease: "Q3 2026",
  },
  {
    id: "executionpulse",
    title: "ExecutionPulse",
    subtitle: "Brokerage Order-Flow & Client Churn Analytics",
    description:
      "Fintech Brokerage Intelligence System built on PostgreSQL and Python. Includes RFM Segmentation, Predictive Churn Scoring, and Revenue Dashboard.",
    tech: ["SQL", "Python", "Power BI"],
    status: "In Development",
    expectedRelease: "Q4 2026",
  },
  {
    id: "stratforge",
    title: "StratForge",
    subtitle: "Automated Swing-Trading Backtester & Screener",
    description:
      "Systematic Trading Research Engine using Backtrader/VectorBT. Tests strategies across 10 years of NIFTY 500 data with Walk-Forward Optimization.",
    tech: ["Python", "Backtrader", "Pandas"],
    status: "In Development",
    expectedRelease: "Q1 2027",
  },
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Data & Automation",
    skills: [
      "Advanced Excel (XLOOKUP, Power Query, VBA)",
      "SQL (CTEs, Window Functions)",
      "Power BI (DAX, Star Schema)",
      "Python (Pandas, NumPy, yfinance)",
    ],
  },
  {
    title: "Financial & Business Analysis",
    skills: [
      "Core Financial Analysis (DCF, Ratio Analysis)",
      "Business Acumen & Problem Framing",
      "Data Storytelling & Executive Communication",
      "Unit Economics & P&L Forecasting",
    ],
  },
  {
    title: "Markets & Risk",
    skills: [
      "Market Mechanics & Order Flow (F&O Chain, OI, IV)",
      "Risk Management (VaR, CVaR, Drawdown Control)",
      "Technical & Price Action (Multi-TF, VCP, Volume Profile)",
      "Quant & Backtesting (Sharpe, Sortino, Walk-Forward)",
      "Derivatives & Greeks (Delta, Gamma, Hedged Spreads)",
    ],
  },
  {
    title: "Consulting & Execution",
    skills: [
      "International Client Acquisition (Cold Outreach, Pitching)",
      "Proposal Writing & Scope Management",
      "Stakeholder & Desk Communication",
      "Behavioral Discipline & Personal Capital",
    ],
  },
];

export const skillMarqueeRow1 = [
  "Advanced Excel (XLOOKUP, Power Query, VBA)",
  "SQL (CTEs, Window Functions)",
  "Power BI (DAX, Star Schema)",
  "Python (Pandas, NumPy, yfinance)",
  "Core Financial Analysis (DCF, Ratio Analysis)",
  "Business Acumen & Problem Framing",
  "Data Storytelling & Executive Communication",
  "Unit Economics & P&L Forecasting",
];

export const skillMarqueeRow2 = [
  "Market Mechanics & Order Flow (F&O Chain, OI, IV)",
  "Risk Management (VaR, CVaR, Drawdown Control)",
  "Technical & Price Action (Multi-TF, VCP, Volume Profile)",
  "Quant & Backtesting (Sharpe, Sortino, Walk-Forward)",
  "Derivatives & Greeks (Delta, Gamma, Hedged Spreads)",
  "International Client Acquisition (Cold Outreach)",
  "Proposal Writing & Scope Management",
  "Behavioral Discipline & Personal Capital",
];

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  description: string;
  category: string;
  coverGradient: string; // Professional cover styling
  content: string; // Full blog text (markdown style)
}

export const blogPosts: BlogPost[] = [
  {
    id: "live-brokerage-desk-lessons",
    title: "What Sitting on a Live Brokerage Desk Taught Me About Why 90% of Retail Traders Lose",
    date: "March 19, 2026",
    readTime: "8 min read",
    category: "Market Structure",
    description: "My firsthand observations on order flow, over-leveraging, and why risk management beats prediction every single time.",
    coverGradient: "from-blue-900/40 via-[#121418] to-[#08090B]",
    content: `
      Sitting on the live brokerage floor at Anand Rathi completely changed my perspective on the markets. Before this, like most retail traders, I was obsessed with "predicting" the next move. But the desk taught me something brutal and beautiful: **The market doesn't care about your prediction.**

      ## The Illusion of Over-Leveraging
      Every day, I watched retail accounts blow up. Not because they were always wrong, but because they were right with too much leverage. When a trader takes a 10x or 50x position, the market doesn't need to go against them by 50% to wipe them out—a mere 2% noise move will trigger a margin call.

      ## Order Flow vs. Retail Bias
      Retail traders look at indicators. The desk looks at the DOM (Depth of Market) and order flow. When you see lakhs of shares being dumped at the bid, you realize that price action is just a symptom. The real story is liquidity.

      ## The Golden Rule: Risk First, Profit Later
      The survivors on that desk weren't the best predictors. They were the best risk managers. They sized their positions so that even a 5-trade losing streak wouldn't hurt their capital. If you want to survive, stop asking "How much can I make?" and start asking "How much can I lose?"
    `
  },
  {
    id: "rule-based-swing-trading",
    title: "Building a Rule-Based Swing Trading System That Survives a 9-to-5 Analyst Schedule",
    date: "March 26, 2026",
    readTime: "6 min read",
    category: "Trading Systems",
    description: "How I combine daily timeframe price action, GTT orders, and strict position sizing without staring at screens all day.",
    coverGradient: "from-emerald-900/40 via-[#121418] to-[#08090B]",
    content: `
      Being a full-time analyst means I cannot stare at 1-minute charts all day. That's a recipe for burnout and bad decisions. The solution? A fully rule-based swing trading system.

      ## The 3-Step System
      1. **The Daily Scan:** Every evening, I use a Python script (or a screener) to find stocks showing volatility contraction and moving average trends.
      2. **The Setup:** I only trade on the Daily timeframe. The entry, stop loss, and target are pre-defined before the market opens.
      3. **The Execution:** I use GTT (Good Till Triggered) orders. Once I place the trade, I don't touch it.

      ## The Power of "Doing Nothing"
      The biggest edge of this system is that it removes emotion. You don't sit in front of the screen, so you don't see the scary intraday wicks. You trust your backtest and let the statistics play out over 100 trades.
    `
  },
  {
    id: "ai-python-risk-management",
    title: "The Rise of AI & Python in Modern Risk Management: Why Traditional Excel Alone Isn't Enough",
    date: "September 12, 2026",
    readTime: "7 min read",
    category: "Fintech & Risk",
    description: "My take on how fintech and global trading desks in London, Frankfurt, and New York are automating risk workflows.",
    coverGradient: "from-purple-900/40 via-[#121418] to-[#08090B]",
    content: `
      If you walk into a top-tier hedge fund in London today, you won't see analysts manually updating Excel sheets. You will see Python scripts pulling data via APIs and calculating risk metrics in real-time.

      ## Excel's Limitation
      Excel is great for static modeling, but it fails when you need to process 10 million rows of tick data or calculate Value-at-Risk (VaR) on a rolling basis. It crashes, it slows down, and it's prone to human error.

      ## Python & Automation
      By moving to Python (Pandas, NumPy, SciPy), risk desks can:
      - Automate VaR and Expected Shortfall (CVaR) calculations.
      - Run Monte Carlo simulations for stress testing.
      - Connect directly to live market data feeds.

      The future of risk management isn't Excel—it's code. And analysts who don't learn Python will be left behind.
    `
  },
  {
    id: "var-drawdown-control-frm",
    title: "Value-at-Risk (VaR) & Drawdown Control: Institutional Risk Rules Every Independent Trader Should Steal",
    date: "November 21, 2026",
    readTime: "9 min read",
    category: "Risk Management",
    description: "Breaking down core FRM risk concepts into practical, everyday portfolio protection rules.",
    coverGradient: "from-red-900/40 via-[#121418] to-[#08090B]",
    content: `
      The FRM (Financial Risk Manager) curriculum is intense, but the core concepts are incredibly practical for retail traders. Here are two concepts you must apply.

      ## 1. Value-at-Risk (VaR)
      VaR answers the question: "What is the maximum I can lose over the next X days with 95% confidence?" If your portfolio VaR is ₹10,000, it means 95% of the time, your daily loss will not exceed ₹10,000.

      ## 2. Maximum Drawdown (MDD)
      MDD is the peak-to-trough decline. If your account goes from ₹1,00,000 to ₹70,000, your MDD is 30%. Institutional desks have strict limits (e.g., max 10% drawdown). You should too.

      ## The Kelly Criterion
      Don't just trade randomly. Use position sizing formulas like the Kelly Criterion to ensure you never over-allocate to a single trade.
    `
  },
  {
    id: "data-driven-analysts-vs-gut-feel",
    title: "Why US & European Prop Desks Prefer Data-Driven Analysts Over Gut-Feel Traders",
    date: "November 27, 2026",
    readTime: "5 min read",
    category: "Hiring & Careers",
    description: "A deep dive into the hiring shift across London and New York, and how mastering Python/SQL is now the ultimate edge for global finance careers.",
    coverGradient: "from-amber-900/40 via-[#121418] to-[#08090B]",
    content: `
      I've spoken to traders and recruiters across London and New York, and the trend is undeniable: "Gut-feel" trading is dead. Prop desks want analysts who can code, query databases, and prove their edge statistically.

      ## Why Data Matters
      When you apply for a quant or trading role, they don't ask "What's your view on Nifty?" They ask: "How would you backtest a mean-reversion strategy on the S&P 500?"

      ## The Skills You Need
      - **Python:** For data analysis and backtesting.
      - **SQL:** For pulling historical market data.
      - **Power BI/Tableau:** For visualising strategies to management.

      The bar has been raised. If you want to compete globally, you need to be an analyst first, and a trader second.
    `
  }
];