import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Kontakt | Jarczyk Academy",
  description: "Skontaktuj się: telefon, email, adres w Krakowie. Formularz zgłoszeniowy.",
  alternates: { canonical: "/kontakt" },
  keywords: ["kontakt", "telefon", "email", "adres", "Kraków", "szkoła językowa"],
};
export default function ContactPage() {
  return (
    <main className="mx-auto mt-28 max-w-6xl px-6">
      <h1 className="text-4xl font-extrabold">Kontakt</h1>
      <ContactClient />
    </main>
  );
}


