import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/landing/footer";
import { CONTACT_EMAIL, ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
	title: "Privacy Policy",
	description:
		"Couple Memo privacy policy: on-device processing, no photo uploads, no tracking.",
};

export default function PrivacyPage() {
	return (
		<article className="prose prose-slate dark:prose-invert mx-auto max-w-3xl">
			<h1 className="text-3xl font-bold text-text-primary sm:text-4xl">
				Privacy Policy
			</h1>
			<p className="mt-2 text-sm text-text-muted">
				Last updated: February 2025. This policy applies to the Couple Memo
				mobile application and related services in the United States and Canada.
			</p>

			<section className="mt-10">
				<h2 className="text-xl font-semibold text-text-primary">
					Overview
				</h2>
				<p className="mt-2 text-text-muted">
					Couple Memo (“we,” “our,” or “the app”) is designed with privacy first.
					Your photos are processed only on your device. We do not upload your
					photos, do not require an account, and do not use third-party tracking.
					This policy explains what information we use and how.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Information We Collect
				</h2>
				<p className="mt-2 text-text-muted">
					The app reads metadata from photos you choose to make available to it
					on your device. This metadata may include:
				</p>
				<ul className="mt-2 list-disc pl-6 text-text-muted">
					<li>Date and time the photo was taken</li>
					<li>Location (latitude/longitude) if stored in the photo</li>
				</ul>
				<p className="mt-2 text-text-muted">
					We do not collect, transmit, or store the actual image content. We do
					not collect your name, email, or other personally identifiable
					information unless you voluntarily contact us (e.g. via support email).
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					How We Use Information
				</h2>
				<p className="mt-2 text-text-muted">
					Metadata read from your photos is used only on your device to:
				</p>
				<ul className="mt-2 list-disc pl-6 text-text-muted">
					<li>Display places you’ve been on a map</li>
					<li>Suggest date ideas based on your favorite or nearby places</li>
					<li>Show nearby memories when you allow location access</li>
				</ul>
				<p className="mt-2 text-text-muted">
					Location permission is used only to show relevant nearby content. We
					do not continuously track or store your location on our servers.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Data Storage
				</h2>
				<p className="mt-2 text-text-muted">
					All processing of your photos and their metadata happens on your
					device. We do not upload your photos or store them on our servers.
					Any data the app keeps (e.g. preferences or cached map data) is stored
					locally on your device and is under your control. Deleting the app
					removes this local data.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Third-Party Services
				</h2>
				<p className="mt-2 text-text-muted">
					The app may use third-party services for purposes such as map display
					(e.g. map tiles). These services may receive non-personal data such
					as general location or device type as required for the feature to
					work. We do not sell your data or use third-party advertising
					networks that track you across apps. We do not use analytics or
					tracking that identifies you personally.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Children’s Privacy
				</h2>
				<p className="mt-2 text-text-muted">
					Our app is not directed at children under 13 (or the applicable age in
					your jurisdiction). We do not knowingly collect personal information
					from children. If you believe a child has provided us with personal
					information, please contact us at {CONTACT_EMAIL} and we will take
					steps to delete it.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Changes to This Policy
				</h2>
				<p className="mt-2 text-text-muted">
					We may update this privacy policy from time to time. We will post the
					updated policy on this page and update the “Last updated” date.
					Continued use of the app after changes constitutes acceptance of the
					updated policy. We encourage you to review this page periodically.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Contact Information
				</h2>
				<p className="mt-2 text-text-muted">
					For privacy-related questions or requests, contact us at{" "}
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						className="font-medium text-brand underline underline-offset-4 hover:opacity-90"
					>
						{CONTACT_EMAIL}
					</a>
					.
				</p>
			</section>

			<div className="mt-12 flex flex-wrap gap-4">
				<Link
					href={ROUTES.HOME}
					className="rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
				>
					Back to home
				</Link>
				<Link
					href={ROUTES.SUPPORT}
					className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-text-primary transition hover:bg-border"
				>
					Support
				</Link>
			</div>

			<Footer />
		</article>
	);
}
