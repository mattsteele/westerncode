import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { Slashes } from "@/components/home/slashes";
import { EMAIL } from "@/lib/site";

export function Hero() {
	return (
		<section>
			<Container className="grid animate-fade-up items-center gap-10 pt-12 pb-14 md:grid-cols-3 md:gap-16 md:pt-28 md:pb-16 lg:grid-cols-4">
				<div className="flex flex-col gap-5 md:col-span-2 md:gap-8 lg:col-span-3">
					<p className="font-mono text-caption text-accent-text md:text-label">
						~/westerncode
					</p>
					<h1 className="text-display text-text-strong">
						Custom applications, built with modern technology.
					</h1>
					<p className="max-w-lead text-intro">For agencies and enterprise.</p>
					<div className="flex flex-col gap-3 pt-1 sm:flex-row md:pt-2">
						<ButtonLink variant="primary" href={`mailto:${EMAIL}`}>
							Get in touch
						</ButtonLink>
						<ButtonLink variant="secondary" href="#how">
							How it&apos;s built
						</ButtonLink>
					</div>
				</div>
				<Slashes />
			</Container>
		</section>
	);
}
