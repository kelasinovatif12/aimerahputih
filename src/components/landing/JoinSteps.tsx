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
		title: "Sertifikasi",
		description: "Dapatkan sertifikasi dan bergabung dengan jaringan alumni.",
	},
];

export default function JoinSteps() {
	return (
		<section className="w-full bg-white py-16 md:py-20">
			<div className="container mx-auto px-4 md:px-6 max-w-7xl">
				{/* Section Header */}
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Cara Bergabung
					</h2>
					<p className="text-lg text-gray-600">
						Ikuti langkah-langkah berikut untuk menjadi bagian dari program{" "}
						<span className="text-red-600 font-semibold">AI MERAH PUTIH</span>
					</p>
				</div>

				{/* Timeline Steps */}
				<div className="max-w-3xl mx-auto relative">
					{/* Vertical Line */}
					<div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 h-full w-[2px] bg-gray-200" />

					{/* Steps */}
					<div className="space-y-12">
						{steps.map((step, index) => (
							<div
								key={step.title}
								className="relative flex items-center md:justify-between group"
								data-aos="fade-up"
								data-aos-delay={index * 100}
							>
								{/* Circle and Icon */}
								<div className="flex items-center justify-center w-16 h-16 rounded-full bg-white border-2 border-red-100 shadow-md z-10 md:absolute md:left-1/2 md:-translate-x-1/2">
									<div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
										{step.icon}
									</div>
								</div>

								{/* Content */}
								<div
									className={`ml-8 md:ml-0 ${
										index % 2 === 0
											? "md:pr-[calc(50%+2rem)]"
											: "md:pl-[calc(50%+2rem)] md:flex md:flex-col md:items-start"
									}`}
								>
									<div className="bg-white/50 backdrop-blur-sm border border-gray-100 rounded-xl p-6 shadow-sm">
										<h3 className="text-xl font-semibold text-gray-900 mb-2">
											{step.title}
										</h3>
										<p className="text-gray-600">{step.description}</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
