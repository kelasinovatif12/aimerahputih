import type { Metadata } from "next";
import { jakarta } from '@/lib/fonts';
import "./globals.css";
import { Analytics } from "@/components/shared/Analytics";
import { Toaster } from "@/components/ui/toaster";
import WhatsAppButton from "@/components/shared/WhatsAppButton";

export const metadata: Metadata = {
	title: "AI MERAH PUTIH - Kebangkitan AI Generasi Muda Indonesia",
	description:
		"Program pelatihan AI nasional untuk berbagai kalangan: mahasiswa, pekerja terdampak PHK, UMKM, dan ASN. Tanpa biaya - investasi negara untuk kemajuan bangsa menuju Indonesia Emas 2045.",
	keywords:
		"artificial intelligence, machine learning, deep learning, computer vision, natural language processing, AI Indonesia, program AI gratis, pelatihan AI, AI untuk UMKM, AI untuk mahasiswa, AI untuk ASN, AI untuk pekerja, teknologi AI terkini, revolusi industri 4.0, transformasi digital Indonesia, AI Merah Putih, kecerdasan buatan",
	authors: [{ name: "AIMERAHPUTIH.COM" }],
	openGraph: {
		title:
			"AIMERAHPUTIH.COM - Kebangkitan AI Generasi Muda Indonesia",
		description:
			"Program pelatihan AI nasional untuk berbagai kalangan: mahasiswa, pekerja terdampak PHK, UMKM, dan ASN. Tanpa biaya - investasi negara untuk kemajuan bangsa menuju Indonesia Emas 2045.",
		url: "public/patterns/merahputih.png", // Replace with actual domain
		siteName: "AIMERAHPUTIH.COM",
		images: [
			{
				url: "/images/merah-putih.svg", // Indonesian flag SVG
				width: 1200,
				height: 630,
				alt: "AI Merah Putih - Program Transformasi Digital Indonesia",
			},
		],
		locale: "id_ID",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title:
			"AIMERAHPUTIH.COM - Kebangkitan AI Generasi Muda Indonesia",
		description:
			"Program pelatihan AI nasional untuk berbagai kalangan: mahasiswa, pekerja terdampak PHK, UMKM, dan ASN. Tanpa biaya - investasi negara untuk kemajuan bangsa menuju Indonesia Emas 2045.",
		images: [
			"public/patterns/merahputih.png",
		], // Indonesian flag SVG
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="id" className={jakarta.variable}>
			<body className="font-sans antialiased min-h-screen flex flex-col items-center justify-between w-full overflow-x-hidden bg-surface">
				<div className="w-full max-w-[2000px] mx-auto">{children}</div>
				<Toaster />
				<Analytics />
				<WhatsAppButton />
			</body>
		</html>
	);
}
