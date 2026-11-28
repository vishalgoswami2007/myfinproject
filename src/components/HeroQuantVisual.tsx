// src/components/HeroQuantVisual.tsx

import React, { useEffect, useRef } from "react";

const HeroQuantVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const dpr = window.devicePixelRatio || 1;
    const size = 520;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const numPoints = 180;
    const radius = 195;
    const points: { x: number; y: number; z: number; pulse: number }[] = [];

    // Fibonacci sphere distribution
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      points.push({
        x: Math.cos(theta) * r * radius,
        y: y * radius,
        z: Math.sin(theta) * r * radius,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    let angleY = 0;
    let angleX = 0.25;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / size - 0.5) * 0.6;
      mouseY = ((e.clientY - rect.top) / size - 0.5) * 0.6;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      angleY += 0.003 + mouseX * 0.01;
      const currentAngleX = angleX + mouseY * 0.3;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(currentAngleX);
      const sinX = Math.sin(currentAngleX);

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = 400 / (400 + z2);
        return {
          x: size / 2 + x1 * scale,
          y: size / 2 + y2 * scale,
          z: z2,
          scale,
          pulse: p.pulse,
        };
      });

      // Draw lattice lines
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 48 && projected[i].z < 80 && projected[j].z < 80) {
            const alpha = (1 - dist / 48) * 0.16;
            ctx.strokeStyle = `rgba(245, 243, 239, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      const time = Date.now() * 0.002;
      projected.forEach((p, idx) => {
        const depthAlpha = Math.max(0.12, (radius - p.z) / (2 * radius));
        const isHighlight = idx % 17 === 0;
        const glow = isHighlight ? (Math.sin(time + p.pulse) + 1) * 0.5 : 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, isHighlight ? 2.4 * p.scale : 1.3 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = isHighlight
          ? `rgba(245, 243, 239, ${0.4 + glow * 0.6})`
          : `rgba(245, 243, 239, ${depthAlpha * 0.75})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center w-full h-full select-none">
      <div
        className="absolute w-95 h-95 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(245,243,239,0.06) 0%, rgba(8,9,11,0) 70%)",
        }}
      />
      <canvas ref={canvasRef} style={{ width: "520px", height: "520px" }} />
    </div>
  );
};

export default HeroQuantVisual;