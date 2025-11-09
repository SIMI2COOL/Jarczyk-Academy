"use client";

import GlassCard from "@/components/GlassCard";
import { useState } from "react";

type Course = {
  name: string;
  levels: string;
};

export default function CoursesClient({ courses }: { courses: Course[] }) {
  const [open, setOpen] = useState<Course | null>(null);
  return (
    <>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {courses.map((c) => (
          <GlassCard key={c.name}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold">{c.name}</h2>
                <p className="opacity-70">Poziomy: {c.levels}</p>
              </div>
              <button
                className="rounded-full bg-[var(--brand-red)] px-5 py-3 text-white"
                onClick={() => setOpen(c)}
              >
                Dowiedz się więcej
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="glass max-w-lg p-6">
            <h3 className="text-2xl font-bold">{open.name}</h3>
            <p className="mt-2 opacity-80">Poziomy: {open.levels}</p>
            <p className="mt-4">
              Szczegółowy program dostępny w PDF. Skontaktuj się z nami, aby
              otrzymać materiał dopasowany do Twojego poziomu.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <a
                href="/kontakt"
                className="rounded-full border px-5 py-3 hover:bg-white/40"
              >
                Kontakt
              </a>
              <button
                className="rounded-full bg-[var(--brand-red)] px-5 py-3 text-white"
                onClick={() => setOpen(null)}
              >
                Zamknij
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


