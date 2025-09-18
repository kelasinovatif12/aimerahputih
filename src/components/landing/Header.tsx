"use client";

import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const navLinks = [
		{ href: "#hero", label: "Beranda" },
		{ href: "#program-features", label: "Tentang Program" },
		{ href: "#why-ai-merah-putih", label: "Latar Belakang" },
		{ href: "#program-scope", label: "Target Program" },
		{ href: "#contact", label: "Informasi Daftar" },
	];

	return (
		<>
			<header 
				className={`fixed top-0 left-0 right-0 z-[100] border-b border-gray-100 
					${isMenuOpen 
						? 'bg-white shadow-lg' 
						: 'bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'}
					transform-gpu will-change-transform`}
				style={{
					position: '-webkit-sticky',
					WebkitTransform: 'translate3d(0,0,0)',
				}}
			>
				<div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
					{/* Logo Section with higher z-index */}
					<Link href="/" className="flex items-center space-x-2 relative z-[101]">
						<div className="relative z-[101] bg-white rounded-full p-1">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="currentColor"
								className="h-7 w-7 text-red-600"
								aria-hidden="true"
							>
								<title>Logo AI MERAH PUTIH</title>
								<path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM19.53 7.5L12 11.79L4.47 7.5L12 3.21L19.53 7.5Z" />
							</svg>
						</div>

						<span className="font-bold whitespace-nowrap text-xl text-red-600 relative z-[101] bg-white/95 rounded-lg px-2">
							AI MERAH PUTIH
						</span>
					</Link>

					{/* Desktop Navigation */}
					<nav className="hidden md:flex items-center space-x-8">
						{navLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								className="text-base font-medium text-gray-600 hover:text-red-600 
									transition-colors duration-200"
							>
								{link.label}
							</Link>
						))}
						
						{/* Desktop CTA Button */}
						<Button
							asChild
							className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 
								font-semibold transition-all duration-300 hover:-translate-y-1
								shadow-lg shadow-red-500/30 ring-2 ring-red-600"
						>
							<Link
								href="https://docs.google.com/forms/d/e/1FAIpQLSdAVRPlfFOUnQFjFcSiY7oYGiqvLtqcgII3WYYIge9lZ0YVNQ/viewform?usp=header"
								target="_blank"
								rel="noopener noreferrer"
							>
								Daftar Program
							</Link>
						</Button>
					</nav>

					{/* Mobile Menu Button with higher z-index */}
					<Button
						variant="ghost"
						size="icon"
						className="relative z-[101] hover:bg-transparent md:hidden"
						onClick={() => setIsMenuOpen(!isMenuOpen)}
					>
						<div className="relative w-6 h-6">
							<Menu className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${
								isMenuOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
							}`} />
							<X className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${
								isMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
							}`} />
						</div>
					</Button>
				</div>
			</header>

			{/* Mobile Navigation Menu - Separate from header */}
			<div
				className={`fixed inset-0 z-[99] bg-white shadow-xl transition-all duration-300 ease-in-out transform md:hidden
					${isMenuOpen ? "translate-y-0" : "-translate-y-full"}`}
				style={{ top: "64px" }}
			>
				<div className="container mx-auto px-4 py-8">
					<nav className="flex flex-col space-y-6">
						{navLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								className="text-xl font-medium text-gray-900 hover:text-red-600 
									transition-colors duration-300 transform hover:translate-x-2"
								onClick={() => setIsMenuOpen(false)}
							>
								{link.label}
							</Link>
						))}
						
						{/* Mobile CTA Button */}
						<Button
							asChild
							className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-3 
								font-bold text-lg transition-all duration-300 hover:-translate-y-1
								shadow-lg shadow-red-500/30 ring-2 ring-red-600
								w-full"
						>
							<Link
								href="https://docs.google.com/forms/d/e/1FAIpQLSdAVRPlfFOUnQFjFcSiY7oYGiqvLtqcgII3WYYIge9lZ0YVNQ/viewform?usp=header"
								target="_blank"
								rel="noopener noreferrer"
								onClick={() => setIsMenuOpen(false)}
								className="flex items-center gap-2"
							>
								🚀 Daftar Program
							</Link>
						</Button>
					</nav>
				</div>
			</div>

			{/* Spacer to prevent content from going under fixed header */}
			<div className="h-16" />
		</>
	);
}
