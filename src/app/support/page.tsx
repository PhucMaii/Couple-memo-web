import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/landing/footer";
import { CONTACT_EMAIL, ROUTES } from "@/lib/constants";

export const metadata: Metadata = {
	title: "Support",
	description:
		"Couple Memo support: how the app works, troubleshooting, and contact information.",
};

export default function SupportPage() {
	return (
		<article className="prose prose-slate dark:prose-invert mx-auto max-w-3xl">
			<h1 className="text-3xl font-bold text-text-primary sm:text-4xl">
				Couple Memo Support
			</h1>
			<p className="mt-2 text-lg text-text-muted">
				We’re here to help. Below you’ll find answers to common questions and how
				to get in touch.
			</p>

			<section className="mt-10">
				<h2 className="text-xl font-semibold text-text-primary">
					How the app works
				</h2>
				<p className="mt-2 text-text-muted">
					Couple Memo uses the date and location stored in your photo metadata
					(EXIF) to build a map of places you’ve been together. It does not
					upload or store your photos. All processing happens on your device.
					You can use the map to relive memories and get personalized date ideas
					based on your favorite spots.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Troubleshooting photo access
				</h2>
				<p className="mt-2 text-text-muted">
					If the app can’t see your photos, make sure you’ve granted full photo
					library access in your device Settings → Couple Memo → Photos. The app
					needs permission to read photo metadata (date and location). It does
					not upload or share your images.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Limited photo access (iOS)
				</h2>
				<p className="mt-2 text-text-muted">
					If you chose “Select Photos” or “Limited Access,” only those selected
					photos will be used. To include your full library, go to Settings →
					Privacy & Security → Photos → Couple Memo and select “All Photos.”
					You can change this at any time.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Map not showing places
				</h2>
				<p className="mt-2 text-text-muted">
					Places appear only when your photos have location data (e.g. taken with
					location services enabled). If you don’t see any pins, check that your
					photos include location in their metadata. Photos imported from some
					sources or edited by certain apps may have location removed. Try
					re-scanning after granting full photo access.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Contact support
				</h2>
				<p className="mt-2 text-text-muted">
					For questions or issues, email us at{" "}
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						className="font-medium text-brand underline underline-offset-4 hover:opacity-90"
					>
						{CONTACT_EMAIL}
					</a>
					. We aim to respond within 48 hours on business days. Please include
					your device type and a short description of the issue so we can help
					faster.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Response time
				</h2>
				<p className="mt-2 text-text-muted">
					We typically reply within 48 hours (Monday–Friday). If you don’t hear
					back, check your spam folder or try sending again.
				</p>
			</section>

			<section className="mt-8">
				<h2 className="text-xl font-semibold text-text-primary">
					Data deletion
				</h2>
				<p className="mt-2 text-text-muted">
					All processing is done on your device. We don’t store your photos or
					personal data on our servers. To stop using the app, delete it from
					your device; no further action is needed. If you have concerns about
					data, contact us at {CONTACT_EMAIL}.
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
					href={ROUTES.PRIVACY}
					className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-text-primary transition hover:bg-border"
				>
					Privacy Policy
				</Link>
			</div>

			<Footer />
		</article>
	);
}
