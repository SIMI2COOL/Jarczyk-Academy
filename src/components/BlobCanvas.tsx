"use client";

import { useEffect, useRef } from "react";

export default function BlobCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const c = canvas as HTMLCanvasElement;

    const ctx = c.getContext("2d") as CanvasRenderingContext2D;

    let raf = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      c.width = Math.floor(window.innerWidth * DPR);
      c.height = Math.floor(window.innerHeight * DPR);
      c.style.width = `${window.innerWidth}px`;
      c.style.height = `${window.innerHeight}px`;
      ctx.scale(DPR, DPR);
    }
    resize();
    window.addEventListener("resize", resize);

    const blobs = [
      { x: 200, y: 220, r: 240, color: "#E10D29", phase: Math.random() * Math.PI * 2, alpha: 0.10 },
      { x: 900, y: 480, r: 280, color: "#E10D29", phase: Math.random() * Math.PI * 2, alpha: 0.08 },
      { x: 700, y: 160, r: 220, color: "#E10D29", phase: Math.random() * Math.PI * 2, alpha: 0.12 },
    ];

    function drawBlob(cx: number, cy: number, baseR: number, color: string, t: number, alpha = 0.12) {
      const points = 24;
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2;
        const wobble = Math.sin(angle * 3 + t) * 18 + Math.sin(angle * 1.2 + t * 0.7) * 10;
        const r = baseR + wobble;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.filter = "blur(40px)";
      ctx.globalAlpha = alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.filter = "none";
    }

    function tick(now: number) {
      ctx.clearRect(0, 0, c.width, c.height);
      const t = now * 0.0015;
      for (const b of blobs) {
        const x = (b.x + Math.sin(t + b.phase) * 40) % (window.innerWidth + b.r);
        const y = (b.y + Math.cos(t * 0.8 + b.phase) * 30) % (window.innerHeight + b.r);
        drawBlob(x, y, b.r, b.color, t + b.phase, b.alpha ?? 0.12);
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} id="blobs" className="fixed inset-0 -z-10 opacity-60" />;
}


