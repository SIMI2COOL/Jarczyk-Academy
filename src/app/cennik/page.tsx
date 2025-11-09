import GlassCard from "@/components/GlassCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cennik kursów językowych | Jarczyk Academy",
  description: "Ceny kursów: Pakiet Start 399 PLN/mies, Intensywny 799 PLN/mies, lekcje indywidualne 149 PLN/godz.",
  alternates: { canonical: "/cennik" },
  keywords: ["cennik kursów", "cennik niemiecki", "cennik hiszpański", "Kraków", "lekcje indywidualne"],
};
const TIERS = [
  {
    name: "Pakiet Start",
    price: "399 PLN/mies",
    features: ["4 lekcje grupowe"],
    recommended: false,
  },
  {
    name: "Pakiet Intensywny",
    price: "799 PLN/mies",
    features: ["8 lekcji + konwersacje"],
    recommended: true,
  },
  {
    name: "Lekcje indywidualne",
    price: "149 PLN/godz",
    features: ["Elastyczne terminy"],
    recommended: false,
  },
];

export default function PricingPage() {
  return (
    <main className="mx-auto mt-28 max-w-6xl px-6">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Ile kosztuje kurs niemieckiego lub hiszpańskiego?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Pakiet Start – 399 PLN/mies, Pakiet Intensywny – 799 PLN/mies, lekcje indywidualne – 149 PLN/godz."
                }
              },
              {
                "@type": "Question",
                "name": "Czy są zajęcia online?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Tak, zajęcia prowadzimy online i stacjonarnie w Krakowie."
                }
              }
            ]
          }),
        }}
      />
      <h1 className="text-4xl font-extrabold">Cennik</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {TIERS.map((t) => (
          <GlassCard key={t.name} className="relative">
            {t.recommended ? (
              <span className="absolute -top-3 right-4 rounded-full bg-[var(--brand-red)] px-3 py-1 text-xs font-semibold text-white">
                Polecany
              </span>
            ) : null}
            <h2 className="text-xl font-bold">{t.name}</h2>
            <p className="mt-2 text-2xl font-extrabold">{t.price}</p>
            <ul className="mt-4 list-disc pl-5 opacity-80">
              {t.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </main>
  );
}


