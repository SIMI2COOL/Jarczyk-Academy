import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/20">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="brand-name">Jarczyk Academy</p>
            <p className="mt-2 text-sm opacity-80">
              Nauka języków z pasją i polskim sercem.
            </p>
          </div>
          <div>
            <p className="font-semibold">Menu</p>
            <ul className="mt-2 space-y-1 text-sm opacity-80">
              <li><Link href="/o-nas">O nas</Link></li>
              <li><Link href="/kursy">Kursy</Link></li>
              <li><Link href="/cennik">Cennik</Link></li>
              <li><Link href="/kontakt">Kontakt</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Kontakt</p>
            <ul className="mt-2 space-y-1 text-sm opacity-80">
              <li>+48 600 000 000</li>
              <li>kontakt@jarczyk-academy.pl</li>
              <li>Kraków</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-xs opacity-60">
          © {new Date().getFullYear()} Jarczyk Academy. Wszelkie prawa zastrzeżone.
        </p>
      </div>
    </footer>
  );
}


