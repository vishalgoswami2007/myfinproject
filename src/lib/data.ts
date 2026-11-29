// src/lib/data.ts

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  status: string;
  expectedRelease: string;
  coverImage: string;     
  caseStudy: string[];    
  repoLink: string;       
  liveLink: string;      
}

export const projects: Project[] = [
  {
    id: "alphaguard",
    title: "AlphaGuard",
    subtitle: "Institutional Portfolio Risk & VaR Engine",
    description: "Automated Multi-Asset Risk Management System using Python, SciPy, and Power BI.",
    tech: ["Python", "SciPy", "Power BI"],
    status: "In Development",
    expectedRelease: "Q3 2026",
    coverImage: "https://images.unsplash.com/photo-1629339942248-45d4b10c8c2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    caseStudy: [
      "AlphaGuard is designed to answer the most critical question for any fund manager: 'What is my worst-case scenario?' It calculates Value-at-Risk (VaR) at 95% and 99% confidence levels, along with Expected Shortfall (CVaR) and Maximum Drawdown.",
      "The system includes a comprehensive stress-testing module that simulates historical crashes (like 2008 and COVID-2020) to see how the portfolio would perform under extreme market conditions.",
      "A custom Power BI dashboard connects directly to the Python backend, providing a dark-mode institutional view with risk heatmaps, correlation matrices, and volatility alerts."
    ],
    repoLink: "#",
    liveLink: "#"
  },
  {
    id: "executionpulse",
    title: "ExecutionPulse",
    subtitle: "Brokerage Order-Flow & Client Churn Analytics",
    description: "Fintech Brokerage Intelligence System built on PostgreSQL and Python.",
    tech: ["SQL", "Python", "Power BI"],
    status: "In Development",
    expectedRelease: "Q4 2026",
    coverImage: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    caseStudy: [
      "Built from firsthand experience on the brokerage floor, ExecutionPulse analyzes over 50,000 simulated client trades to identify behavioral patterns that lead to account blow-ups.",
      "Using complex SQL queries (CTEs, Window Functions) and Python's Random Forest models, the system predicts which clients are at high risk of churning due to over-leveraging.",
      "The final output is a Power BI Revenue & Retention Dashboard that helps management track ARPU (Average Revenue Per User) and trigger automated risk alerts for high-risk traders."
    ],
    repoLink: "#",
    liveLink: "#"
  },
  {
    id: "stratforge",
    title: "StratForge",
    subtitle: "Automated Swing-Trading Backtester & Screener",
    description: "Systematic Trading Research Engine using Backtrader/VectorBT.",
    tech: ["Python", "Backtrader", "Pandas"],
    status: "In Development",
    expectedRelease: "Q1 2027",
    coverImage: "https://plus.unsplash.com/premium_photo-1681487769650-a0c3fbaed85a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    caseStudy: [
      "StratForge is a rule-based backtesting engine designed to eliminate emotion from swing trading. It tests strategies across 10 years of NIFTY 500 data, accounting for slippage and brokerage charges.",
      "The core feature is Walk-Forward Optimization (WFO), which proves that a strategy isn't just curve-fitted to past data but actually survives different market cycles (Bull, Bear, and Sideways).",
      "An automated Python script generates a daily 'Tear-Sheet' (Excel/PDF) highlighting the top 5 high-probability setups based on Volatility Contraction and Moving Average trends."
    ],
    repoLink: "#",
    liveLink: "#"
  }
];

export interface RoadmapStep {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  iconType: "briefcase" | "chart" | "shield" | "graduation" | "target";
}

export const roadmapSteps: RoadmapStep[] = [
  {
    year: "2021 - 2024",
    title: "B.Com (Hons) & Live Desk Exposure",
    subtitle: "The Foundation",
    description: "Started my commerce degree while simultaneously joining Anand Rathi as a brokerage desk assistant. This is where I saw real order-flow, how institutions move capital, and why retail traders get wiped out.",
    iconType: "briefcase",
  },
  {
    year: "2024 - 2025",
    title: "Financial & Business Analyst",
    subtitle: "The Analytical Edge",
    description: "Transitioned into pure analytics. Mastered Excel, SQL, and Power BI. Started building financial models, KPI dashboards, and automating reporting processes for businesses.",
    iconType: "chart",
  },
  {
    year: "2025 - Present",
    title: "FRM (GARP) Track",
    subtitle: "Institutional Risk Management",
    description: "Currently pursuing the Financial Risk Manager (FRM) certification. Learning VaR, CVaR, Stress Testing, and how global banks hedge their portfolios. Combining desk experience with pure quantitative risk.",
    iconType: "shield",
  },
  {
    year: "Future Target",
    title: "Quantitative Risk Strategist",
    subtitle: "Global Impact",
    description: "Aiming to work with top-tier prop desks and fintech firms in London, New York, and Frankfurt. Building automated risk systems that protect capital during market crashes.",
    iconType: "target",
  }
];

export interface DetailedService {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  iconType: "chart" | "code" | "shield" | "pen";
}

export const detailedServices: DetailedService[] = [
  {
    id: "data-analytics",
    title: "Financial & Business Data Analytics",
    tagline: "Turn raw data into boardroom decisions.",
    description: "We build automated, interactive dashboards and financial models that give you a real-time view of your business. Stop wasting hours on manual Excel updates and start focusing on strategy.",
    deliverables: [
      "Power BI KPI Dashboards (Sales, Finance, Operations)",
      "Automated Excel Financial Models (3-statement)",
      "SQL Database Querying & ETL Pipelines",
      "Monthly/Quarterly Reporting Automation"
    ],
    idealFor: "US/UK SMEs, Fintech Startups, and PE-backed companies needing investor-grade reporting.",
    iconType: "chart",
  },
  {
    id: "quant-research",
    title: "Trading Strategy & Quantitative Research",
    tagline: "Data-backed edge. Zero emotions.",
    description: "We validate your trading ideas using rigorous Python backtesting. Whether you are a prop desk or an independent trader, we help you build rule-based systems that survive real market conditions (including slippage and fees).",
    deliverables: [
      "Python Backtesting Engine (Backtrader/VectorBT)",
      "Walk-Forward Optimization & Monte Carlo Sims",
      "Drawdown & Expectancy Analysis",
      "Rule-Based Swing/Positional Strategy Design"
    ],
    idealFor: "Prop Desks, Family Offices, and HNI Traders looking for statistical edge.",
    iconType: "code",
  },
  {
    id: "risk-auditing",
    title: "Market Risk & Portfolio Auditing",
    tagline: "Protect capital before chasing returns.",
    description: "Institutional risk management for your portfolio. We calculate your Value-at-Risk (VaR), stress-test against 2008/2020 crashes, and build position-sizing frameworks so you never blow up your account.",
    deliverables: [
      "Value-at-Risk (VaR) & Expected Shortfall (CVaR)",
      "Historical Stress Testing (Crash Scenarios)",
      "Position Sizing Frameworks (Kelly, Fixed Fractional)",
      "Correlation & Beta Hedging Strategies"
    ],
    idealFor: "Fund Managers, HNI Portfolios, and Prop Firms requiring institutional risk standards.",
    iconType: "shield",
  },
  {
    id: "research-content",
    title: "Fintech & Market Research Consulting",
    tagline: "Institutional research for global audiences.",
    description: "We write deep-dive equity/derivatives research, market structure analysis, and fintech whitepapers. Perfect for companies that need high-quality content to attract clients or investors.",
    deliverables: [
      "Equity/Derivatives Deep-Dive Reports",
      "Market Structure & Microstructure Analysis",
      "Fintech Whitepapers & Thought Leadership",
      "Data-Driven Blog Posts & Newsletters"
    ],
    idealFor: "Fintech Content Teams, Brokerage Research Desks, and B2B Financial Media.",
    iconType: "pen",
  },
];

export interface DetailedSkill {
  name: string;
  focus: string;
  desc: string;
}

export interface SkillTab {
  id: string;
  label: string;
  iconType: "data" | "finance" | "risk" | "consulting";
  skills: DetailedSkill[];
}

export const detailedSkills: SkillTab[] = [
  {
    id: "data",
    label: "Data & Automation",
    iconType: "data",
    skills: [
      { name: "Python (Pandas, NumPy, SciPy)", focus: "Quant Backtesting & Data Pipelines", desc: "Building automated strategies, risk models, and large-scale data processing." },
      { name: "SQL (PostgreSQL, MySQL)", focus: "Complex Querying & ETL", desc: "Extracting insights from millions of rows using CTEs and Window Functions." },
      { name: "Power BI (DAX, Data Modeling)", focus: "Executive Dashboards", desc: "Designing interactive, boardroom-ready KPI dashboards." },
      { name: "Advanced Excel (VBA, Power Query)", focus: "Financial Modeling", desc: "Automating 3-statement models and dynamic reporting." }
    ]
  },
  {
    id: "finance",
    label: "Financial Analysis",
    iconType: "finance",
    skills: [
      { name: "Financial Modeling & Valuation", focus: "DCF & M&A Modeling", desc: "Building dynamic models for valuation, fundraising, and strategy." },
      { name: "Ratio & Variance Analysis", focus: "P&L & Unit Economics", desc: "Identifying profitability leaks and tracking budget vs. actuals." },
      { name: "Business Acumen", focus: "Strategic Decision Making", desc: "Understanding capital allocation, cash flow, and business drivers." },
      { name: "Data Storytelling", focus: "Executive Communication", desc: "Translating complex datasets into clear, actionable insights for C-level." }
    ]
  },
  {
    id: "risk",
    label: "Markets & Risk (FRM)",
    iconType: "risk",
    skills: [
      { name: "Risk Metrics (VaR, CVaR, MDD)", focus: "Portfolio Protection", desc: "Stress-testing portfolios against historical crashes and volatility." },
      { name: "Order Flow & Market Microstructure", focus: "Execution Mechanics", desc: "Analyzing F&O chain, liquidity, and slippage dynamics." },
      { name: "Quant Backtesting", focus: "Strategy Validation", desc: "Walk-forward optimization, Sharpe, Sortino, and Monte Carlo simulations." },
      { name: "Derivatives & Greeks", focus: "Hedging Strategies", desc: "Using Delta, Gamma, Theta, and Vega for structured hedging." }
    ]
  },
  {
    id: "consulting",
    label: "Consulting & Execution",
    iconType: "consulting",
    skills: [
      { name: "Client Acquisition", focus: "B2B Pitching", desc: "Cold outreach, proposal writing, and international client management." },
      { name: "Scope Management", focus: "Project Delivery", desc: "Fixed vs. hourly pricing, timeline management, and avoiding scope creep." },
      { name: "Stakeholder Communication", focus: "Desk & Executive", desc: "Working under pressure with senior traders and global founders." },
      { name: "Behavioral Discipline", focus: "Risk Psychology", desc: "Strict journaling, avoiding revenge trading, and capital preservation." }
    ]
  }
];

// src/lib/data.ts (BlogPost section)

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  description: string;
  coverImage: string; // Unsplash image
  content: string;    // Markdown style content
}

export const blogPosts: BlogPost[] = [
  {
    id: "live-brokerage-desk-lessons",
    title: "What Sitting on a Live Brokerage Desk Taught Me About Why 90% of Retail Traders Lose",
    date: "March 19, 2026",
    readTime: "8 min read",
    category: "Market Structure",
    description: "My firsthand observations on order flow, over-leveraging, and why risk management beats prediction every single time.",
    coverImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=2070&auto=format&fit=crop",
    content: `
Sitting on the live brokerage floor at Anand Rathi completely changed my perspective on the markets. Before this, like most retail traders, I was obsessed with "predicting" the next move. But the desk taught me something brutal and beautiful: **The market doesn't care about your prediction.**

## The Illusion of Over-Leveraging
Every day, I watched retail accounts blow up. Not because they were always wrong, but because they were right with too much leverage. When a trader takes a 10x or 50x position, the market doesn't need to go against them by 50% to wipe them out—a mere 2% noise move will trigger a margin call. 

The desk taught me that leverage is a tool, not a strategy. Professional desks use leverage to optimize capital efficiency, not to gamble. They calculate their risk of ruin before entering a trade.

## Order Flow vs. Retail Bias
Retail traders look at indicators. The desk looks at the DOM (Depth of Market) and order flow. When you see lakhs of shares being dumped at the bid, you realize that price action is just a symptom. The real story is liquidity.

- Retail sees a breakout.
- Institutional desks see a liquidity grab.

When you understand this difference, you stop chasing breakouts and start trading with the smart money.

## The Golden Rule: Risk First, Profit Later
The survivors on that desk weren't the best predictors. They were the best risk managers. They sized their positions so that even a 5-trade losing streak wouldn't hurt their capital. 

If you want to survive in this game, stop asking "How much can I make?" and start asking **"How much can I lose?"**
    `
  },
  {
    id: "rule-based-swing-trading",
    title: "Building a Rule-Based Swing Trading System That Survives a 9-to-5 Analyst Schedule",
    date: "March 26, 2026",
    readTime: "6 min read",
    category: "Trading Systems",
    description: "How I combine daily timeframe price action, GTT orders, and strict position sizing without staring at screens all day.",
    coverImage: "https://plus.unsplash.com/premium_photo-1681487769650-a0c3fbaed85a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    content: `
Being a full-time analyst means I cannot stare at 1-minute charts all day. That's a recipe for burnout and bad decisions. The solution? A fully rule-based swing trading system.

## The 3-Step System
1. **The Daily Scan:** Every evening, I use a Python script (or a screener) to find stocks showing volatility contraction and moving average trends.
2. **The Setup:** I only trade on the Daily timeframe. The entry, stop loss, and target are pre-defined before the market opens.
3. **The Execution:** I use GTT (Good Till Triggered) orders. Once I place the trade, I don't touch it.

## The Power of "Doing Nothing"
The biggest edge of this system is that it removes emotion. You don't sit in front of the screen, so you don't see the scary intraday wicks. You trust your backtest and let the statistics play out over 100 trades.

## Why 9-to-5 Traders Fail
They try to trade like full-time day traders. They overtrade. They revenge trade after a bad day at work. A rule-based swing system forces you to be patient. It's not about being in the market every day; it's about being in the market when the odds are in your favor.
    `
  },
  {
    id: "ai-python-risk-management",
    title: "The Rise of AI & Python in Modern Risk Management: Why Traditional Excel Alone Isn't Enough",
    date: "September 12, 2026",
    readTime: "9 min read",
    category: "Fintech & Risk",
    description: "My take on how fintech and global trading desks in London, Frankfurt, and New York are automating risk workflows.",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    content: `
If you walk into a top-tier hedge fund in London today, you won't see analysts manually updating Excel sheets. You will see Python scripts pulling data via APIs and calculating risk metrics in real-time.

## Excel's Limitation
Excel is great for static modeling, but it fails when you need to process 10 million rows of tick data or calculate Value-at-Risk (VaR) on a rolling basis. It crashes, it slows down, and it's prone to human error.

## Python & Automation
By moving to Python (Pandas, NumPy, SciPy), risk desks can:
- Automate VaR and Expected Shortfall (CVaR) calculations.
- Run Monte Carlo simulations for stress testing.
- Connect directly to live market data feeds.

## The Frankfurt & New York Shift
Global banks are spending millions to migrate their risk infrastructure to cloud-based Python environments. They want analysts who can code, not just model in Excel. If you are a finance student today, learning Python is no longer optional—it's a survival skill.
    `
  },
  {
    id: "var-drawdown-control-frm",
    title: "Value-at-Risk (VaR) & Drawdown Control: Institutional Risk Rules Every Independent Trader Should Steal",
    date: "November 21, 2026",
    readTime: "8 min read",
    category: "Risk Management",
    description: "Breaking down core FRM risk concepts into practical, everyday portfolio protection rules.",
    coverImage: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=2070&auto=format&fit=crop",
    content: `
The FRM (Financial Risk Manager) curriculum is intense, but the core concepts are incredibly practical for retail traders. Here are two concepts you must apply.

## 1. Value-at-Risk (VaR)
VaR answers the question: "What is the maximum I can lose over the next X days with 95% confidence?" If your portfolio VaR is ₹10,000, it means 95% of the time, your daily loss will not exceed ₹10,000.

## 2. Maximum Drawdown (MDD)
MDD is the peak-to-trough decline. If your account goes from ₹1,00,000 to ₹70,000, your MDD is 30%. Institutional desks have strict limits (e.g., max 10% drawdown). You should too.

## The Kelly Criterion
Don't just trade randomly. Use position sizing formulas like the Kelly Criterion to ensure you never over-allocate to a single trade. The goal is not to get rich quick, but to stay in the game long enough to let compounding work.
    `
  },
  {
    id: "data-driven-analysts-vs-gut-feel",
    title: "Why US & European Prop Desks Prefer Data-Driven Analysts Over Gut-Feel Traders",
    date: "November 27, 2026",
    readTime: "7 min read",
    category: "Hiring & Careers",
    description: "A deep dive into the hiring shift across London and New York, and how mastering Python/SQL is now the ultimate edge for global finance careers.",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070&auto=format&fit=crop",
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
  },
  {
    id: "market-microstructure-liquidity",
    title: "Market Microstructure: How Liquidity Pools & Stop Hunts Actually Work",
    date: "November 28, 2026",
    readTime: "8 min read",
    category: "Market Structure",
    description: "Understanding the mechanics behind price manipulation, liquidity sweeps, and why your stop loss gets hit exactly before the move.",
    coverImage: "https://plus.unsplash.com/premium_photo-1664476845274-27c2dabdd7f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    content: `
Have you ever placed a stop loss, only to see the market hit it and then immediately reverse in your favor? It's not bad luck. It's market microstructure and liquidity.

## The Liquidity Pool Concept
Retail traders place their stop losses in obvious places: below support or above resistance. Smart money (institutions) knows this. They need liquidity to fill their large orders.

## The Stop Hunt
When price drops below support, it triggers a cascade of retail stop-losses (which are sell orders). This creates a temporary pool of selling volume. The institutions buy that volume at a discount, absorbing the sell orders, and then drive the price back up.

## How to Trade It
Instead of placing your stop loss exactly at support, place it slightly below the obvious level. Or better yet, wait for the liquidity sweep to happen, and enter after the reversal.
    `
  }
];