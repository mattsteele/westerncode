// Fails if the parts mirrored from mattsteele.dev, the source of truth, have
// drifted. Runs where both repositories sit side by side; elsewhere, such as
// GitHub Actions, it skips. See AGENTS.md, "The sibling".
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SIBLING = process.env.SIBLING_DIR ?? "../mattsteele";

/** Files copied as they are. */
const SAME_FILES = [
	".claude/hooks/check-before-commit.mjs",
	".github/workflows/update.yml",
	".nvmrc",
	"eslint.config.mjs",
	"next.config.ts",
	"playwright.config.ts",
	"prettier.config.mjs",
	"tsconfig.json",
	"scripts/add-csp.mjs",
	"scripts/check-placeholders.mjs",
	"scripts/check-tokens.mjs",
	"scripts/lib/open-built-page.mjs",
	"scripts/update-packages.mjs",
	"src/components/button-link.tsx",
	"src/components/container.tsx",
	"src/components/external-arrow.tsx",
	"src/components/google-analytics.tsx",
	"src/components/icon-button.tsx",
	"src/components/icon.tsx",
	"src/components/ladder-step.tsx",
	"src/components/section-heading.tsx",
	"src/components/skip-link.tsx",
	"src/components/text-link.tsx",
	"src/components/theme-toggle.tsx",
	"src/lib/live.ts",
	"src/lib/theme.ts",
	"src/lib/version.ts",
];

/** Western Code's own tokens: its accent, focus ring and ladder. */
const OWN_TOKEN =
	/^\s*--(?:(?:rose|steel|navy)-\d+|color-accent-[\w-]+|color-focus-ring|color-ladder-[\w-]+|color-on-ladder):/;

/** North Star rule 5 is Western Code's own. */
const SHARED_RULE = /^(?![5]\.)\d+\. .+$/gm;

if (!existsSync(join(SIBLING, "package.json"))) {
	console.log(`Sibling check skipped: ${SIBLING} not found.`);
	process.exit(0);
}

const read = (root, file) => readFileSync(join(root, file), "utf8");
const problems = [];

for (const file of SAME_FILES) {
	if (read(".", file) !== read(SIBLING, file)) problems.push(file);
}

// Everything in the token file but Western Code's own tokens and blocks.
const OWN_BLOCK =
	/[ \t]*\/\* Western Code only \*\/[\s\S]*?\/\* End Western Code only \*\/\n?/g;
const shared = (css) =>
	css
		.replace(OWN_BLOCK, "")
		.split("\n")
		.filter((line) => line.trim() && !OWN_TOKEN.test(line))
		.join("\n");
const tokens = "src/app/globals.css";
if (shared(read(".", tokens)) !== shared(read(SIBLING, tokens))) {
	problems.push(`${tokens} (shared tokens)`);
}

const rules = (file) => file.match(SHARED_RULE)?.join("\n");
const northStar = ".steering/north-star.md";
if (rules(read(".", northStar)) !== rules(read(SIBLING, northStar))) {
	problems.push(`${northStar} (rules 1–4 and 6–8)`);
}

const versions = (file) => {
	const { dependencies, devDependencies } = JSON.parse(file);
	return JSON.stringify({ dependencies, devDependencies });
};
if (
	versions(read(".", "package.json")) !==
	versions(read(SIBLING, "package.json"))
) {
	problems.push("package.json (versions)");
}

if (problems.length > 0) {
	console.error(
		problems.map((file) => `Differs from mattsteele.dev: ${file}`).join("\n"),
	);
	console.error("\nChange it in mattsteele.dev first, then copy it here.");
	process.exit(1);
}

console.log(
	`Sibling OK: ${SAME_FILES.length + 3} part(s) match mattsteele.dev.`,
);
