import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function SyaratKetentuan() {
	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<div className="bg-white border-b border-gray-200">
				<div className="container mx-auto px-4 py-6 max-w-4xl">
					<Link 
						href="/" 
						className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors"
					>
						<ArrowLeft className="w-5 h-5" />
						Kembali ke Beranda
					</Link>
					<div className="mt-4 flex items-center gap-3">
						<div className="p-2 bg-red-100 rounded-lg">
							<FileText className="w-6 h-6 text-red-600" />
						</div>
						<h1 className="text-3xl font-bold text-gray-900">Terms of Service</h1>
					</div>
					<p className="mt-2 text-gray-600">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
				</div>
			</div>

			{/* Content */}
			<div className="container mx-auto px-4 py-8 max-w-4xl">
				<div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
					{/* Introduction */}
					<div className="mb-8">
						<p className="text-gray-700 leading-relaxed">
							These Terms of Service ("Terms") govern your use of AI MERAH PUTIH services and programs. By accessing or using our services, you agree to be bound by these Terms.
						</p>
					</div>

					{/* Services Description */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Services Description</h2>
						<p className="text-gray-700 mb-4">AI MERAH PUTIH provides:</p>
						<ul className="text-gray-700 space-y-2 ml-4">
							<li>• AI training and educational programs</li>
							<li>• Professional development courses</li>
							<li>• Certification programs</li>
							<li>• Mentorship and support services</li>
						</ul>
					</div>

					{/* Eligibility */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
						<p className="text-gray-700 mb-4">To use our services, you must:</p>
						<ul className="text-gray-700 space-y-2 ml-4">
							<li>• Be at least 17 years old</li>
							<li>• Be an Indonesian citizen</li>
							<li>• Have a commitment to learning</li>
							<li>• Agree to follow program guidelines</li>
						</ul>
					</div>

					{/* User Responsibilities */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">User Responsibilities</h2>
						<p className="text-gray-700 mb-4">You agree to:</p>
						<ul className="text-gray-700 space-y-2 ml-4">
							<li>• Provide accurate information</li>
							<li>• Attend scheduled sessions</li>
							<li>• Complete assigned tasks</li>
							<li>• Respect other participants</li>
							<li>• Use knowledge responsibly</li>
						</ul>
					</div>

					{/* Prohibited Activities */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Prohibited Activities</h2>
						<p className="text-gray-700 mb-4">You may not:</p>
						<ul className="text-gray-700 space-y-2 ml-4">
							<li>• Share program materials without permission</li>
							<li>• Use services for illegal purposes</li>
							<li>• Harass or discriminate against others</li>
							<li>• Attempt to gain unauthorized access</li>
							<li>• Violate intellectual property rights</li>
						</ul>
					</div>

					{/* Intellectual Property */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
						<p className="text-gray-700">
							All content, materials, and intellectual property provided through our services remain the property of AI MERAH PUTIH or its licensors. You may use these materials solely for educational purposes.
						</p>
					</div>

					{/* Termination */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Termination</h2>
						<p className="text-gray-700">
							We may terminate or suspend your access to our services at any time for violations of these Terms or for any other reason at our sole discretion.
						</p>
					</div>

					{/* Limitation of Liability */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
						<p className="text-gray-700">
							AI MERAH PUTIH shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.
						</p>
					</div>

					{/* Changes to Terms */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Changes to Terms</h2>
						<p className="text-gray-700">
							We reserve the right to modify these Terms at any time. We will notify users of any material changes by posting the updated Terms on our website.
						</p>
					</div>

					{/* Governing Law */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Governing Law</h2>
						<p className="text-gray-700">
							These Terms shall be governed by and construed in accordance with the laws of the Republic of Indonesia.
						</p>
					</div>

					{/* Contact Information */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h2>
						<p className="text-gray-700 mb-4">For questions about these Terms, please contact us:</p>
						<div className="bg-gray-50 p-4 rounded-lg">
							<p className="text-gray-700"><strong>Email:</strong> aiindonesiakreatif@gmail.com</p>
							<p className="text-gray-700"><strong>WhatsApp:</strong> +62 857-1220-8535</p>
						</div>
					</div>

					{/* Agreement */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Agreement</h2>
						<div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
							<p className="text-gray-700 text-center font-medium">
								By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
							</p>
						</div>
					</div>

					{/* Footer */}
					<div className="border-t border-gray-200 pt-6">
						<p className="text-sm text-gray-600 text-center">
							AI MERAH PUTIH is committed to providing high-quality AI education and preparing Indonesia's youth for the digital era.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
