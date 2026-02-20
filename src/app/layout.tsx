import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

const SITE_NAME = "Couple Memo";
const SITE_DESCRIPTION =
	"Your love story, mapped. Turn photo memories into date ideas—100% on-device privacy.";
const BASE_URL = "https://couplememo.app";

export const metadata: Metadata = {
	metadataBase: new URL(BASE_URL),
	title: {
		default: `${SITE_NAME} – Your love story, mapped`,
		template: `%s | ${SITE_NAME}`,
	},
	description: SITE_DESCRIPTION,
	keywords: [
		"couple app",
		"date ideas",
		"photo memories",
		"relationship",
		"privacy",
		"on-device",
	],
	authors: [{ name: SITE_NAME }],
	creator: SITE_NAME,
	openGraph: {
		type: "website",
		locale: "en_US",
		url: BASE_URL,
		siteName: SITE_NAME,
		title: `${SITE_NAME} – Your love story, mapped`,
		description: SITE_DESCRIPTION,
	},
	twitter: {
		card: "summary_large_image",
		title: `${SITE_NAME} – Your love story, mapped`,
		description: SITE_DESCRIPTION,
	},
	robots: "index, follow",
	icons: {
		icon: "/icon.png",
		apple: "/icon.png",
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#1a1d2e" },
	],
};

function ThemeScript() {
	return (
		<script
			dangerouslySetInnerHTML={{
				__html: `
(function() {
  var key = 'couplememo-theme';
  var stored = localStorage.getItem(key);
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  var theme = stored || (prefersDark ? 'dark' : 'light');
  if (theme === 'dark') document.documentElement.classList.add('dark');
  else document.documentElement.classList.remove('dark');
})();
			`.trim(),
			}}
		/>
	);
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<ThemeScript />
			</head>
			<body
				className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
			>
				<header className="sticky top-0 z-10 border-b border-border bg-background/95 px-6 py-4 backdrop-blur sm:px-10">
					<div className="mx-auto flex max-w-6xl items-center justify-between">
						<Logo size={40} showText className="text-xl" />
						<ThemeToggle />
					</div>
				</header>
				<main className="mx-auto max-w-6xl px-6 pb-8 pt-8 sm:px-10">
					{children}
				</main>
			</body>
		</html>
	);
}
