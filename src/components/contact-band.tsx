import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { EMAIL } from "@/lib/site";

export function ContactBand() {
	return (
		<section
			aria-label="Contact"
			className="border-t border-border bg-surface print:hidden"
		>
			<Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
				<div className="flex flex-col gap-3">
					<h2 className="text-h2-compact text-text-strong">Get in touch</h2>
					<p className="text-text-secondary">
						Email is the best way to reach Western Code.
					</p>
				</div>
				<div className="flex flex-wrap gap-3 md:shrink-0">
					<ButtonLink variant="primary" href={`mailto:${EMAIL}`}>
						Email
					</ButtonLink>
				</div>
			</Container>
		</section>
	);
}
