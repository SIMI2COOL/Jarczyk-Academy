"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "./GlassCard";

type Testimonial = {
  quote: string;
  name: string;
  role?: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Najlepsza szkoła! Zajęcia prowadzone z humorem i profesjonalizmem. Czuję realny postęp.",
    name: "Agnieszka",
    role: "Kurs angielskiego B2",
  },
  {
    quote:
      "Małe grupy i duży nacisk na mówienie. W końcu nie boję się rozmawiać!",
    name: "Michał",
    role: "Konwersacje",
  },
  {
    quote:
      "Elastyczne terminy i świetni lektorzy. Polecam każdemu, kto chce szybko ruszyć z miejsca.",
    name: "Karolina",
    role: "Kurs hiszpańskiego A2",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const item = TESTIMONIALS[index];

  return (
    <div id="opinie" className="relative mx-auto max-w-3xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <GlassCard className="text-center">
            <p className="text-lg leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
            <div className="mt-4 text-sm opacity-80">
              <span className="font-semibold">{item.name}</span>
              {item.role ? <span> • {item.role}</span> : null}
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}


