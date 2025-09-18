"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ContactSection() {
	return (
		<section id="contact" className="w-full bg-white py-8 md:py-12 lg:py-16">
			<div className="container mx-auto px-4 max-w-7xl">
				<motion.div 
					className="text-center max-w-3xl mx-auto space-y-8"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, margin: "-100px" }}
					transition={{ duration: 0.8 }}
				>
					{/* Title */}
					<h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
						<motion.span 
							className="relative inline-block"
							initial={{ opacity: 0, scale: 0.95 }}
							animate={{ opacity: 1, scale: 1 }}
							transition={{ duration: 0.5, delay: 0.2 }}
						>
							Bergabung dengan <span className="text-red-700">AI MERAH PUTIH</span>
							<motion.div 
								className="absolute -bottom-2 left-0 w-full h-1 bg-red-700 rounded-full"
								initial={{ scaleX: 0 }}
								animate={{ scaleX: 1 }}
								transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
							/>
						</motion.span>
					</h2>

					{/* Description */}
					<motion.p 
						className="text-base md:text-lg text-gray-600"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.3 }}
					>
						Wujudkan transformasi digital Indonesia bersama kami. 
						Apapun latar belakang Anda - mahasiswa, pekerja, pengusaha, atau ASN - 
						ada jalur khusus untuk menguasai teknologi AI.
					</motion.p>

					{/* Program Information */}
					<motion.div
						className="bg-gray-50 border border-gray-200 rounded-xl p-6"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.4 }}
					>
						{/* Program Schedule */}
						<div className="mb-6 p-4 bg-white rounded-lg border border-red-200">
							<h3 className="text-lg font-bold text-red-700 mb-3 flex items-center gap-2">
								📅 Jadwal Program
							</h3>
							<div className="grid md:grid-cols-2 gap-4 text-sm">
								<div className="space-y-2">
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 bg-red-500 rounded-full"></span>
										<span><strong>Periode:</strong> 16 September - 10 Oktober 2025</span>
									</div>
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 bg-red-500 rounded-full"></span>
										<span><strong>Hari:</strong> Selasa & Jumat</span>
									</div>
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 bg-red-500 rounded-full"></span>
										<span><strong>Waktu:</strong> 19:00 - 20:30 WIB</span>
									</div>
								</div>
								<div className="space-y-2">
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 bg-red-500 rounded-full"></span>
										<span><strong>Frekuensi:</strong> 2x pertemuan per minggu</span>
									</div>
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 bg-red-500 rounded-full"></span>
										<span><strong>Durasi per sesi:</strong> 1,5 jam</span>
									</div>
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 bg-red-500 rounded-full"></span>
										<span><strong>Platform:</strong> Zoom Meeting</span>
									</div>
								</div>
							</div>
						</div>

						<h3 className="text-lg font-bold text-gray-900 mb-4">Peserta Yang Kami Cari:</h3>
						<div className="grid md:grid-cols-2 gap-4 text-sm md:text-base text-left">
							<div className="space-y-3">
								<div className="flex items-start gap-2">
									<span className="w-2 h-2 bg-red-500 rounded-full mt-2"></span>
									<div className="flex-1">
										<strong>Komitmen Tinggi</strong> - Siap belajar intensif
									</div>
								</div>
								<div className="flex items-start gap-2">
									<span className="w-2 h-2 bg-red-500 rounded-full mt-2"></span>
									<div className="flex-1">
										<strong>Semangat Pantang Menyerah</strong> - Tekun menghadapi tantangan
									</div>
								</div>
								<div className="flex items-start gap-2">
									<span className="w-2 h-2 bg-red-500 rounded-full mt-2"></span>
									<div className="flex-1">
										<strong>Bersedia Mengikuti Seluruh Rangkaian Program</strong> - Tanpa absen
									</div>
								</div>
							</div>
							<div className="space-y-3">
								<div className="flex items-start gap-2">
									<span className="w-2 h-2 bg-red-500 rounded-full mt-2"></span>
									<div className="flex-1">
										<strong>Visi Memajukan Indonesia</strong> - Cinta tanah air
									</div>
								</div>
								<div className="flex items-start gap-2">
									<span className="w-2 h-2 bg-red-500 rounded-full mt-2"></span>
									<div className="flex-1">
										<strong>Siap Berkolaborasi</strong> - Team player yang solid
									</div>
								</div>
							</div>
						</div>
						<div className="mt-4 text-left">
							<div className="bg-white rounded-lg p-3 border border-gray-300">
								<div className="text-base font-bold text-gray-900">
									Program <span className="text-red-600">100% GRATIS</span>
								</div>
								<div className="text-sm text-gray-600">
									Tanpa biaya apapun untuk seluruh peserta program
								</div>
							</div>
						</div>
					</motion.div>

					{/* Silabus QR Code */}
					<motion.div
						className="bg-white border-2 border-red-200 rounded-xl p-6 shadow-lg"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.45 }}
					>
						<div className="text-center space-y-4">
							<h3 className="text-lg font-bold text-gray-900">
								📚 Silabus Materi Program
							</h3>
							<p className="text-sm text-gray-600">
								Untuk melihat detail silabus materi program, scan QR Code di bawah ini:
							</p>
							<div className="flex justify-center">
								<div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
									<Image
										src="/images/silabus-aimerahputih.png"
										alt="QR Code Silabus Program AI MERAH PUTIH"
										width={150}
										height={150}
										className="rounded-lg"
									/>
								</div>
							</div>
							<p className="text-xs text-gray-500">
								Scan dengan kamera smartphone untuk mengakses silabus lengkap
							</p>
						</div>
					</motion.div>

					{/* CTA Buttons */}
			<motion.div 
						className="flex flex-col sm:flex-row justify-center gap-4 pt-4"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.5 }}
					>
						{/* Daftar Button */}
						<motion.div
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							transition={{ duration: 0.2 }}
						>
							<Button
								size="lg"
								className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-xl font-bold h-auto w-full sm:w-auto
								group transition-all duration-300 hover:-translate-y-1
								shadow-xl shadow-red-500/30 ring-2 ring-red-600"
								asChild
							>
								<Link
									href="https://docs.google.com/forms/d/e/1FAIpQLSdAVRPlfFOUnQFjFcSiY7oYGiqvLtqcgII3WYYIge9lZ0YVNQ/viewform?usp=header"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-2"
								>
									<motion.div
										animate={{ y: [0, -3, 0] }}
										transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
									>
										🚀
									</motion.div>
									Daftar Sekarang
								</Link>
							</Button>
						</motion.div>

						{/* WhatsApp Button */}
						<motion.div
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
							transition={{ duration: 0.2 }}
						>
							<Button
								size="lg"
								className="bg-white border-2 border-red-600 text-red-600 hover:bg-red-50 px-8 py-6 text-lg h-auto w-full sm:w-auto
								group transition-all duration-300 hover:-translate-y-1
								shadow-lg shadow-red-500/10"
								asChild
							>
								<Link
									href="https://wa.me/6285712208535?text=Hallo%20kak%2C%20saya%20ingin%20bertanya%20mengenai%20program%20AI%20MERAH%20PUTIH"
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-2"
								>
									<motion.div
										animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
										transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
									>
										<MessageCircle className="w-6 h-6" />
									</motion.div>
									Konsultasi via WhatsApp
								</Link>
							</Button>
						</motion.div>
					</motion.div>

					{/* Quote */}
					<motion.blockquote 
						className="text-lg md:text-xl text-gray-700 italic font-medium pt-8 border-t border-gray-100"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8, delay: 0.6 }}
					>
						&ldquo;Bergabunglah dalam gerakan transformasi digital Indonesia. 
						Hubungi kami untuk mengetahui jalur program yang sesuai dengan profil Anda.&rdquo;
					</motion.blockquote>
				</motion.div>
			</div>
		</section>
	);
}
