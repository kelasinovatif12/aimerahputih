import { Button } from "@/components/ui/button";
import {
	InstagramIcon,
	Mail,
	Phone,
	YoutubeIcon,
} from "lucide-react";
import Link from "next/link";

export default function Footer() {
	const currentYear = new Date().getFullYear();

	const quickLinks = [
		{ href: "#hero", label: "Beranda" },
		{ href: "#program-features", label: "Tentang Program" },
		{ href: "#why-ai-merah-putih", label: "Latar Belakang" },
		{ href: "#program-scope", label: "Target Program" },
		{ href: "#contact", label: "Informasi Daftar" },
	];

	return (
		<footer className="relative bg-gray-50 border-t border-gray-100 w-full">
			<div className="container mx-auto px-4 md:px-6 py-8 md:py-12 max-w-7xl">
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-6 lg:gap-12">
					{/* Brand Section */}
					<div className="space-y-3 md:space-y-4">
						<Link
							href="/"
							className="group inline-flex items-center space-x-3 hover:opacity-90 transition-opacity"
						>
							<div className="relative">
								<div className="absolute inset-0 bg-red-100 rounded-lg transform rotate-6 transition-transform group-hover:rotate-12" />
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 24 24"
									fill="currentColor"
									className="relative h-8 w-8 text-red-700"
									aria-hidden="true"
								>
									<title>Logo AI MERAH PUTIH</title>
									<path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM19.53 7.5L12 11.79L4.47 7.5L12 3.21L19.53 7.5Z" />
								</svg>
							</div>
							<span className="font-bold text-2xl text-gray-900">
								<span className="text-red-600">AI MERAH PUTIH</span>
							</span>
						</Link>
						<p className="text-gray-600 text-base leading-relaxed max-w-md">
							Program pelatihan AI nasional untuk membangun masa depan teknologi
							Indonesia yang lebih maju dan berdaulat.
						</p>
					</div>

					{/* Quick Links */}
					<div className="space-y-3 md:space-y-4">
						<h4 className="font-bold text-lg text-gray-900">Tautan Cepat</h4>
						<ul className="space-y-4">
							{quickLinks.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-gray-600 hover:text-red-700 transition-colors duration-200 inline-flex items-center group"
									>
										<span className="w-1.5 h-1.5 rounded-full bg-red-700 opacity-0 transform scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 mr-2" />
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Contact Section */}
					<div className="space-y-3 md:space-y-4">
						<h4 className="font-bold text-lg text-gray-900">Hubungi Kami</h4>
						<div className="space-y-3 text-base text-gray-600">
							<div className="flex items-center space-x-3 group">
								<div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center transition-colors group-hover:bg-red-100">
									<Phone className="h-4 w-4 text-red-700" />
								</div>
								<span>+62 857-1220-8535</span>
							</div>
							<div className="flex items-center space-x-3 group">
								<div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center transition-colors group-hover:bg-red-100">
									<Mail className="h-4 w-4 text-red-700" />
								</div>
								<span>aiindonesiakreatif@gmail.com</span>
							</div>
						</div>
						<div className="flex space-x-4">
							<Button
								variant="ghost"
								size="icon"
								className="w-10 h-10 rounded-lg text-gray-600 hover:text-red-700 hover:bg-red-50 transition-colors duration-200"
								asChild
							>
								<Link
									href="https://www.instagram.com/kelasinovatif/"
									target="_blank"
									rel="noopener noreferrer"
									aria-label="Instagram AI MERAH PUTIH"
								>
									<InstagramIcon className="h-5 w-5" />
								</Link>
							</Button>
							<Button
								variant="ghost"
								size="icon"
								className="w-10 h-10 rounded-lg text-gray-600 hover:text-red-700 hover:bg-red-50 transition-colors duration-200"
								asChild
							>
								<Link
									href="https://www.youtube.com/@aiindonesiakreatif"
									target="_blank"
									rel="noopener noreferrer"
									aria-label="YouTube AI MERAH PUTIH"
								>
									<YoutubeIcon className="h-5 w-5" />
								</Link>
							</Button>
						</div>
					</div>
				</div>

				{/* Footer Bottom */}
				<div className="mt-8 md:mt-12 pt-4 md:pt-6 border-t border-gray-200">
					<div className="flex flex-col md:flex-row md:justify-between items-center space-y-4 md:space-y-0">
						<p className="text-gray-600 text-sm">
							&copy; {currentYear} AI MERAH PUTIH. Hak Cipta Dilindungi.
						</p>
						<div className="flex space-x-6">
							<Link
								href="/kebijakan-privasi"
								className="text-sm text-gray-600 hover:text-red-700 transition-colors duration-200"
							>
								Kebijakan Privasi
							</Link>
							<Link
								href="/syarat-ketentuan"
								className="text-sm text-gray-600 hover:text-red-700 transition-colors duration-200"
							>
								Syarat & Ketentuan
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
