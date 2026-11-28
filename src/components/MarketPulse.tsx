// src/components/MarketPulse.tsx
"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function generateData() {
  let value = 100;
  const data = [];
  for (let i = 0; i < 30; i++) {
    value = value + Math.random() * 4 - 1;
    data.push({ name: `Day ${i + 1}`, value: Math.round(value * 100) / 100 });
  }
  return data;
}

const data = generateData();

export default function MarketPulse() {
  return (
    <section className="py-24 border-t border-border/50 bg-[#08090B] overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F3EF_1px,transparent_1px),linear-gradient(to_bottom,#F5F3EF_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-4">
              Live Market Pulse
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Performance in motion.</h2>
          </div>

          <div className="flex gap-8">
            <div>
              <p className="text-xs text-muted mb-1">Strategy Return</p>
              <p className="text-2xl font-mono text-[#4ADE80]">+42.8%</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-1">Sharpe Ratio</p>
              <p className="text-2xl font-mono text-foreground">1.87</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-1">Max Drawdown</p>
              <p className="text-2xl font-mono text-[#F87171]">-8.4%</p>
            </div>
          </div>
        </div>

        <div className="bg-[#121418] border border-border rounded-2xl p-6 h-[400px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F5F3EF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F5F3EF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="name"
                stroke="#F5F3EF"
                opacity={0.3}
                tick={{ fill: "#F5F3EF", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#F5F3EF"
                opacity={0.3}
                tick={{ fill: "#F5F3EF", fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                domain={["dataMin - 10", "dataMax + 10"]}
              />
              <CartesianGrid strokeDasharray="3 3" stroke="#F5F3EF" opacity={0.05} vertical={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#08090B",
                  border: "1px solid rgba(245, 243, 239, 0.12)",
                  borderRadius: "8px",
                  color: "#F5F3EF",
                }}
                itemStyle={{ color: "#F5F3EF" }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#F5F3EF"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>

          <div className="absolute top-6 right-6 bg-[#08090B]/80 backdrop-blur-md border border-border rounded-full px-4 py-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
            <span className="text-xs font-semibold tracking-wider text-foreground">Live Simulation</span>
          </div>
        </div>
      </div>
    </section>
  );
}