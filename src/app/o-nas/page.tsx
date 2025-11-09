export const metadata = {
  title: "O nas | Jarczyk Academy",
  description: "Kim jesteśmy? Lektorzy, misja i historia Jarczyk Academy.",
  alternates: { canonical: "/o-nas" },
  keywords: ["o nas", "lektorzy", "szkoła językowa", "Warszawa", "Jarczyk Academy"],
};
import TeamCarousel from "@/components/TeamCarousel";

export default function AboutPage() {
  return (
    <main className="mx-auto mt-28 max-w-6xl px-6">
      <section className="glass overflow-hidden">
        <div className="p-8">
          <h1 className="text-4xl font-extrabold">O nas</h1>
          <p className="mt-4 max-w-3xl leading-8 opacity-90">
            Akademia Jarczyk to szkoła językowa założona w 2023 roku przez Gabrielę Jarczyk. Dysponujemy zespołem wysoko wykwalifikowanych nauczycieli, małymi grupami i nowoczesnymi metodami, dzięki którym nauka staje się przyjemnością. Uczymy nie tylko języków, ale także pewności siebie.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-6 text-2xl font-bold text-center">Nasz zespół</h2>
        <TeamCarousel />
      </section>
    </main>
  );
}


