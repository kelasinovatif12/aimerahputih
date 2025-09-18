"use client";

import {
	type AISuggestionsOutput,
	getAISuggestions,
} from "@/ai/flows/ai-assistance-suggestions";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Wand2 } from "lucide-react";
import { useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import * as z from "zod";

const aiDemoSchema = z.object({
	userWorkflowDescription: z
		.string()
		.min(10, "Deskripsi alur kerja minimal 10 karakter."),
	learningProgress: z.string().min(5, "Progres belajar minimal 5 karakter."),
});

type AIDemoFormData = z.infer<typeof aiDemoSchema>;

export default function AIAssistanceDemo() {
	const [suggestion, setSuggestion] = useState<AISuggestionsOutput | null>(
		null,
	);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<AIDemoFormData>({
		resolver: zodResolver(aiDemoSchema),
	});

	const onSubmit: SubmitHandler<AIDemoFormData> = async (data) => {
		setIsLoading(true);
		setError(null);
		setSuggestion(null);
		try {
			const result = await getAISuggestions(data);
			setSuggestion(result);
		} catch (e) {
			setError("Gagal mendapatkan saran AI. Silakan coba lagi.");
			console.error(e);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<section className="bg-surface w-full">
			<div className="container mx-auto px-4 md:px-6 max-w-7xl">
				<div className="text-center mb-12 max-w-4xl mx-auto">
					<h2 className="text-3xl font-bold tracking-tight sm:text-4xl flex items-center justify-center gap-2 text-surface-foreground">
						<Wand2 className="h-8 w-8 text-brand" /> Alat Bantuan AI
						Terintegrasi
					</h2>
					<p className="mt-4 text-lg text-surface-muted-foreground max-w-2xl mx-auto">
						Rasakan bagaimana AI dapat membantu Anda selama bootcamp. Coba demo
						sederhana alat pemberi saran kami.
					</p>
				</div>

				<div className="grid md:grid-cols-2 gap-8 items-start">
					<Card className="shadow-lg bg-surface border-brand/10">
						<CardHeader>
							<CardTitle className="text-surface-foreground">
								Dapatkan Saran AI
							</CardTitle>
							<CardDescription className="text-surface-muted-foreground">
								Masukkan deskripsi alur kerja pengembangan dan progres belajar
								Anda dalam konteks software engineering.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
								<div>
									<Label
										htmlFor="userWorkflowDescription"
										className="text-surface-foreground"
									>
										Deskripsi Alur Kerja Developer
									</Label>
									<Textarea
										id="userWorkflowDescription"
										{...register("userWorkflowDescription")}
										placeholder="Contoh: Saya sedang mengembangkan aplikasi React dan kesulitan dengan manajemen state menggunakan Redux."
										className="mt-1 min-h-[100px] bg-surface border-brand/20 focus:border-brand"
									/>
									{errors.userWorkflowDescription && (
										<p className="text-sm text-feedback-error mt-1">
											{errors.userWorkflowDescription.message}
										</p>
									)}
								</div>
								<div>
									<Label
										htmlFor="learningProgress"
										className="text-surface-foreground"
									>
										Progres Belajar Saat Ini
									</Label>
									<Input
										id="learningProgress"
										{...register("learningProgress")}
										placeholder="Contoh: Sudah memahami dasar React hooks dan ingin mempelajari state management."
										className="mt-1 bg-surface border-brand/20 focus:border-brand"
									/>
									{errors.learningProgress && (
										<p className="text-sm text-feedback-error mt-1">
											{errors.learningProgress.message}
										</p>
									)}
								</div>
								<Button
									type="submit"
									variant="brand"
									className="w-full"
									disabled={isLoading}
								>
									{isLoading ? (
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
									) : (
										<Wand2 className="mr-2 h-4 w-4" />
									)}
									Dapatkan Saran
								</Button>
							</form>
						</CardContent>
					</Card>

					<Card className="shadow-lg bg-surface-muted min-h-[300px] flex flex-col items-center justify-center p-6 border-brand/10">
						{isLoading && (
							<Loader2 className="h-12 w-12 animate-spin text-brand" />
						)}
						{error && !isLoading && (
							<p className="text-feedback-error text-center">
								{error === "Gagal mendapatkan saran AI. Silakan coba lagi."
									? error
									: "Maaf, saya hanya dapat memberikan saran terkait pengembangan perangkat lunak."}
							</p>
						)}
						{suggestion && !isLoading && !error && (
							<div className="text-center">
								<h3 className="text-xl font-semibold text-brand mb-2">
									Saran Untuk Anda:
								</h3>
								<p className="text-2xl font-bold text-accent-primary mb-1">
									{suggestion.suggestedTool}
								</p>
								<p className="text-md text-surface-foreground italic">
									&ldquo;{suggestion.reason}&rdquo;
								</p>
								<Button
									variant="outline"
									size="sm"
									onClick={() => {
										setSuggestion(null);
										reset();
									}}
									className="mt-6 border-brand/20 hover:bg-brand/5"
								>
									Coba Lagi
								</Button>
							</div>
						)}
						{!suggestion && !isLoading && !error && (
							<div className="text-center text-surface-muted-foreground">
								<Wand2 className="h-16 w-16 mx-auto mb-4 opacity-50" />
								<p>Hasil saran AI akan muncul di sini.</p>
							</div>
						)}
					</Card>
				</div>
			</div>
		</section>
	);
}
