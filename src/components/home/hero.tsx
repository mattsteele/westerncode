import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { EMAIL } from "@/lib/site";

export function Hero() {
	return (
		<section>
			<Container className="flex animate-fade-up flex-col gap-5 pt-12 pb-14 md:gap-8 md:pt-28 md:pb-16">
				<p className="font-mono text-caption text-accent-text md:text-label">
					~/westerncode
				</p>
				<h1 className="text-display text-text-strong">
					Custom applications, built with AI from the start.
				</h1>
				<p className="max-w-lead text-intro">
					For enterprise companies and agencies.
				</p>
				<div className="flex flex-col gap-3 pt-1 sm:flex-row md:pt-2">
					<ButtonLink variant="primary" href={`mailto:${EMAIL}`}>
						Get in touch
					</ButtonLink>
					<ButtonLink variant="secondary" href="#how">
						How it&apos;s built
					</ButtonLink>
				</div>
			</Container>
		</section>
	);
}
