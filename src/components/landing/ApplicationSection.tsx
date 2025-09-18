"use client";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import * as z from "zod";

const step1Schema = z.object({
	fullName: z.string().min(3, "Nama lengkap minimal 3 karakter"),
	email: z.string().email("Format email tidak valid"),
	phone: z
		.string()
		.min(10, "Nomor telepon minimal 10 digit")
		.regex(/^\+?[0-9\s-]{10,}$/, "Format nomor telepon tidak valid"),
});

const step2Schema = z.object({
	linkedinUrl: z
		.string()
		.url("URL LinkedIn tidak valid")
		.optional()
		.or(z.literal("")),
	githubUrl: z
		.string()
		.url("URL GitHub tidak valid")
		.optional()
		.or(z.literal("")),
	motivation: z
		.string()
		.min(50, "Motivasi minimal 50 karakter")
		.max(500, "Motivasi maksimal 500 karakter"),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type FormData = Step1Data & Step2Data;

export default function ApplicationSection() {
	const [currentStep, setCurrentStep] = useState(1);
	const [formData, setFormData] = useState<Partial<FormData>>({});
	const { toast } = useToast();
	const [isSubmitting, setIsSubmitting] = useState(false);

	const {
		register: registerStep1,
		handleSubmit: handleSubmitStep1,
		formState: { errors: errorsStep1 },
		trigger: triggerStep1,
	} = useForm<Step1Data>({
		resolver: zodResolver(step1Schema),
		defaultValues: formData,
	});

	const {
		register: registerStep2,
		handleSubmit: handleSubmitStep2,
		formState: { errors: errorsStep2 },
	} = useForm<Step2Data>({
		resolver: zodResolver(step2Schema),
		defaultValues: formData,
	});

	const handleNext = async () => {
		const isValid = await triggerStep1();
		if (isValid) {
			setCurrentStep(2);
		}
	};

	const handleBack = () => {
		setCurrentStep(1);
	};

	const onSubmit: SubmitHandler<FormData> = async (data) => {
		setIsSubmitting(true);
		setFormData((prev) => ({ ...prev, ...data }));
		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 2000));
		console.log("Form submitted:", { ...formData, ...data });
		toast({
			title: "Pendaftaran Terkirim!",
			description:
				"Terima kasih telah mendaftar. Kami akan segera menghubungi Anda.",
			variant: "default",
		});
		setIsSubmitting(false);
		// Reset form or redirect user
		setCurrentStep(1);
		setFormData({});
		// Consider reseting react-hook-form state as well if needed
	};

	const processStep1: SubmitHandler<Step1Data> = (data) => {
		setFormData((prev) => ({ ...prev, ...data }));
		handleNext();
	};

	const processStep2: SubmitHandler<Step2Data> = (data) => {
		onSubmit({ ...formData, ...data } as FormData);
	};

	return (
		<section id="application-form" className="bg-surface-muted">
			<div className="container px-4 md:px-6">
				<Card className="max-w-2xl mx-auto shadow-xl bg-surface border-brand/10">
					<CardHeader className="text-center">
						<CardTitle className="text-3xl font-bold text-surface-foreground">
							Daftar Program Bootcamp AI
						</CardTitle>
						<CardDescription className="text-md text-surface-muted-foreground">
							Hanya 10 developer terpilih. Isi formulir di bawah untuk
							kesempatan emas ini.
						</CardDescription>
					</CardHeader>
					<CardContent>
						{/* Progress Bar */}
						<div className="mb-6">
							<div className="relative pt-1">
								<div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-brand/20">
									<div
										style={{ width: `${(currentStep / 2) * 100}%` }}
										className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-brand transition-all duration-500 ease-out"
									/>
								</div>
							</div>
							<p className="text-center text-sm text-surface-muted-foreground">
								Langkah {currentStep} dari 2
							</p>
						</div>

						{currentStep === 1 && (
							<form
								onSubmit={handleSubmitStep1(processStep1)}
								className="space-y-6"
							>
								<div>
									<Label htmlFor="fullName" className="text-surface-foreground">
										Nama Lengkap
									</Label>
									<Input
										id="fullName"
										{...registerStep1("fullName")}
										placeholder="Contoh: Budi Sanjaya"
										className="mt-1 bg-surface border-brand/20 focus:border-brand"
									/>
									{errorsStep1.fullName && (
										<p className="text-sm text-feedback-error mt-1">
											{errorsStep1.fullName.message}
										</p>
									)}
								</div>
								<div>
									<Label htmlFor="email" className="text-surface-foreground">
										Alamat Email
									</Label>
									<Input
										id="email"
										type="email"
										{...registerStep1("email")}
										placeholder="email@example.com"
										className="mt-1 bg-surface border-brand/20 focus:border-brand"
									/>
									{errorsStep1.email && (
										<p className="text-sm text-feedback-error mt-1">
											{errorsStep1.email.message}
										</p>
									)}
								</div>
								<div>
									<Label htmlFor="phone" className="text-surface-foreground">
										Nomor Telepon (WhatsApp Aktif)
									</Label>
									<Input
										id="phone"
										type="tel"
										{...registerStep1("phone")}
										placeholder="+62 812 3456 7890"
										className="mt-1 bg-surface border-brand/20 focus:border-brand"
									/>
									{errorsStep1.phone && (
										<p className="text-sm text-feedback-error mt-1">
											{errorsStep1.phone.message}
										</p>
									)}
								</div>
								<Button type="submit" variant="brand" className="w-full">
									Lanjut
								</Button>
							</form>
						)}

						{currentStep === 2 && (
							<form
								onSubmit={handleSubmitStep2(processStep2)}
								className="space-y-6"
							>
								<div>
									<Label
										htmlFor="linkedinUrl"
										className="text-surface-foreground"
									>
										Profil LinkedIn (Opsional)
									</Label>
									<Input
										id="linkedinUrl"
										{...registerStep2("linkedinUrl")}
										placeholder="https://linkedin.com/in/username"
										className="mt-1 bg-surface border-brand/20 focus:border-brand"
									/>
									{errorsStep2.linkedinUrl && (
										<p className="text-sm text-feedback-error mt-1">
											{errorsStep2.linkedinUrl.message}
										</p>
									)}
								</div>
								<div>
									<Label
										htmlFor="githubUrl"
										className="text-surface-foreground"
									>
										Profil GitHub (Opsional)
									</Label>
									<Input
										id="githubUrl"
										{...registerStep2("githubUrl")}
										placeholder="https://github.com/username"
										className="mt-1 bg-surface border-brand/20 focus:border-brand"
									/>
									{errorsStep2.githubUrl && (
										<p className="text-sm text-feedback-error mt-1">
											{errorsStep2.githubUrl.message}
										</p>
									)}
								</div>
								<div>
									<Label
										htmlFor="motivation"
										className="text-surface-foreground"
									>
										Motivasi Mengikuti Bootcamp (Min 50 karakter)
									</Label>
									<Textarea
										id="motivation"
										{...registerStep2("motivation")}
										placeholder="Jelaskan mengapa Anda tertarik bergabung..."
										className="mt-1 min-h-[120px] bg-surface border-brand/20 focus:border-brand"
									/>
									{errorsStep2.motivation && (
										<p className="text-sm text-feedback-error mt-1">
											{errorsStep2.motivation.message}
										</p>
									)}
								</div>
								<div className="flex gap-4">
									<Button
										type="button"
										variant="outline"
										onClick={handleBack}
										className="w-full border-brand/20 hover:bg-brand/5"
									>
										Kembali
									</Button>
									<Button
										type="submit"
										variant="brand"
										className="w-full"
										disabled={isSubmitting}
									>
										{isSubmitting && (
											<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										)}
										Kirim Pendaftaran
									</Button>
								</div>
							</form>
						)}
					</CardContent>
					<CardFooter>
						<p className="text-xs text-surface-muted-foreground text-center w-full">
							Dengan mengirimkan formulir ini, Anda setuju dengan{" "}
							<a
								href="/syarat-ketentuan"
								className="underline text-brand hover:text-brand-600"
							>
								Syarat & Ketentuan
							</a>{" "}
							kami.
						</p>
					</CardFooter>
				</Card>
			</div>
		</section>
	);
}
