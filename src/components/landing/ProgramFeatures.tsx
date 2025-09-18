"use client";

import { motion } from "framer-motion";
import { Award, Flag, GraduationCap, Users } from "lucide-react";

const features = [
	{
		name: "Teknologi AI Terkini",
		icon: <GraduationCap className="h-8 w-8 text-red-600" />,
		description:
			"Kurikulum yang selalu diperbarui mengikuti perkembangan teknologi AI terbaru.",
	},
	{
		name: "Mentor Berpengalaman",
		icon: <Users className="h-8 w-8 text-red-600" />,
		description:
			"Dibimbing langsung oleh praktisi AI dan teknologi yang berpengalaman.",
	},
	{
		name: "Semangat Nasionalisme",
		icon: <Flag className="h-8 w-8 text-red-600" />,
		description:
			"Mengembangkan talenta unggul yang cakap memimpin revolusi teknologi AI di Indonesia.",
	},
	{
		name: "Proyek Strategis",
		icon: <Award className="h-8 w-8 text-red-600" />,
		description:
			"Implementasi proyek AI nyata untuk persiapan karir di industri teknologi.",
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.15,
			delayChildren: 0.2,
		},
	},
};

const cardVariants = {
	hidden: { y: 20, opacity: 0 },
	visible: {
		y: 0,
		opacity: 1,
		transition: {
			type: "spring",
			stiffness: 100,
			damping: 15,
			duration: 0.5,
		},
	},
};

export default function ProgramFeatures() {
	return (
		<section id="program-features" className="relative w-full bg-white py-8 md:py-12 lg:py-16 overflow-hidden">
			<div className="container relative mx-auto px-4 md:px-6 max-w-7xl">
				{/* Enhanced Section Header */}
				<div className="text-center mb-12 md:mb-16">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, margin: "-100px" }}
						transition={{ duration: 0.8, ease: "easeOut" }}
					>
						<h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
							<motion.span 
								className="relative inline-block"
								initial={{ opacity: 0, scale: 0.95 }}
								animate={{ opacity: 1, scale: 1 }}
								transition={{ duration: 0.5, delay: 0.2 }}
							>
								Apa itu <span className="text-red-700">AI MERAH PUTIH</span>
								<motion.div 
									className="absolute -bottom-2 left-0 w-full h-1 bg-red-700 rounded-full"
									initial={{ scaleX: 0 }}
									animate={{ scaleX: 1 }}
									transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
								/>
							</motion.span>
						</h2>
						<motion.p 
							className="mt-6 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0"
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.3 }}
						>
							Program pelatihan nasional yang mempersiapkan berbagai segmen masyarakat Indonesia 
							menghadapi era digital. Dari mahasiswa hingga pekerja, UMKM hingga ASN - setiap segmen mendapatkan
							pelatihan AI yang disesuaikan dengan kebutuhan masing-masing, tanpa biaya investasi untuk mewujudkan Indonesia Emas 2045 yang mandiri di bidang teknologi.
						</motion.p>
					</motion.div>
				</div>

				{/* Enhanced Features Grid with Better Performance */}
				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, margin: "-50px" }}
					className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
				>
					{features.map((feature, index) => (
						<motion.div
							key={feature.name}
							variants={cardVariants}
							className="group"
							transition={{ delay: index * 0.1 }}
						>
							<motion.div
								whileHover={{ scale: 1.02, y: -5 }}
								transition={{ duration: 0.3 }}
								className="relative bg-white hover:bg-red-50/30 p-6 rounded-xl
								border-l-4 border-transparent hover:border-red-500 
								group cursor-pointer shadow-sm hover:shadow-md"
							>
								<div className="flex items-start gap-4">
									<motion.div
										whileHover={{ rotate: 5 }}
										className="rounded-xl bg-red-50 
										w-12 h-12 flex items-center justify-center
										group-hover:scale-110 transition-transform duration-300
										will-change-transform shrink-0"
									>
										{feature.icon}
									</motion.div>
									<div>
										<h3
											className="text-lg font-bold text-gray-900 mb-2
											group-hover:text-red-700 transition-colors duration-300"
										>
											{feature.name}
										</h3>
										<p className="text-gray-600 leading-relaxed text-sm">
											{feature.description}
										</p>
									</div>
								</div>
							</motion.div>
						</motion.div>
					))}
				</motion.div>
			</div>
		</section>
	);
}
