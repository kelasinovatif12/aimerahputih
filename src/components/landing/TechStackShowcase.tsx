import { Card, CardContent } from "@/components/ui/card";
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
			"Mengembangkan AI dengan fokus pada kemajuan dan kemandirian teknologi Indonesia.",
	},
	{
		name: "Sertifikasi Profesional",
		icon: <Award className="h-8 w-8 text-red-600" />,
		description:
			"Dapatkan sertifikasi yang diakui industri setelah menyelesaikan program.",
	},
];

export default function ProgramFeatures() {
	return (
		<section className="w-full bg-white py-16 md:py-20">
			<div className="container mx-auto px-4 md:px-6 max-w-7xl">
				{/* Section Header */}
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
						Apa itu AI MERAH PUTIH?
					</h2>
					<p className="text-lg text-gray-600 max-w-3xl mx-auto">
						Program intensif yang dirancang untuk mencetak generasi muda
						Indonesia menjadi AI Developer profesional dengan semangat
						nasionalisme yang kuat.
					</p>
				</div>

				{/* Features Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
					{features.map((feature) => (
						<Card
							key={feature.name}
							className="bg-gray-50 border border-gray-100 hover:shadow-lg transition-all duration-300"
						>
							<CardContent className="p-6">
								<div className="rounded-full bg-red-100 w-12 h-12 flex items-center justify-center mb-4">
									{feature.icon}
								</div>
								<h3 className="text-xl font-semibold text-gray-900 mb-2">
									{feature.name}
								</h3>
								<p className="text-gray-600">{feature.description}</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
