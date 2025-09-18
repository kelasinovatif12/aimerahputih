import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { benefits } from "@/lib/content";

export default function BenefitsSection() {
	return (
		<section className="bg-surface-muted/50 w-full">
			<div className="container mx-auto px-4 md:px-6 py-12 max-w-7xl">
				<div className="text-center mb-12 max-w-4xl mx-auto">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-surface-foreground">
						Keunggulan Program AIMERAHPUTIH.COM
					</h2>
					<p className="mt-4 text-lg text-surface-muted-foreground">
						Kami menawarkan lebih dari sekadar bootcamp biasa.
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{benefits.map((benefit) => (
						<Card
							key={benefit.title}
							className="flex flex-col group hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-1 bg-surface"
						>
							<CardHeader className="flex flex-row items-center space-x-4 p-6">
								<div className="p-3 rounded-full bg-brand/10 text-brand group-hover:bg-accent-primary/10 group-hover:text-accent-primary transition-colors duration-300">
									<benefit.icon className="h-8 w-8" />
								</div>
								<CardTitle className="text-xl font-semibold text-surface-foreground">
									{benefit.title}
								</CardTitle>
							</CardHeader>
							<CardContent className="p-6 pt-0">
								<p className="text-surface-muted-foreground">
									{benefit.description}
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
