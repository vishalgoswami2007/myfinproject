// src/components/ProjectsVisual.tsx
"use client";

import { useEffect, useRef } from "react";

export default function ProjectsVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = window.devicePixelRatio || 1;
    
    // Full screen canvas size
    const width = window.innerWidth;
    const height = 600; // Uper wale hero section jitna height
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const columns = Math.floor(width / 40); // Har 40px pe ek column
    const candles: { x: number; y: number; height: number; width: number; isGreen: boolean; speed: number; offset: number }[] = [];

    // Random Candlestick data generate karo
    for (let i = 0; i < columns; i++) {
      candles.push({
        x: i * 40 + 20,
        y: height / 2,
        height: Math.random() * 100 + 50,
        width: 8,
        isGreen: Math.random() > 0.5,
        speed: Math.random() * 0.5 + 0.2,
        offset: Math.random() * Math.PI * 2,
      });
    }

    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      candles.forEach((candle) => {
        // Sine wave motion for floating effect
        const floatY = Math.sin(time * candle.speed + candle.offset) * 30;
        const currentY = candle.y + floatY;

        // Draw the wick (line)
        ctx.strokeStyle = candle.isGreen ? "rgba(74, 222, 128, 0.15)" : "rgba(248, 113, 113, 0.15)"; // Subtle green/red
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(candle.x, currentY - candle.height / 2 - 20);
        ctx.lineTo(candle.x, currentY + candle.height / 2 + 20);
        ctx.stroke();

        // Draw the body (rectangle)
        ctx.fillStyle = candle.isGreen ? "rgba(74, 222, 128, 0.1)" : "rgba(248, 113, 113, 0.1)";
        ctx.fillRect(candle.x - candle.width / 2, currentY - candle.height / 2, candle.width, candle.height);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      <canvas ref={canvasRef} className="w-full h-full opacity-60" />
      {/* Gradient Overlay to fade edges */}
      <div className="absolute inset-0 bg-linear-to-b from-[#08090B] via-transparent to-[#08090B]" />
      <div className="absolute inset-0 bg-linear-to-r from-[#08090B] via-transparent to-[#08090B]" />
    </div>
  );
}