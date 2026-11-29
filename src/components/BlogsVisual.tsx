// src/components/BlogsVisual.tsx
"use client";

import { useEffect, useRef } from "react";

const symbols = [
  { label: "NIFTY 50", value: "22,450.20", change: "+0.85%", isUp: true },
  { label: "S&P 500", value: "5,254.35", change: "+0.42%", isUp: true },
  { label: "BTC/USD", value: "67,432.10", change: "-1.20%", isUp: false },
  { label: "US10Y", value: "4.28%", change: "+0.05%", isUp: true },
  { label: "GOLD", value: "2,158.40", change: "+0.15%", isUp: true },
  { label: "EUR/USD", value: "1.0842", change: "-0.12%", isUp: false },
  { label: "VIX", value: "13.45", change: "-2.10%", isUp: false },
  { label: "NIFTY BANK", value: "47,890.50", change: "+1.10%", isUp: true },
];

export default function BlogsVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = window.devicePixelRatio || 1;
    
    // Canvas ko parent div ke size ke barabar set karo
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth * dpr;
        canvas.height = parent.clientHeight * dpr;
        ctx.scale(dpr, dpr);
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Generate floating text data
    const items: { x: number; y: number; speed: number; symbol: typeof symbols[0] }[] = [];
    const numItems = 30;

    for (let i = 0; i < numItems; i++) {
      items.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: Math.random() * 0.5 + 0.2,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
      
      items.forEach((item) => {
        // Move text to the right
        item.x += item.speed;
        
        // Reset if goes off screen
        if (item.x > canvas.width / dpr) {
          item.x = -200;
          item.y = Math.random() * (canvas.height / dpr);
          item.symbol = symbols[Math.floor(Math.random() * symbols.length)];
        }

        ctx.font = "12px 'Inter', sans-serif";
        ctx.textBaseline = "middle";

        // Draw Symbol
        ctx.fillStyle = "rgba(245, 243, 239, 0.15)"; // Muted off-white
        ctx.fillText(item.symbol.label, item.x, item.y);

        // Draw Value
        const labelWidth = ctx.measureText(item.symbol.label).width;
        ctx.fillStyle = "rgba(245, 243, 239, 0.25)"; // Slightly brighter
        ctx.fillText(item.symbol.value, item.x + labelWidth + 10, item.y);

        // Draw Change
        const valueWidth = ctx.measureText(item.symbol.value).width;
        ctx.fillStyle = item.symbol.isUp ? "rgba(74, 222, 128, 0.3)" : "rgba(248, 113, 113, 0.3)"; // Subtle green/red
        ctx.fillText(item.symbol.change, item.x + labelWidth + valueWidth + 20, item.y);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <canvas ref={canvasRef} className="w-full h-full opacity-60" />
      {/* Gradient Overlay for fade effect */}
      <div className="absolute inset-0 bg-linear-to-b from-[#08090B] via-transparent to-[#08090B]" />
    </div>
  );
}