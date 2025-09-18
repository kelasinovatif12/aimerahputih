"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, ClipboardList, Users2 } from "lucide-react";

const steps = [
	{
		icon: <ClipboardList className="w-8 h-8 text-red-600" />,
		title: "Pendaftaran",
		description:
			"Isi formulir pendaftaran dan lengkapi dokumen yang diperlukan.",
	},
	{
		icon: <Users2 className="w-8 h-8 text-red-600" />,
		title: "Seleksi",
		description: "Ikuti proses seleksi dan tes kemampuan dasar.",
	},
	{
		icon: <BookOpen className="w-8 h-8 text-red-600" />,
		title: "Program Intensif",
		description:
			"Jalani program intensif selama 1 bulan dengan mentor berpengalaman.",
	},
	{
		icon: <Award className="w-8 h-8 text-red-600" />,
		title: "AI Engineer Profesional",
		description: "Menjadi AI Engineer yang siap berkompetisi di era digital global, mampu menciptakan solusi teknologi AI, dan menjadi pelopor transformasi digital bangsa.",
	},
];

const containerVariants = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: {
			staggerChildren: 0.2,
			delayChildren: 0.3,
		},
	},
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			type: "spring",
			stiffness: 100,
			damping: 15,
		},
	},
};

export default function ProgramTimeline() {
	return (
		<section id="timeline" className="relative w-full bg-white py-8 md:py-12 lg:py-16 overflow-visible">
			<div className="container relative mx-auto px-4 md:px-6 max-w-7xl">
				{/* Enhanced Section Header */}
				<motion.div
					className="text-center mb-12 md:mb-16"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-100px" }}
					transition={{ duration: 0.8 }}
				>
					<h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
						<motion.span 
							className="relative inline-block"
							initial={{ opacity: 0, scale: 0.95 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.5, delay: 0.2 }}
						>
							Bergabung <span className="text-red-700">Bersama Kami</span>
							<motion.div 
								className="absolute -bottom-2 left-0 w-full h-1 bg-red-700 rounded-full"
								initial={{ scaleX: 0 }}
								animate={{ scaleX: 1 }}
								transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
							/>
						</motion.span>
					</h2>
					<motion.p 
						className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.3 }}
					>
						Mulai perjalananmu menjadi pionir teknologi AI Indonesia. 
						Ikuti 4 langkah sederhana ini untuk bergabung dengan program unggulan kami.
					</motion.p>
				</motion.div>

				{/* Enhanced Timeline Steps */}
				<div className="max-w-4xl mx-auto relative">
					{/* Vertical Line with Animation */}
					<motion.div
						className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 h-full w-[2px]"
						style={{
							background:
								"linear-gradient(to bottom, transparent, #dc2626 50%, transparent)",
						}}
						initial={{ scaleY: 0 }}
						whileInView={{ scaleY: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 1, ease: "easeOut" }}
					/>

					{/* Enhanced Steps */}
					<motion.div
						className="space-y-12 md:space-y-16"
						variants={containerVariants}
						initial="hidden"
						whileInView="visible"
						viewport={{ once: true, margin: "-50px" }}
					>
						{steps.map((step, index) => (
							<motion.div
								key={step.title}
								variants={itemVariants}
								className="relative flex items-center md:justify-between group"
							>
								{/* Enhanced Circle and Icon */}
								<div
									className="flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-red-200 shadow-lg shadow-red-100/20 z-10 md:absolute md:left-1/2 md:-translate-x-1/2
									transition-transform duration-300 group-hover:scale-110 will-change-transform"
								>
									<div
										className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center
										transition-colors duration-300 group-hover:bg-red-100"
									>
										{step.icon}
									</div>
								</div>

								{/* Enhanced Content */}
								<div
									className={`ml-8 md:ml-0 ${
										index % 2 === 0
											? "md:pr-[calc(50%+2rem)]"
											: "md:pl-[calc(50%+2rem)] md:flex md:flex-col md:items-start"
									}`}
								>
									<div
										className="relative bg-white border-2 border-red-100 rounded-xl p-6 md:p-8 shadow-lg shadow-red-100/10
										transition-all duration-300 group-hover:border-red-200 group-hover:-translate-y-1
										will-change-transform"
									>
										{/* Card Background */}
										<div
											className="absolute inset-0 bg-red-50/50 opacity-0 group-hover:opacity-100 
											transition-opacity duration-500 rounded-xl"
										/>

										{/* Card Content */}
										<div className="relative">
											<h3
												className="text-xl md:text-2xl font-bold text-gray-900 mb-3
												transition-colors duration-300 group-hover:text-red-700"
											>
												{step.title}
											</h3>
											<p className="text-gray-600 md:text-lg">
												{step.description}
											</p>
										</div>
									</div>
								</div>
							</motion.div>
						))}
					</motion.div>
				</div>
			</div>
		</section>
	);
}
