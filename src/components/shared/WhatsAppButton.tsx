"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
	return (
		<motion.div
			initial={{ opacity: 0, scale: 0.8, x: 100 }}
			animate={{ opacity: 1, scale: 1, x: 0 }}
			transition={{ duration: 0.5, delay: 1 }}
			className="fixed bottom-6 right-6 z-50"
		>
			<Link
				href="https://wa.me/6285712208535?text=Hallo%20kak%2C%20saya%20ingin%20bertanya%20mengenai%20program%20AI%20MERAH%20PUTIH"
				target="_blank"
				rel="noopener noreferrer"
				className="group"
			>
				<motion.div
					whileHover={{ scale: 1.05 }}
					whileTap={{ scale: 0.98 }}
					transition={{ duration: 0.2 }}
					className="relative"
				>
					{/* Main Button - Stabil tanpa animasi mengganggu */}
					<div className="bg-green-500 hover:bg-green-600 w-16 h-16 rounded-full shadow-lg shadow-green-500/40 flex items-center justify-center transition-all duration-300 group-hover:shadow-xl group-hover:shadow-green-500/50">
						<MessageCircle className="w-8 h-8 text-white" strokeWidth={2} />
					</div>

					{/* Subtle Glow Effect - Tidak berkedip */}
					<div className="absolute inset-0 bg-green-400 rounded-full opacity-20 blur-sm group-hover:opacity-30 transition-opacity duration-300"></div>

					{/* Tooltip - Stabil */}
					<div className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
						<div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
							Konsultasi WhatsApp
							<div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-gray-900 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
						</div>
					</div>

					{/* Mobile Text - Stabil */}
					<div className="block sm:hidden absolute left-full ml-3 top-1/2 transform -translate-y-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded whitespace-nowrap shadow-md">
						Chat WA
					</div>
				</motion.div>
			</Link>
		</motion.div>
	);
}
