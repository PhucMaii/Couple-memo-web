import { Hero } from "@/components/landing/hero";
import { FeatureCard } from "@/components/landing/feature-card";
import { Footer } from "@/components/landing/footer";

const FEATURES = [
	{
		title: "Memory Map",
		description:
			"See every place you’ve captured together on a beautiful map. Your shared moments, visualized.",
		icon: (
			<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
				/>
			</svg>
		),
	},
	{
		title: "Smart Date Suggestions",
		description:
			"Get personalized date ideas based on your favorite spots and new places nearby you’ll love.",
		icon: (
			<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
				/>
			</svg>
		),
	},
	{
		title: "100% On-Device Privacy",
		description:
			"Photos stay on your device. We only use time and location from metadata—nothing is uploaded.",
		icon: (
			<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
				/>
			</svg>
		),
	},
	{
		title: "Relive Your Favorite Places",
		description:
			"Revisit the cafés, parks, and spots that matter. Plan returns and discover similar places.",
		icon: (
			<svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path
					strokeLinecap="round"
					strokeLinejoin="round"
					strokeWidth={2}
					d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
				/>
			</svg>
		),
	},
];

const STEPS = [
	{
		step: 1,
		title: "Scan your photo metadata",
		description: "Couple Memo reads only the date and location from your photos—no images are uploaded.",
	},
	{
		step: 2,
		title: "Discover your favorite places",
		description: "See where you’ve been together on a map and which spots you visit most.",
	},
	{
		step: 3,
		title: "Get personalized date ideas",
		description: "Receive suggestions for dates based on your history and new places nearby.",
	},
];

export default function HomePage() {
	return (
		<>
			<Hero />
			<section
				aria-labelledby="features-heading"
				className="mx-auto mt-16 max-w-6xl px-6 sm:px-10"
			>
				<h2
					id="features-heading"
					className="text-center text-2xl font-bold text-text-primary sm:text-3xl"
				>
					Built for couples who love exploring
				</h2>
				<p className="mx-auto mt-2 max-w-2xl text-center text-text-muted">
					Turn your camera roll into a map of your relationship and never run out of date ideas.
				</p>
				<ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{FEATURES.map((feature) => (
						<li key={feature.title}>
							<FeatureCard
								title={feature.title}
								description={feature.description}
								icon={feature.icon}
							/>
						</li>
					))}
				</ul>
			</section>
			<section
				aria-labelledby="how-it-works-heading"
				className="mx-auto mt-20 max-w-6xl px-6 sm:px-10"
			>
				<h2
					id="how-it-works-heading"
					className="text-center text-2xl font-bold text-text-primary sm:text-3xl"
				>
					How it works
				</h2>
				<ol className="mx-auto mt-10 max-w-2xl space-y-8">
					{STEPS.map((item) => (
						<li key={item.step} className="flex gap-4">
							<span
								className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/20 text-lg font-bold text-brand"
								aria-hidden
							>
								{item.step}
							</span>
							<div>
								<h3 className="text-lg font-semibold text-text-primary">
									{item.title}
								</h3>
								<p className="mt-1 text-text-muted">{item.description}</p>
							</div>
						</li>
					))}
				</ol>
			</section>
			<section
				aria-labelledby="privacy-heading"
				className="mx-auto mt-20 max-w-3xl px-6 text-center sm:px-10 pb-12"
			>
				<div className="rounded-2xl border border-border bg-card px-6 py-12 sm:px-10 sm:py-16">
					<h2
						id="privacy-heading"
						className="text-2xl font-bold text-text-primary sm:text-3xl"
					>
						Your photos never leave your device.
					</h2>
					<p className="mt-4 text-lg text-text-muted">
						Couple Memo only reads the date and location stored in your photo
						metadata. No images are uploaded to any server. Everything stays
						local—so your memories stay private.
					</p>
				</div>
			</section>
			<Footer />
		</>
	);
}
