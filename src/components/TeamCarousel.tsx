"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "./GlassCard";

type TeamImage = {
  src: string;
  name?: string;
  alt: string;
};

const IMAGES: TeamImage[] = [
  { src: "/team/IMG_2194.jpg", name: undefined, alt: "Profesor – portret" },
  { src: "/team/Untitled9_20251109160357.png", name: "Janek", alt: "Profesor Janek – portret" },
  { src: "/team/Untitled9_20251109160412.png", name: "Aleksandra", alt: "Profesor Aleksandra – portret" },
  { src: "/team/Untitled9_20251109160428.png", name: "Maja", alt: "Profesor Maja – portret" },
  { src: "/team/Untitled9_20251109160459.png", name: "Gabriela", alt: "Profesor Gabriela – portret" },
  { src: "/team/Untitled9_20251109160600.png", name: "Gaja", alt: "Profesor Gaja – portret" },
];

export default function TeamCarousel() {
  const [index, setIndex] = useState(0);
  const current = IMAGES[index];
  const isTeamImage = index === 0; // IMG_2194.jpg

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % IMAGES.length);
    }, 3500);
    return () => clearInterval(id);
  }, []);

  // Preload the next slide image to avoid delay on transition
  useEffect(() => {
    const nextIdx = (index + 1) % IMAGES.length;
    const img = new Image();
    img.decoding = "async";
    img.loading = "eager";
    img.src = IMAGES[nextIdx].src;
  }, [index]);

  const next = () => setIndex((i) => (i + 1) % IMAGES.length);
  const prev = () => setIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);

  return (
    <div className="relative mx-auto max-w-3xl">
      <GlassCard className="overflow-hidden p-0">
        <div
          className="relative w-full"
          style={{ aspectRatio: "5044 / 3466" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4 }}
              className="h-full w-full"
            >
              <img
                src={IMAGES[index].src}
                alt={IMAGES[index].alt}
                className="h-full w-full object-contain"
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={index === 0 ? "high" : "low"}
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="px-4 pb-2 pt-4 text-center">
          <p className="text-sm opacity-70">{isTeamImage ? "Zespół" : "Prof."}</p>
          {!isTeamImage && current.name ? (
            <p className="brand-name text-xl">{current.name}</p>
          ) : null}
        </div>
        <div className="flex items-center justify-between p-3 pt-0">
          <button onClick={prev} aria-label="Poprzednie" className="rounded-full border px-4 py-2 hover:bg-white/40">◀</button>
          <div className="flex gap-1">
            {IMAGES.map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${i === index ? "bg-[var(--brand-red)]" : "bg-black/20"}`}
              />
            ))}
          </div>
          <button onClick={next} aria-label="Następne" className="rounded-full border px-4 py-2 hover:bg-white/40">▶</button>
        </div>
      </GlassCard>
    </div>
  );
}


