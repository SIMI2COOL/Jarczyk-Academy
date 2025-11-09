"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/o-nas", label: "O nas" },
  { href: "/kursy", label: "Kursy" },
  { href: "/cennik", label: "Cennik" },
  { href: "/#opinie", label: "Opinie" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav className="glass mx-auto mt-4 flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="brand-name text-xl tracking-tight">
          <span className="text-[var(--brand-red)]">Jarczyk</span>{" "}
          <span>Academy</span>
        </Link>

        <button
          className="md:hidden rounded-full border px-4 py-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Otwórz menu"
        >
          Menu
        </button>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-full px-4 py-2 hover:bg-white/40"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/kontakt"
              className="rounded-full bg-[var(--brand-red)] px-5 py-2 text-white hover:shadow-xl hover:shadow-red-500/25 transition-all"
            >
              Zapisz się na darmową lekcję
            </Link>
          </li>
        </ul>
      </nav>

      {open && (
        <div className="glass mx-4 mt-2 rounded-3xl p-4 md:hidden">
          <ul className="flex flex-col gap-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-2xl px-4 py-3 hover:bg-white/40"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/kontakt"
                className="block rounded-full bg-[var(--brand-red)] px-5 py-3 text-center text-white"
                onClick={() => setOpen(false)}
              >
                Zapisz się na darmową lekcję
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}


