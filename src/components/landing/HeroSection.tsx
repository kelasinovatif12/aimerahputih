"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CountUp from "react-countup";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Enhanced Batik Patterns with stronger opacity
const BATIK_KAWUNG = 'data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M30%200C13.432%200%200%2013.432%200%2030c0%2016.568%2013.432%2030%2030%2030%2016.568%200%2030-13.432%2030-30C60%2013.432%2046.568%200%2030%200zm0%2045c-8.284%200-15-6.716-15-15%200-8.284%206.716-15%2015-15%208.284%200%2015%206.716%2015%2015%200%208.284-6.716%2015-15%2015z%22%20fill%3D%22%23DC2626%22%20fill-opacity%3D%220.25%22%2F%3E%3C%2Fsvg%3E';

const BATIK_PARANG = 'data:image/svg+xml,%3Csvg%20width%3D%2270%22%20height%3D%2270%22%20viewBox%3D%220%200%2070%2070%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h35v35L0%200zm35%2035h35v35L35%2035zm0-35h35L35%2035V0zM0%2035h35l-35%2035V35z%22%20fill%3D%22%23DC2626%22%20fill-opacity%3D%220.2%22%2F%3E%3C%2Fsvg%3E';

// Enhanced floating animation with blue accent
const floatingBubbleVariants = {
	initial: { y: 0 },
	animate: {
		y: [-20, 20, -20],
		transition: {
			duration: 8,
			repeat: Infinity,
			ease: "easeInOut"
		}
	}
};

// Background Bubble Component with blue accent
const BackgroundBubbles = () => {
	return (
		<div className="absolute inset-0 overflow-hidden pointer-events-none">
			{/* Red Bubbles */}
			<motion.div
				variants={floatingBubbleVariants}
				initial="initial"
				animate="animate"
				className="absolute top-[10%] left-[5%] w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-red-500/20 to-blue-600/5 backdrop-blur-sm"
			/>
			<motion.div
				variants={floatingBubbleVariants}
				initial="initial"
				animate="animate"
				transition={{ delay: 1 }}
				className="absolute top-[30%] right-[10%] w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-blue-500/10 to-red-500/5 backdrop-blur-sm"
			/>
			
			{/* Blue & White Bubbles */}
			<motion.div
				variants={floatingBubbleVariants}
				initial="initial"
				animate="animate"
				transition={{ delay: 0.5 }}
				className="absolute bottom-[20%] left-[15%] w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-blue-400/20 to-white/10 backdrop-blur-sm"
			/>
			<motion.div
				variants={floatingBubbleVariants}
				initial="initial"
				animate="animate"
				transition={{ delay: 1.5 }}
				className="absolute bottom-[30%] right-[20%] w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-white/25 to-blue-400/5 backdrop-blur-sm"
			/>
		</div>
	);
};

// Enhanced Wave Background Component
const WaveBackground = () => {
	const [isMounted, setIsMounted] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollY } = useScroll();
	
	const backgroundY = useTransform(scrollY, [0, 500], [0, -50]);
	const opacity = useTransform(scrollY, [0, 200], [1, 0.5]);

	useEffect(() => {
		setIsMounted(true);
	}, []);

	if (!isMounted) {
		return null;
	}

	return (
		<motion.div 
			ref={containerRef}
			className="absolute inset-0 overflow-hidden pointer-events-none"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 1 }}
			style={{ y: backgroundY, opacity }}
		>
			{/* Enhanced Batik Pattern Layer */}
			<motion.div 
				className="absolute inset-0 opacity-[0.08] bg-repeat"
				style={{
					backgroundImage: `url("${BATIK_KAWUNG}")`,
					backgroundSize: '60px 60px',
					willChange: 'transform'
				}}
				initial={{ scale: 1.1, opacity: 0 }}
				animate={{ scale: 1, opacity: 0.08 }}
				transition={{ duration: 1, delay: 0.2 }}
			/>
			
			<motion.div 
				className="absolute inset-0 opacity-[0.08] bg-repeat"
				style={{
					backgroundImage: `url("${BATIK_PARANG}")`,
					backgroundSize: '70px 70px',
					willChange: 'transform'
				}}
				initial={{ scale: 1.1, opacity: 0 }}
				animate={{ scale: 1, opacity: 0.08 }}
				transition={{ duration: 1, delay: 0.3 }}
			/>
			
			{/* Enhanced Wave Layers */}
			<div className="absolute bottom-0 left-0 right-0">
				{/* Back Wave - Stronger Red */}
				<motion.div 
					className="absolute w-full h-64 md:h-72 lg:h-80 transform-gpu"
					initial={{ y: 100, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 1, delay: 0.3 }}
				>
					<svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
						<path 
							d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
							className="fill-red-300 opacity-50 animate-wave"
						/>
					</svg>
				</motion.div>
				{/* Middle Wave - Enhanced White */}
				<motion.div 
					className="absolute w-full h-56 md:h-64 lg:h-72 transform-gpu"
					initial={{ y: 100, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 1, delay: 0.4 }}
				>
					<svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
						<path 
							d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,128C672,107,768,85,864,90.7C960,96,1056,128,1152,138.7C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
							className="fill-white opacity-70 animate-wave-slow"
						/>
					</svg>
				</motion.div>
				{/* Front Wave - Enhanced Light Red */}
				<motion.div 
					className="absolute w-full h-48 md:h-56 lg:h-64 transform-gpu"
					initial={{ y: 100, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 1, delay: 0.5 }}
				>
					<svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
						<path 
							d="M0,32L48,53.3C96,75,192,117,288,122.7C384,128,480,96,576,85.3C672,75,768,85,864,101.3C960,117,1056,139,1152,144C1248,149,1344,139,1392,133.3L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
							className="fill-red-200 opacity-60 animate-wave-slower"
						/>
					</svg>
				</motion.div>
			</div>

			<motion.div 
				className="absolute top-0 right-0 w-48 h-48 opacity-25 hidden lg:block"
				initial={{ scale: 0, rotate: 90 }}
				animate={{ scale: 1, rotate: 0 }}
				transition={{ duration: 1, delay: 0.7 }}
			>
				<svg viewBox="0 0 100 100" className="w-full h-full transform-gpu scale-x-[-1]">
					<path d="M0,0 L100,0 C100,50 50,100 0,100 L0,0 Z" className="fill-red-700" />
					<path d="M20,20 L80,20 C80,60 40,80 20,80 L20,20 Z" className="fill-white opacity-30" />
				</svg>
			</motion.div>
		</motion.div>
	);
};

export default function HeroSection() {
	const { scrollYProgress } = useScroll();
	const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
	const [isMounted, setIsMounted] = useState(false);

	useEffect(() => {
		setIsMounted(true);
	}, []);
	
	return (
		<motion.section 
			id="hero" 
			className="relative w-full bg-gradient-to-br from-red-100 via-white to-blue-50 py-12 md:py-16 overflow-hidden"
			style={{ scale: isMounted ? scale : 1 }}
		>
			{isMounted && <WaveBackground />}
			{isMounted && <BackgroundBubbles />}
			
			<div className="container relative mx-auto px-4 md:px-6 max-w-7xl">
				<div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
					{/* Enhanced Left Content */}
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, ease: "easeOut" }}
						className="flex flex-col space-y-6 md:space-y-8 text-center lg:text-left"
					>
						{/* Program Tagline - To the Point */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
							className="space-y-2"
						>
							<div className="inline-block bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-semibold">
								🚀 Program Bootcamp AI 100% GRATIS
							</div>
							<p className="text-base sm:text-lg text-gray-600 font-medium">
								Pelatihan intensif 1 bulan untuk seluruh masyarakat Indonesia
							</p>
						</motion.div>

						{/* Enhanced Heading with Mobile Layout */}
						<motion.h1
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
							className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1]"
						>
							<span className="block text-red-700">Kebangkitan</span>
							<span className="block">Generasi Muda</span>
							<span className="block text-red-700">Indonesia</span>
						</motion.h1>

						{/* Enhanced Description */}
						<motion.div 
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
							className="space-y-4"
						>
							<p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
								Mewujudkan kemandirian teknologi AI Indonesia melalui talenta terbaik bangsa. 
								<span className="text-red-600 font-semibold"> Terbuka untuk semua kalangan masyarakat Indonesia.</span>
							</p>

							{/* Enhanced Stats */}
							<div className="grid grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0 pt-2">
								<motion.div 
									initial={{ scale: 0.9, opacity: 0 }}
									animate={{ scale: 1, opacity: 1 }}
									transition={{ duration: 0.5, delay: 0.6 }}
									className="relative overflow-hidden bg-gradient-to-br from-red-100 to-white p-4 rounded-xl border border-red-200/50 shadow-lg shadow-red-500/5"
								>
									<div className="relative z-10">
										<div className="text-2xl font-bold text-red-700">
											<CountUp end={99} duration={3} suffix="+" />
										</div>
										<div className="text-sm text-gray-600 font-medium">Produk Inovasi AI</div>
									</div>
									<div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h10v10H0zm10%2010h10v10H10z%22%20fill%3D%22%23DC2626%22%20fill-opacity%3D%220.1%22%2F%3E%3C%2Fsvg%3E')] opacity-30" />
								</motion.div>
								<motion.div 
									initial={{ scale: 0.9, opacity: 0 }}
									animate={{ scale: 1, opacity: 1 }}
									transition={{ duration: 0.5, delay: 0.8 }}
									className="relative overflow-hidden bg-gradient-to-br from-red-100 to-white p-4 rounded-xl border border-red-200/50 shadow-lg shadow-red-500/5"
								>
									<div className="relative z-10">
										<div className="text-2xl font-bold text-red-700">
											<CountUp end={100} duration={3} suffix="+" />
										</div>
										<div className="text-sm text-gray-600 font-medium">Teknologi AI Terkini</div>
									</div>
									<div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M0%200h10v10H0zm10%2010h10v10H10z%22%20fill%3D%22%23DC2626%22%20fill-opacity%3D%220.1%22%2F%3E%3C%2Fsvg%3E')] opacity-30" />
								</motion.div>
							</div>
						</motion.div>

						{/* Enhanced CTA Button */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
							className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
						>
							<Button
								size="lg"
								className="relative overflow-hidden bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-xl shadow-red-500/20 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 text-base sm:text-lg py-6 px-8 rounded-2xl border border-red-400/20 min-w-[200px] sm:min-w-[250px]"
								asChild
							>
								<Link href="https://docs.google.com/forms/d/e/1FAIpQLSdAVRPlfFOUnQFjFcSiY7oYGiqvLtqcgII3WYYIge9lZ0YVNQ/viewform?usp=header" target="_blank" rel="noopener noreferrer" className="relative z-10">
									<span className="flex items-center gap-3 justify-center">
										Daftar Sekarang - 100% GRATIS
										<ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce-x" />
									</span>
								</Link>
							</Button>
						</motion.div>
					</motion.div>

					{/* Enhanced Right Image */}
					<motion.div
						initial={{ opacity: 0, x: 20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
						className="relative w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[3/2] mt-8 lg:mt-0"
					>
						<motion.div
							whileHover={{ scale: 1.02 }}
							transition={{ duration: 0.5, ease: "easeOut" }}
							className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-red-500/20 border-2 border-red-200/30 backdrop-blur-sm"
						>
							<div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent" />
							<Image
								src="/images/ai3.png"
								alt="AI Generasi Digital Indonesia"
								fill
								className="object-cover rounded-3xl transition-transform duration-700"
								priority
								sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
								quality={90}
							/>
						</motion.div>
					</motion.div>
				</div>
			</div>

			{/* Enhanced Animations */}
			<style jsx>{`
				@keyframes wave {
					0% { transform: translateX(0) translateZ(0) scaleY(1); }
					50% { transform: translateX(-25%) translateZ(0) scaleY(0.95); }
					100% { transform: translateX(-50%) translateZ(0) scaleY(1); }
				}
				@keyframes wave-slow {
					0% { transform: translateX(0) translateZ(0) scaleY(1); }
					50% { transform: translateX(-15%) translateZ(0) scaleY(0.97); }
					100% { transform: translateX(-30%) translateZ(0) scaleY(1); }
				}
				@keyframes wave-slower {
					0% { transform: translateX(0) translateZ(0) scaleY(1); }
					50% { transform: translateX(-10%) translateZ(0) scaleY(0.98); }
					100% { transform: translateX(-20%) translateZ(0) scaleY(1); }
				}
				.animate-wave {
					animation: wave 20s cubic-bezier(0.4, 0.2, 0.2, 1) infinite;
					will-change: transform;
				}
				.animate-wave-slow {
					animation: wave-slow 25s cubic-bezier(0.4, 0.2, 0.2, 1) infinite;
					will-change: transform;
				}
				.animate-wave-slower {
					animation: wave-slower 30s cubic-bezier(0.4, 0.2, 0.2, 1) infinite;
					will-change: transform;
				}
			`}</style>
		</motion.section>
	);
}
