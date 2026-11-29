// src/components/MarketPulse.tsx

import { useEffect, useRef, useState } from "react";

export default function MarketPulse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [price, setPrice] = useState(1000.0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = window.devicePixelRatio || 1;
    
    // Set canvas size
    const width = canvas.parentElement?.clientWidth || 800;
    const height = 400;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Chart data structures
    let candles: { open: number; close: number; high: number; low: number; x: number }[] = [];
    let currentPrice = 1000.0;
    const candleWidth = 10;
    const candleGap = 4;
    const maxCandles = Math.floor(width / (candleWidth + candleGap));
    
    // Initialize with some historical candles
    for (let i = 0; i < maxCandles; i++) {
      const open = currentPrice;
      const close = open + (Math.random() - 0.5) * 20;
      const high = Math.max(open, close) + Math.random() * 10;
      const low = Math.min(open, close) - Math.random() * 10;
      candles.push({
        open,
        close,
        high,
        low,
        x: i * (candleWidth + candleGap),
      });
      currentPrice = close;
    }

    let lastUpdate = Date.now();
    let tickCounter = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const now = Date.now();
      
      // Update price and candles every 100ms
      if (now - lastUpdate > 100) {
        tickCounter++;
        const lastCandle = candles[candles.length - 1];
        
        // Simulate realistic price movement
        const volatility = 5;
        const change = (Math.random() - 0.48) * volatility; 
        const newPrice = lastCandle.close + change;
        
        lastCandle.close = newPrice;
        lastCandle.high = Math.max(lastCandle.high, newPrice);
        lastCandle.low = Math.min(lastCandle.low, newPrice);
        
        setPrice(newPrice);

        // Create new candle every 5 ticks (500ms)
        if (tickCounter % 5 === 0) {
          candles.shift();
          const newOpen = newPrice;
          const newClose = newOpen + (Math.random() - 0.5) * 10;
          candles.push({
            open: newOpen,
            close: newClose,
            high: Math.max(newOpen, newClose) + Math.random() * 5,
            low: Math.min(newOpen, newClose) - Math.random() * 5,
            x: lastCandle.x + (candleWidth + candleGap),
          });
          
          // Shift x positions left to create scrolling effect
          candles.forEach((c, idx) => {
            c.x = idx * (candleWidth + candleGap);
          });
        }
        lastUpdate = now;
      }

      // Calculate min/max for Y-axis scaling
      let minPrice = Infinity;
      let maxPrice = -Infinity;
      candles.forEach(c => {
        minPrice = Math.min(minPrice, c.low);
        maxPrice = Math.max(maxPrice, c.high);
      });
      
      // Add padding
      const range = maxPrice - minPrice;
      minPrice -= range * 0.1;
      maxPrice += range * 0.1;
      const priceRange = maxPrice - minPrice;

      const getY = (val: number) => {
        return height - 40 - ((val - minPrice) / priceRange) * (height - 80);
      };

      // Draw Grid
      ctx.strokeStyle = "rgba(245, 243, 239, 0.05)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        const y = 40 + (i * (height - 80)) / 4;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Candles
      candles.forEach(c => {
        const x = c.x + candleWidth / 2;
        const yOpen = getY(c.open);
        const yClose = getY(c.close);
        const yHigh = getY(c.high);
        const yLow = getY(c.low);

        const isBullish = c.close >= c.open;
        
        // Wick (Line)
        ctx.strokeStyle = isBullish ? "rgba(245, 243, 239, 0.5)" : "rgba(245, 243, 239, 0.2)"; 
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, yHigh);
        ctx.lineTo(x, yLow);
        ctx.stroke();

        // Body (Rectangle)
        const bodyHeight = Math.max(Math.abs(yClose - yOpen), 2); // Min 2px height
        const bodyY = Math.min(yOpen, yClose);
        
        if (isBullish) {
          // White Candle
          ctx.fillStyle = "#F5F3EF"; // Pure Off-White
        } else {
          // Black/Dark Candle
          ctx.fillStyle = "#08090B"; // Midnight Black (with border)
          ctx.strokeStyle = "#F5F3EF"; // Outline for visibility
          ctx.lineWidth = 1;
        }

        ctx.fillRect(c.x, bodyY, candleWidth, bodyHeight);
        if (!isBullish) {
          ctx.strokeRect(c.x, bodyY, candleWidth, bodyHeight);
        }
      });

      // Draw Price Line (Current Price)
      const currentY = getY(candles[candles.length - 1].close);
      ctx.strokeStyle = "rgba(245, 243, 239, 0.3)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(0, currentY);
      ctx.lineTo(width, currentY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Price Tag
      ctx.fillStyle = "#F5F3EF";
      ctx.fillRect(width - 90, currentY - 12, 85, 24);
      ctx.fillStyle = "#08090B";
      ctx.font = "bold 12px monospace";
      ctx.fillText(candles[candles.length - 1].close.toFixed(2), width - 80, currentY + 4);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section className="py-24 border-t border-border/50 bg-[#08090B] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 border-b border-border/50 pb-6">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> Live Market Pulse
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Vishal Capital Ltd. <span className="text-muted text-xl md:text-2xl font-normal ml-2">| Alpha Strategy</span>
            </h2>
          </div>
          
          <div className="flex gap-8">
            <div>
              <p className="text-xs text-muted mb-1 uppercase tracking-wider">Index Price</p>
              <p className="text-3xl font-mono text-foreground">{price.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-1 uppercase tracking-wider">24H Change</p>
              <p className="text-3xl font-mono text-white">+14.82%</p>
            </div>
            <div>
              <p className="text-xs text-muted mb-1 uppercase tracking-wider">Sharpe</p>
              <p className="text-3xl font-mono text-foreground">1.92</p>
            </div>
          </div>
        </div>

        {/* Chart Container */}
        <div className="bg-[#121418] border border-border rounded-2xl p-4 md:p-6 w-full h-112.5 relative shadow-2xl">
          <canvas ref={canvasRef} className="w-full h-full" />
        </div>
        
        <div className="mt-4 flex justify-between text-xs text-muted font-mono">
          <span>* Simulated institutional data feed.</span>
          <span>Updates every 100ms</span>
        </div>
      </div>
    </section>
  );
}