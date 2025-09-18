"use client";

import { motion } from "framer-motion";

const segments = [
	{
		target: "Guru",
		targetDesc: "Tenaga Pendidik Indonesia",
		output: "Guru AI & Digital Learning",
		outputDesc: "Mengajar dengan teknologi AI",
		color: "blue"
	},
	{
		target: "UMKM",
		targetDesc: "Usaha Mikro Kecil Menengah",
		output: "Bisnis Terotomatisasi",
		outputDesc: "Efisiensi operasional dengan AI",
		color: "green"
	},
	{
		target: "Konten Kreator",
		targetDesc: "Pembuat konten digital",
		output: "AI Content Creator",
		outputDesc: "Produksi konten berkualitas tinggi",
		color: "purple"
	},
	{
		target: "Mahasiswa",
		targetDesc: "Seluruh Mahasiswa Indonesia",
		output: "AI Engineer Profesional",
		outputDesc: "Siap berkarir era digital",
		color: "orange"
	},
	{
		target: "PNS & ASN",
		targetDesc: "Aparatur Sipil Negara",
		output: "Sistem Kerja Efisien",
		outputDesc: "Digitalisasi pelayanan publik",
		color: "indigo"
	},
	{
		target: "Ibu Rumah Tangga",
		targetDesc: "Perempuan penggerak ekonomi",
		output: "Entrepreneur AI",
		outputDesc: "Bisnis dari rumah dengan AI",
		color: "pink"
	}
];

const getColorClasses = (color: string) => {
	const colors = {
		blue: {
			target: "bg-blue-50 border-blue-200 text-blue-800",
			output: "bg-blue-600 text-white",
			arrow: "border-blue-400"
		},
		green: {
			target: "bg-green-50 border-green-200 text-green-800",
			output: "bg-green-600 text-white",
			arrow: "border-green-400"
		},
		purple: {
			target: "bg-purple-50 border-purple-200 text-purple-800",
			output: "bg-purple-600 text-white",
			arrow: "border-purple-400"
		},
		orange: {
			target: "bg-orange-50 border-orange-200 text-orange-800",
			output: "bg-orange-600 text-white",
			arrow: "border-orange-400"
		},
		indigo: {
			target: "bg-indigo-50 border-indigo-200 text-indigo-800",
			output: "bg-indigo-600 text-white",
			arrow: "border-indigo-400"
		},
		pink: {
			target: "bg-pink-50 border-pink-200 text-pink-800",
			output: "bg-pink-600 text-white",
			arrow: "border-pink-400"
		}
	};
	return colors[color as keyof typeof colors];
};

export default function ProgramScope() {
	return (
		<section id="program-scope" className="relative w-full bg-white py-8 md:py-16">
			<div className="container relative mx-auto px-4 md:px-6 max-w-7xl">
				{/* Section Header */}
				<div className="text-center mb-8 md:mb-12">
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
								Siapa Saja yang Bisa <span className="text-red-700">Bergabung?</span>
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
							Program AI Merah Putih dirancang untuk menjangkau berbagai segmen masyarakat Indonesia dengan pelatihan yang disesuaikan kebutuhan masing-masing.
						</motion.p>
					</motion.div>
				</div>

				{/* Central Program Title */}
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="flex justify-center mb-8 md:mb-12"
				>
					<div className="bg-red-600 px-6 py-3 rounded-xl shadow-lg">
						<span className="font-bold text-lg md:text-xl text-white">PROGRAM AI MERAH PUTIH</span>
					</div>
				</motion.div>

				{/* Mobile Layout - Vertical Cards */}
				<div className="block md:hidden space-y-6">
					{segments.map((segment, index) => {
						const colorClasses = getColorClasses(segment.color);
						return (
							<motion.div
								key={segment.target}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								className="flex flex-col items-center"
							>
								{/* Target Box */}
								<div className={`w-full p-4 rounded-lg border-2 ${colorClasses.target} mb-3`}>
									<div className="text-center">
										<h3 className="font-bold text-base mb-1">{segment.target}</h3>
										<p className="text-sm opacity-80">{segment.targetDesc}</p>
									</div>
								</div>

								{/* Vertical Arrow */}
								<div className="flex flex-col items-center mb-3">
									<div className={`w-0.5 h-6 ${colorClasses.arrow} border-l-2`}></div>
									<div className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent ${colorClasses.arrow.replace('border-', 'border-t-')}`}></div>
								</div>

								{/* Output Box */}
								<div className={`w-full p-4 rounded-lg ${colorClasses.output}`}>
									<div className="text-center">
										<h3 className="font-bold text-base mb-1">{segment.output}</h3>
										<p className="text-sm opacity-90">{segment.outputDesc}</p>
									</div>
								</div>
							</motion.div>
						);
					})}
				</div>

				{/* Desktop Layout - 6 Column Grid */}
				<div className="hidden md:block">
					<div className="grid grid-cols-6 gap-4 max-w-7xl mx-auto">
						{segments.map((segment, index) => {
							const colorClasses = getColorClasses(segment.color);
							return (
								<motion.div
									key={segment.target}
									initial={{ opacity: 0, y: 30 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true }}
									transition={{ duration: 0.6, delay: index * 0.1 }}
									className="flex flex-col items-center"
								>
									{/* Target Box */}
									<motion.div
										whileHover={{ scale: 1.05 }}
										className={`w-full p-3 rounded-lg border-2 ${colorClasses.target} mb-3 transition-all duration-300 hover:shadow-md`}
									>
										<div className="text-center">
											<h3 className="font-bold text-sm mb-1">{segment.target}</h3>
											<p className="text-xs opacity-80 leading-relaxed">{segment.targetDesc}</p>
										</div>
									</motion.div>

									{/* Vertical Arrow */}
									<div className="flex flex-col items-center mb-3">
										<motion.div
											initial={{ scaleY: 0 }}
											whileInView={{ scaleY: 1 }}
											transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
											className={`w-0.5 h-6 ${colorClasses.arrow} border-l-2`}
										></motion.div>
										<motion.div
											initial={{ scale: 0 }}
											whileInView={{ scale: 1 }}
											transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
											className={`w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent ${colorClasses.arrow.replace('border-', 'border-t-')}`}
										></motion.div>
									</div>

									{/* Output Box */}
									<motion.div
										whileHover={{ scale: 1.05 }}
										className={`w-full p-3 rounded-lg ${colorClasses.output} transition-all duration-300 hover:shadow-lg`}
									>
										<div className="text-center">
											<h3 className="font-bold text-sm mb-1">{segment.output}</h3>
											<p className="text-xs opacity-90 leading-relaxed">{segment.outputDesc}</p>
										</div>
									</motion.div>
								</motion.div>
							);
						})}
					</div>
				</div>

				{/* Bottom Summary */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, delay: 0.8 }}
					className="mt-12 text-center"
				>
					<div className="bg-gradient-to-r from-red-50 to-blue-50 rounded-xl p-6 border border-red-100">
						<h3 className="text-lg md:text-2xl font-bold text-gray-900 mb-2">
							Merangkul <span className="text-red-600">Semua Lapisan Masyarakat Indonesia</span>
						</h3>
						<p className="text-sm md:text-base text-gray-700 max-w-3xl mx-auto">
							Dari guru hingga mahasiswa, dari UMKM hingga konten kreator, dari PNS hingga ibu rumah tangga - setiap individu mendapat kesempatan menguasai teknologi AI untuk membangun <strong>Indonesia Emas 2045</strong> yang unggul dan berdaya saing global.
						</p>
					</div>
				</motion.div>
			</div>
		</section>
	);
} 