import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export default function KebijakanPrivasi() {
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
							<Shield className="w-6 h-6 text-red-600" />
						</div>
						<h1 className="text-3xl font-bold text-gray-900">Privacy Policy</h1>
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
							This Privacy Policy describes how AI MERAH PUTIH ("we," "us," or "our") collects, uses, and protects your personal information when you use our services.
						</p>
					</div>

					{/* Information We Collect */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Information We Collect</h2>
						<p className="text-gray-700 mb-4">We collect information you provide directly to us, such as:</p>
						<ul className="text-gray-700 space-y-2 ml-4">
							<li>• Name, email address, and phone number</li>
							<li>• Educational and professional background</li>
							<li>• Program application information</li>
							<li>• Communication preferences</li>
						</ul>
					</div>

					{/* How We Use Information */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">How We Use Information</h2>
						<p className="text-gray-700 mb-4">We use the information we collect to:</p>
						<ul className="text-gray-700 space-y-2 ml-4">
							<li>• Process program applications and registrations</li>
							<li>• Communicate with you about our programs</li>
							<li>• Provide educational services and support</li>
							<li>• Improve our services and user experience</li>
							<li>• Comply with legal obligations</li>
						</ul>
					</div>

					{/* Information Sharing */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Information Sharing</h2>
						<p className="text-gray-700">
							We do not sell, rent, or share your personal information with third parties, except as described in this policy or with your consent.
						</p>
					</div>

					{/* Data Security */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Data Security</h2>
						<p className="text-gray-700">
							We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
						</p>
					</div>

					{/* Your Rights */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Your Rights</h2>
						<p className="text-gray-700 mb-4">You have the right to:</p>
						<ul className="text-gray-700 space-y-2 ml-4">
							<li>• Access your personal information</li>
							<li>• Correct inaccurate information</li>
							<li>• Request deletion of your data</li>
							<li>• Opt-out of certain communications</li>
						</ul>
					</div>

					{/* Cookies */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Cookies</h2>
						<p className="text-gray-700">
							We use cookies to enhance your browsing experience and analyze website traffic. You can control cookie settings through your browser preferences.
						</p>
					</div>

					{/* Changes to Policy */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Changes to This Policy</h2>
						<p className="text-gray-700">
							We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our website.
						</p>
					</div>

					{/* Contact Us */}
					<div className="mb-8">
						<h2 className="text-xl font-bold text-gray-900 mb-4">Contact Us</h2>
						<p className="text-gray-700 mb-4">If you have questions about this Privacy Policy, please contact us:</p>
						<div className="bg-gray-50 p-4 rounded-lg">
							<p className="text-gray-700"><strong>Email:</strong> aiindonesiakreatif@gmail.com</p>
							<p className="text-gray-700"><strong>WhatsApp:</strong> +62 857-1220-8535</p>
						</div>
					</div>

					{/* Footer */}
					<div className="border-t border-gray-200 pt-6">
						<p className="text-sm text-gray-600 text-center">
							AI MERAH PUTIH is committed to protecting your privacy and ensuring transparency in data handling.
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
