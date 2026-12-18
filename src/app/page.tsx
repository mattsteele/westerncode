import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	description: "[DESCRIPTION: the studio page, 50 to 160 characters]",
	path: "/",
});

/** A placeholder until the studio page is designed (v2, step 4). */
export default function HomePage() {
	return (
		<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-section md:gap-6 md:pt-28">
			<p className="font-mono text-caption text-accent-text md:text-label">
				~/westerncode
			</p>
			<h1 className="text-h1 text-text-strong">Western Code</h1>
			<p className="max-w-lead text-intro">[STUDIO INTRO]</p>
		</Container>
	);
}
