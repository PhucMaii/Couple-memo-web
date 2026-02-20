import Image from "next/image";
import Link from "next/link";
import { LOGO_PATH, ROUTES } from "@/lib/constants";

const APP_NAME = "Couple Memo";

interface LogoProps {
	/** Size of the logo image in pixels */
	size?: 24 | 32 | 40 | 48;
	/** Show "Couple Memo" text next to the logo */
	showText?: boolean;
	/** Wrap in a link to home (use false for footer branding) */
	linkToHome?: boolean;
	/** Optional custom class for the wrapper */
	className?: string;
}

export function Logo({
	size = 32,
	showText = true,
	linkToHome = true,
	className = "",
}: LogoProps) {
	const content = (
		<>
			<Image
				src={LOGO_PATH}
				alt=""
				width={size}
				height={size}
				className="rounded-lg"
				priority
			/>
			{showText && (
				<span className="font-bold text-text-primary">{APP_NAME}</span>
			)}
		</>
	);

	const wrapperClass =
		"inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background rounded-md " +
		className;

	if (linkToHome) {
		return (
			<Link href={ROUTES.HOME} className={wrapperClass} aria-label={`${APP_NAME} – Home`}>
				{content}
			</Link>
		);
	}

	return <span className={wrapperClass}>{content}</span>;
}
