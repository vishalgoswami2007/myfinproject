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