import type { ReactNode } from "react";

interface FeatureCardProps {
	title: string;
	description: string;
	icon: ReactNode;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
	return (
		<article className="rounded-2xl border border-border bg-card p-6 transition hover:border-accent/40 sm:p-8">
			<div className="mb-4 inline-flex rounded-xl bg-accent/15 p-3 text-accent" aria-hidden>
				{icon}
			</div>
			<h3 className="text-lg font-semibold text-text-primary">{title}</h3>
			<p className="mt-2 text-text-muted">{description}</p>
		</article>
	);
}
