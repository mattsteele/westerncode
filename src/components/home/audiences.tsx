import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";

const AUDIENCES = [
	{
		title: "Agencies",
		text: "Your designs, built to match: accessible, fast and easy to hand off.",
	},
	{
		title: "Enterprise",
		text: "Design system sites, internal tools and the AI rules that keep them consistent.",
	},
];

export function Audiences() {
	return (
		<section className="border-t border-border md:border-t-0">
			<Container className="flex flex-col gap-content pt-14 md:pt-16">
				<SectionHeading label="audience" title="Who Western Code helps" />
				<ul className="grid gap-grid md:grid-cols-2">
					{AUDIENCES.map(({ title, text }) => (
						<li
							key={title}
							className="flex flex-col gap-card-gap rounded-lg border border-border bg-surface p-card"
						>
							<h3 className="text-h3 text-text-strong">{title}</h3>
							<p className="text-ui text-text-secondary">{text}</p>
						</li>
					))}
				</ul>
			</Container>
		</section>
	);
}
