import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Blobs from "@/components/Blobs";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
	subsets: ["latin"],
	weight: ["700", "800", "900"],
	variable: "--font-playfair",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Jarczyk Academy",
	description:
		"Nauka języków z pasją i polskim sercem. Zapisz się na darmową lekcję!",
	metadataBase: new URL("https://jarczyk-academy.pl"),
	applicationName: "Jarczyk Academy",
	keywords: [
		"szkoła językowa",
		"angielski",
		"niemiecki",
		"hiszpański",
		"polski dla obcokrajowców",
		"kursy językowe",
	],
	alternates: { canonical: "/" },
	openGraph: {
		title: "Jarczyk Academy",
		description:
			"Nauka języków z pasją i polskim sercem. Zapisz się na darmową lekcję!",
		type: "website",
		locale: "pl_PL",
		url: "https://jarczyk-academy.pl",
		siteName: "Jarczyk Academy",
		images: [
			{
				url: "/og.jpg",
				width: 1200,
				height: 630,
				alt: "Jarczyk Academy",
			},
		],
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pl">
			<body className={`${playfair.variable} antialiased`}>
				<Blobs />
				<Navigation />
				<div className="relative z-10">
					{children}
					<Footer />
				</div>
				<script
					type="application/ld+json"
					suppressHydrationWarning
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "BreadcrumbList",
							"itemListElement": [
								{ "@type": "ListItem", "position": 1, "name": "Strona główna", "item": "https://jarczyk-academy.pl/" },
								{ "@type": "ListItem", "position": 2, "name": "O nas", "item": "https://jarczyk-academy.pl/o-nas" },
								{ "@type": "ListItem", "position": 3, "name": "Kursy", "item": "https://jarczyk-academy.pl/kursy" },
								{ "@type": "ListItem", "position": 4, "name": "Cennik", "item": "https://jarczyk-academy.pl/cennik" },
								{ "@type": "ListItem", "position": 5, "name": "Kontakt", "item": "https://jarczyk-academy.pl/kontakt" }
							]
						}),
					}}
				/>
				<script
					type="application/ld+json"
					suppressHydrationWarning
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "EducationalOrganization",
							name: "Jarczyk Academy",
							url: "https://jarczyk-academy.pl",
							brand: { "@type": "Brand", name: "Jarczyk Academy" },
							telephone: "+48 600 000 000",
							address: {
								"@type": "PostalAddress",
								addressLocality: "Kraków",
								addressCountry: "PL",
							},
							geo: { "@type": "GeoCoordinates", latitude: 50.0647, longitude: 19.9450 },
							openingHours: "Mo-Fr 09:00-19:00",
							sameAs: [
								"https://www.facebook.com/",
								"https://www.instagram.com/",
							],
						}),
					}}
				/>
			</body>
		</html>
	);
}
