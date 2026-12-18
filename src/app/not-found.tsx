import type { Metadata } from "next";
import { Container } from "@/components/container";
import { TextLink } from "@/components/text-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
	return (
		<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-section md:gap-6 md:pt-28">
			<p className="font-mono text-caption text-accent-text md:text-label">
				~/404
			</p>
			<h1 className="text-h1 text-text-strong">Page not found</h1>
			<p>
				<TextLink href="/" arrow>
					Back to Western Code
				</TextLink>
			</p>
		</Container>
	);
}
