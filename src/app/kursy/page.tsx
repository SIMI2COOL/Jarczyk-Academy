import GlassCard from "@/components/GlassCard";
import CoursesClient from "./CoursesClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kursy językowe: niemiecki i hiszpański | Jarczyk Academy",
  description: "Kursy niemieckiego (A1–C2) i hiszpańskiego (A1–B1) w Krakowie i online.",
  alternates: { canonical: "/kursy" },
  keywords: ["kurs niemieckiego", "kurs hiszpańskiego", "Kraków", "A1", "B2", "online"],
};
type Course = {
  name: string;
  levels: string;
};

const COURSES: Course[] = [
  { name: "Angielski", levels: "A1–C2" },
  { name: "Niemiecki", levels: "A1–B2" },
  { name: "Hiszpański", levels: "A1–B1" },
  { name: "Polski dla obcokrajowców", levels: "A1–B2" },
];

export default function CoursesPage() {
  return (
    <main className="mx-auto mt-28 max-w-6xl px-6">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            name: "Kurs języka hiszpańskiego i niemieckiego – A1–C2",
            provider: {
              "@type": "EducationalOrganization",
              name: "Jarczyk Academy",
              sameAs: "https://jarczyk-academy.pl",
            },
            hasCourseInstance: [
              {
                "@type": "CourseInstance",
                courseMode: "stacjonarnie/online",
                name: "Kurs hiszpańskiego A1–B1",
                offers: {
                  "@type": "Offer",
                  priceCurrency: "PLN",
                  price: "799",
                  availability: "https://schema.org/InStock",
                },
              },
              {
                "@type": "CourseInstance",
                courseMode: "stacjonarnie/online",
                name: "Kurs niemieckiego A1–C2",
                offers: {
                  "@type": "Offer",
                  priceCurrency: "PLN",
                  price: "799",
                  availability: "https://schema.org/InStock",
                },
              },
            ],
          }),
        }}
      />
      <h1 className="text-4xl font-extrabold">Kursy</h1>
      <p className="mt-2 opacity-80">
        Wybierz kurs dopasowany do Twojego poziomu i celu.
      </p>

      <CoursesClient courses={COURSES} />
    </main>
  );
}


