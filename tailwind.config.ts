import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/components/**/*.{js,ts,jsx,tsx,mdx}",
		"./src/app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			fontFamily: {
				sans: ['var(--font-jakarta)', 'var(--font-fallback)'],
			},
			fontSize: {
				'xs': ['0.75rem', { lineHeight: '1rem' }],
				'sm': ['0.875rem', { lineHeight: '1.25rem' }],
				'base': ['1rem', { lineHeight: '1.5rem' }],
				'lg': ['1.125rem', { lineHeight: '1.75rem' }],
				'xl': ['1.25rem', { lineHeight: '1.75rem' }],
				'2xl': ['1.5rem', { lineHeight: '2rem' }],
				'3xl': ['1.875rem', { lineHeight: '2.25rem' }],
				'4xl': ['2.25rem', { lineHeight: '2.5rem' }],
				'5xl': ['3rem', { lineHeight: '1.15' }],
				'6xl': ['3.75rem', { lineHeight: '1.1' }],
				'fluid-sm': ['clamp(0.875rem, 0.875rem + 0.5vw, 1rem)', { lineHeight: '1.5' }],
				'fluid-base': ['clamp(1rem, 1rem + 0.5vw, 1.125rem)', { lineHeight: '1.5' }],
				'fluid-lg': ['clamp(1.125rem, 1.125rem + 0.5vw, 1.25rem)', { lineHeight: '1.5' }],
				'fluid-xl': ['clamp(1.25rem, 1.25rem + 1vw, 1.5rem)', { lineHeight: '1.4' }],
				'fluid-2xl': ['clamp(1.5rem, 1.5rem + 1.5vw, 2rem)', { lineHeight: '1.3' }],
				'fluid-3xl': ['clamp(2rem, 2rem + 2vw, 2.5rem)', { lineHeight: '1.2' }],
				'fluid-4xl': ['clamp(2.5rem, 2.5rem + 2.5vw, 3.5rem)', { lineHeight: '1.1' }],
			},
			letterSpacing: {
				tighter: '-0.05em',
				tight: '-0.025em',
				normal: '0',
				wide: '0.025em',
				wider: '0.05em',
				widest: '0.1em',
			},
			lineHeight: {
				none: '1',
				tight: '1.25',
				snug: '1.375',
				normal: '1.5',
				relaxed: '1.625',
				loose: '2',
			},
			colors: {
				// Brand Colors
				brand: {
					DEFAULT: 'hsl(var(--color-brand))',
					foreground: 'hsl(var(--color-brand-foreground))',
					50: 'hsl(var(--color-brand-50))',
					100: 'hsl(var(--color-brand-100))',
					200: 'hsl(var(--color-brand-200))',
					300: 'hsl(var(--color-brand-300))',
					400: 'hsl(var(--color-brand-400))',
					500: 'hsl(var(--color-brand-500))',
					600: 'hsl(var(--color-brand-600))',
					700: 'hsl(var(--color-brand-700))',
					800: 'hsl(var(--color-brand-800))',
					900: 'hsl(var(--color-brand-900))',
				},

				// Surface Colors
				surface: {
					DEFAULT: 'hsl(var(--color-surface))',
					foreground: 'hsl(var(--color-surface-foreground))',
					muted: 'hsl(var(--color-surface-muted))',
					'muted-foreground': 'hsl(var(--color-surface-muted-foreground))',
					inverted: 'hsl(var(--color-surface-inverted))',
					'inverted-foreground': 'hsl(var(--color-surface-inverted-foreground))',
				},

				// Interactive Colors
				interactive: {
					DEFAULT: 'hsl(var(--color-interactive))',
					foreground: 'hsl(var(--color-interactive-foreground))',
					hover: 'hsl(var(--color-interactive-hover))',
					active: 'hsl(var(--color-interactive-active))',
					disabled: 'hsl(var(--color-interactive-disabled))',
				},

				// Accent Colors
				accent: {
					primary: {
						DEFAULT: 'hsl(var(--color-accent-primary))',
						foreground: 'hsl(var(--color-accent-primary-foreground))',
						hover: 'hsl(var(--color-accent-primary-hover))',
						active: 'hsl(var(--color-accent-primary-active))',
					},
					secondary: {
						DEFAULT: 'hsl(var(--color-accent-secondary))',
						foreground: 'hsl(var(--color-accent-secondary-foreground))',
						hover: 'hsl(var(--color-accent-secondary-hover))',
						active: 'hsl(var(--color-accent-secondary-active))',
					},
				},

				// Feedback Colors
				feedback: {
					success: {
						DEFAULT: 'hsl(var(--color-feedback-success))',
						foreground: 'hsl(var(--color-feedback-success-foreground))',
					},
					warning: {
						DEFAULT: 'hsl(var(--color-feedback-warning))',
						foreground: 'hsl(var(--color-feedback-warning-foreground))',
					},
					error: {
						DEFAULT: 'hsl(var(--color-feedback-error))',
						foreground: 'hsl(var(--color-feedback-error-foreground))',
					},
					info: {
						DEFAULT: 'hsl(var(--color-feedback-info))',
						foreground: 'hsl(var(--color-feedback-info-foreground))',
					},
				},

				// Component-specific colors
				button: {
					primary: {
						DEFAULT: 'hsl(var(--button-primary-bg))',
						foreground: 'hsl(var(--button-primary-text))',
						hover: 'hsl(var(--button-primary-hover))',
						active: 'hsl(var(--button-primary-active))',
						disabled: 'hsl(var(--button-primary-disabled))',
					},
					secondary: {
						DEFAULT: 'hsl(var(--button-secondary-bg))',
						foreground: 'hsl(var(--button-secondary-text))',
						hover: 'hsl(var(--button-secondary-hover))',
						active: 'hsl(var(--button-secondary-active))',
						disabled: 'hsl(var(--button-secondary-disabled))',
					},
				},

				// UI Colors
				border: 'hsl(var(--color-border))',
				ring: 'hsl(var(--color-ring))',

				// Chart Colors (if needed)
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			},
			textDecoration: {
				'thick': 'underline 0.2em',
				'thick-offset': 'underline 0.2em 2px',
				'wavy': 'underline wavy',
				'dotted': 'underline dotted',
				'gradient': 'underline linear-gradient(currentColor)',
			},
			textDecorationThickness: {
				'3': '3px',
				'4': '4px',
				'5': '5px',
			},
			textUnderlineOffset: {
				'3': '3px',
				'4': '4px',
				'5': '5px',
			},
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		require('@tailwindcss/typography'),
	],
} satisfies Config;
