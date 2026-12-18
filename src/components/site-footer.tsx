import { ExternalArrow } from "@/components/external-arrow";
import { LadderStep } from "@/components/ladder-step";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, MATTSTEELE_URL } from "@/lib/site";
import { VERSION } from "@/lib/version";

const STEPS = [
	{ href: MATTSTEELE_URL, label: "mattsteele.dev" },
	{ href: GITHUB_URL, label: "GitHub" },
	{ href: LINKEDIN_URL, label: "LinkedIn" },
	{ href: `mailto:${EMAIL}`, label: "Email" },
];

// Whole class names, so Tailwind can find them. Steel into navy.
const STEP_COLORS = [
	"bg-ladder-1",
	"bg-ladder-2",
	"bg-ladder-3",
	"bg-ladder-4",
];

/** The ladder, as on mattsteele.dev, in Western Code's colors. */
export function SiteFooter() {
	return (
		<footer className="font-mono">
			<nav aria-label="Footer">
				<ul>
					{STEPS.map(({ href, label }, index) => (
						<li key={href}>
							<LadderStep href={href} color={STEP_COLORS[index]!}>
								{label}
								{href.startsWith("https:") && <ExternalArrow />}
							</LadderStep>
						</li>
					))}
				</ul>
			</nav>
			<p className="p-5 text-center text-caption text-text-muted">
				{VERSION} · Built with Next.js + Tailwind · hosted on Cloudflare
			</p>
		</footer>
	);
}
