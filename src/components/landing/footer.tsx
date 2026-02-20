import Link from "next/link";
import { Logo } from "@/components/logo";
import { CONTACT_EMAIL, ROUTES } from "@/lib/constants";

export function Footer() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="border-t border-border bg-card/50 px-6 py-12 sm:px-10">
			<div className="mx-auto max-w-4xl">
				<div className="flex justify-center">
					<Logo size={40} showText linkToHome className="text-lg" />
				</div>
				<nav
					aria-label="Footer navigation"
					className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm"
				>
					<Link
						href={ROUTES.SUPPORT}
						className="font-medium text-text-muted transition hover:text-text-primary"
					>
						Support
					</Link>
					<Link
						href={ROUTES.PRIVACY}
						className="font-medium text-text-muted transition hover:text-text-primary"
					>
						Privacy Policy
					</Link>
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						className="font-medium text-text-muted transition hover:text-text-primary"
					>
						Contact
					</a>
				</nav>
				<p className="mt-6 text-center text-sm text-text-muted">
					&copy; {currentYear} Couple Memo. All rights reserved.
				</p>
			</div>
		</footer>
	);
}
