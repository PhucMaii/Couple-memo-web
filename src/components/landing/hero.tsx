import Link from "next/link";
import { APP_STORE_URL, ROUTES } from "@/lib/constants";

export function Hero() {
	return (
		<section
			aria-labelledby="hero-heading"
			className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand/20 via-accent/15 to-explore/10 px-6 py-16 text-center sm:px-10 sm:py-24 md:px-14 md:py-28"
		>
			<h1
				id="hero-heading"
				className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl md:text-5xl"
			>
				Your love story, mapped.
			</h1>
			<p className="mx-auto mt-4 max-w-xl text-lg text-text-muted sm:text-xl">
				Turn your photo memories into date ideas. Couple Memo discovers where
				you’ve been together and suggests places to go next.
			</p>
			<div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
				<Link
					href={APP_STORE_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-background"
				>
					Download on the App Store
				</Link>
				<Link
					href={ROUTES.PRIVACY}
					className="text-base font-medium text-text-muted underline decoration-border underline-offset-4 transition hover:text-text-primary"
				>
					Read our Privacy Policy
				</Link>
			</div>
		</section>
	);
}
