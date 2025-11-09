"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import GlassCard from "@/components/GlassCard";

const formSchema = z.object({
  name: z.string().min(2, "Podaj imię"),
  email: z.string().email("Podaj poprawny adres e-mail"),
  phone: z.string().optional(),
  message: z.string().min(10, "Wiadomość jest za krótka"),
  rodo: z.boolean().refine((v) => v === true, { message: "Wymagana zgoda RODO" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactClient() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (data: FormValues) => {
    const id = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!id) {
      setStatus("error");
      return;
    }
    try {
      const res = await fetch(`https://formspree.io/f/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("ok");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <GlassCard>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Imię</label>
            <input
              className="mt-1 w-full rounded-3xl border bg-white/60 px-4 py-3"
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              className="mt-1 w-full rounded-3xl border bg-white/60 px-4 py-3"
              type="email"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium">Telefon</label>
            <input
              className="mt-1 w-full rounded-3xl border bg-white/60 px-4 py-3"
              {...register("phone")}
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Wiadomość</label>
            <textarea
              className="mt-1 w-full rounded-3xl border bg-white/60 px-4 py-3"
              rows={5}
              {...register("message")}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">
                {errors.message.message}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" {...register("rodo")} />
            <span className="text-sm opacity-80">
              Wyrażam zgodę na przetwarzanie danych zgodnie z RODO.
            </span>
          </div>
          {errors.rodo && (
            <p className="text-sm text-red-600">{errors.rodo.message}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-[var(--brand-red)] px-6 py-3 text-white disabled:opacity-60"
          >
            Wyślij
          </button>
          {status === "ok" && (
            <p className="text-sm text-green-600">Dziękujemy! Skontaktujemy się.</p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-600">
              Błąd wysyłki. Skontaktuj się mailowo.
            </p>
          )}
        </form>
      </GlassCard>
      <div className="space-y-6">
        <GlassCard>
          <h2 className="text-xl font-bold">Dane kontaktowe</h2>
          <ul className="mt-3 space-y-1 opacity-90">
            <li>Telefon: +48 600 000 000</li>
            <li>Email: kontakt@jarczyk-academy.pl</li>
            <li>Adres: Kraków</li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a className="rounded-full border px-4 py-2" href="#">
              Instagram
            </a>
            <a className="rounded-full border px-4 py-2" href="#">
              Facebook
            </a>
          </div>
        </GlassCard>
        <div className="glass overflow-hidden">
          <iframe
            title="Mapa"
            className="h-64 w-full"
            src="https://www.google.com/maps?q=Krak%C3%B3w&output=embed"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}


