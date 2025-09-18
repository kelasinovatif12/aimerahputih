import {
	Card,
	CardContent,
	CardFooter,
	CardHeader,
} from "@/components/ui/card";
import { testimonials } from "@/lib/content";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function TestimonialsSection() {
	return (
		<section className="bg-surface w-full">
			<div className="container mx-auto px-4 md:px-6 py-12 max-w-7xl">
				<div className="text-center mb-12 max-w-4xl mx-auto">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-surface-foreground">
						Kisah Sukses Alumni Kami
					</h2>
					<p className="mt-4 text-lg text-surface-muted-foreground">
						Bergabunglah dengan 3000+ alumni sukses dari komunitas Kelas
						Inovatif.
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{testimonials.map((testimonial) => (
						<Card
							key={`${testimonial.name}-${testimonial.role}`}
							className="flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out bg-surface"
						>
							<CardHeader className="p-6">
								<div className="flex items-center space-x-4">
									<Image
										src={testimonial.image}
										alt={testimonial.name}
										width={64}
										height={64}
										className="rounded-full border-2 border-brand"
										data-ai-hint="professional alumni"
									/>
									<div>
										<h3 className="font-semibold text-lg text-surface-foreground">
											{testimonial.name}
										</h3>
										<p className="text-sm text-brand">{testimonial.role}</p>
									</div>
								</div>
							</CardHeader>
							<CardContent className="p-6 pt-0 flex-grow">
								<div className="flex mb-2">
									{[...Array(5)].map((_, i) => (
										<StarIcon
											key={`${testimonial.name}-star-${i}`}
											className={`h-5 w-5 ${i < testimonial.rating ? "text-accent-primary fill-accent-primary" : "text-surface-muted"}`}
										/>
									))}
								</div>
								<blockquote className="italic text-surface-foreground">
									&ldquo;{testimonial.quote}&rdquo;
								</blockquote>
							</CardContent>
							{testimonial.link && (
								<CardFooter className="p-6 pt-0">
									<Link
										href={testimonial.link}
										target="_blank"
										rel="noopener noreferrer"
										className="text-sm text-brand hover:text-brand-600 hover:underline"
									>
										Baca kisah lengkapnya
									</Link>
								</CardFooter>
							)}
						</Card>
					))}
				</div>
				<div className="mt-12 text-center">
					<Link
						href="https://example.com/kelas-inovatif-alumni"
						target="_blank"
						rel="noopener noreferrer"
						className="text-brand hover:text-brand-600 hover:underline font-semibold"
					>
						Jelajahi lebih banyak kisah sukses dari Kelas Inovatif &rarr;
					</Link>
				</div>
			</div>
		</section>
	);
}
