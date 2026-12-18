import { Container } from "@/components/container";
import { ExternalArrow } from "@/components/external-arrow";
import { SectionHeading } from "@/components/section-heading";
import { TextLink } from "@/components/text-link";
import { MATTSTEELE_URL } from "@/lib/site";

/** Taken from the North Star rules both sites share. */
const RULES = [
	{
		title: "Accessibility first",
		text: "Works by keyboard and screen reader, and meets WCAG 2.2 AA.",
	},
	{
		title: "Both themes, every time",
		text: "Every page works in light and dark.",
	},
	{
		title: "Fast by default",
		text: "Every page aims for 100 in Lighthouse, on phones and desktop.",
	},
	{
		title: "A person approves the release",
		text: "AI drafts and checks. A person reviews and releases.",
	},
];

export function Standard() {
	return (
		<section id="how" className="scroll-mt-section">
			<Container className="flex flex-col gap-content py-section">
				<SectionHeading
					label="how it's built"
					title="AI speed, human standards"
				>
					AI agents do much of the building, inside written rules that every
					change has to pass.
				</SectionHeading>
				<ol className="grid gap-grid md:grid-cols-2 lg:grid-cols-4">
					{RULES.map(({ title, text }, index) => (
						<li
							key={title}
							className="flex flex-col gap-card-gap rounded-lg border border-border bg-surface p-card"
						>
							<p className="font-mono text-caption text-text-muted">
								{String(index + 1).padStart(2, "0")}
							</p>
							<h3 className="text-h3 text-text-strong">{title}</h3>
							<p className="text-ui text-text-secondary">{text}</p>
						</li>
					))}
				</ol>
				<p>
					<TextLink href={`${MATTSTEELE_URL}/system/agents/`}>
						Read the rules on mattsteele.dev
						<ExternalArrow />
					</TextLink>
				</p>
			</Container>
		</section>
	);
}
