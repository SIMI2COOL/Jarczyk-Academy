import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import TestimonialCarousel from "@/components/TestimonialCarousel";

export default function Home() {
	return (
		<main className="mx-auto mt-28 flex max-w-6xl flex-col gap-24 px-6">
			{/* Hero */}
			<section className="relative flex min-h-[70vh] items-center justify-center text-center">
				<div className="mx-auto max-w-3xl">
					<h1 className="text-5xl font-black leading-tight">
						Jarczyk Academy
					</h1>
					<p className="mt-4 text-lg">
						Nauka języków z pasją i wytrwałością.
					</p>
					<div className="mt-8 flex items-center justify-center gap-4">
						<Link
							href="/kontakt"
							className="rounded-full bg-[var(--brand-red)] px-8 py-4 text-white hover:shadow-xl hover:shadow-red-500/25 transition-all"
						>
							Zapisz się na darmową lekcję
						</Link>
						<Link
							href="/kursy"
							className="rounded-full border px-8 py-4 hover:bg-white/40"
						>
							Zobacz kursy
						</Link>
					</div>
				</div>
			</section>

			{/* Features */}
			<section aria-labelledby="features">
				<h2 id="features" className="mb-8 text-center text-3xl font-extrabold">
					Dlaczego my?
				</h2>
				<div className="grid gap-6 md:grid-cols-3">
					<GlassCard>
						<h3 className="text-xl font-bold">Native speakerzy</h3>
						<p className="mt-2 opacity-80">
							Ucz się wymowy i naturalnych zwrotów od najlepszych.
						</p>
					</GlassCard>
					<GlassCard>
						<h3 className="text-xl font-bold">Małe grupy</h3>
						<p className="mt-2 opacity-80">
							Indywidualne podejście i dużo mówienia na zajęciach.
						</p>
					</GlassCard>
					<GlassCard>
						<h3 className="text-xl font-bold">Elastyczne terminy</h3>
						<p className="mt-2 opacity-80">
							Dostosuj naukę do swojego grafiku – także online.
						</p>
					</GlassCard>
				</div>
			</section>

			{/* Testimonials */}
			<section aria-labelledby="opinie">
				<h2 id="opinie" className="mb-8 text-center text-3xl font-extrabold">
					Opinie kursantów
				</h2>
				<TestimonialCarousel />
			</section>

			{/* Final CTA */}
			<section className="pb-24 text-center">
				<h2 className="text-3xl font-extrabold">Gotowy/gotowa zacząć?</h2>
				<p className="mt-2 opacity-80">
					Umów darmową lekcję i sprawdź, jak uczymy.
				</p>
				<div className="mt-6">
					<Link
						href="/kontakt"
						className="rounded-full bg-[var(--brand-red)] px-8 py-4 text-white hover:shadow-xl hover:shadow-red-500/25 transition-all"
					>
						Zapisz się na darmową lekcję
					</Link>
				</div>
			</section>
		</main>
	);
}
