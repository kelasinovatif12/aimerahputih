// import AIAssistanceDemo from "@/components/landing/AIAssistanceDemo";
// import ApplicationSection from "@/components/landing/ApplicationSection";
// import BenefitsSection from "@/components/landing/BenefitsSection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";
import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import ProgramFeatures from "@/components/landing/ProgramFeatures";
import ProgramScope from "@/components/landing/ProgramScope";
// import ProgramTimeline from "@/components/landing/ProgramTimeline";
import WhyAIMerahPutih from "@/components/landing/WhyAIMerahPutih";
// import TechStackShowcase from "@/components/landing/TechStackShowcase";
// import TestimonialsSection from "@/components/landing/TestimonialsSection";

export default function HomePage() {
	return (
		<div className="flex flex-col min-h-screen w-full">
			<Header />
			<main className="flex-grow w-full flex flex-col items-center">
				<div className="w-full">
					<HeroSection />
					<ProgramFeatures />
					<WhyAIMerahPutih />
					{/* <BenefitsSection /> */}
					{/* <TestimonialsSection /> */}
					{/* <ApplicationSection /> */}
					{/* <AIAssistanceDemo /> */}
					{/* <TechStackShowcase /> */}
					{/* <ProgramTimeline /> */}
					<ProgramScope />
					<ContactSection />
				</div>
			</main>
			<Footer />
		</div>
	);
}
