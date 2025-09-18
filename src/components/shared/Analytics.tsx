"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

// Replace with your actual IDs
const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"; // Your GA4 Measurement ID
const HOTJAR_ID = process.env.NEXT_PUBLIC_HOTJAR_ID || "YOUR_HOTJAR_SITE_ID"; // Your Hotjar Site ID
const HOTJAR_SNIPPET_VERSION = 6;

// Tipe untuk gtag
type GtagArgs =
	| [string]
	| [string, Date | string]
	| [string, string, { page_path: string }];

// Tipe untuk Hotjar
interface HotjarFunction {
	(...args: unknown[]): void;
	q: unknown[][];
}

interface HotjarWindow extends Window {
	hj?: HotjarFunction;
	_hjSettings?: {
		hjid: number;
		hjsv: number;
	};
}

declare global {
	interface Window {
		dataLayer: GtagArgs[];
		gtag?: (...args: GtagArgs) => void;
	}
}

function AnalyticsContent() {
	const pathname = usePathname();
	const searchParams = useSearchParams();

	useEffect(() => {
		// Google Analytics 4
		if (GA_TRACKING_ID && GA_TRACKING_ID !== "G-XXXXXXXXXX") {
			const scriptId = "ga-analytics";
			if (document.getElementById(scriptId)) return;

			const script = document.createElement("script");
			script.id = scriptId;
			script.async = true;
			script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
			document.head.appendChild(script);

			window.dataLayer = window.dataLayer || [];
			function gtag(...args: GtagArgs) {
				window.dataLayer.push(args);
			}
			gtag("js", new Date());
			gtag("config", GA_TRACKING_ID, {
				page_path: window.location.pathname,
			});
		}
	}, []); // Run once on mount

	useEffect(() => {
		if (GA_TRACKING_ID && GA_TRACKING_ID !== "G-XXXXXXXXXX") {
			const url = pathname + searchParams.toString();
			function gtag(...args: GtagArgs) {
				window.dataLayer.push(args);
			}
			gtag("config", GA_TRACKING_ID, {
				page_path: url,
			});
		}
	}, [pathname, searchParams]); // Track page views

	useEffect(() => {
		// Hotjar
		if (HOTJAR_ID && HOTJAR_ID !== "YOUR_HOTJAR_SITE_ID") {
			const scriptId = "hotjar-script";
			if (document.getElementById(scriptId)) return;

			const win = window as HotjarWindow;

			// Initialize Hotjar
			const hjFunction = Object.assign(
				(...args: unknown[]) => {
					hjFunction.q.push(args);
				},
				{ q: [] as unknown[][] },
			) as HotjarFunction;

			win.hj = hjFunction;

			// Setup Hotjar settings
			win._hjSettings = {
				hjid: Number.parseInt(HOTJAR_ID),
				hjsv: HOTJAR_SNIPPET_VERSION,
			};

			// Create and append script
			const head = document.getElementsByTagName("head")[0];
			const script = document.createElement("script");
			script.async = true;
			script.id = scriptId;
			script.src = `https://static.hotjar.com/c/hotjar-${win._hjSettings.hjid}.js?sv=${win._hjSettings.hjsv}`;
			head.appendChild(script);
		}
	}, []); // Run once on mount

	return null;
}

export function Analytics() {
	return (
		<Suspense fallback={null}>
			<AnalyticsContent />
		</Suspense>
	);
}
