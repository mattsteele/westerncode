import { expect, test } from "@playwright/test";
import packageJson from "../package.json" with { type: "json" };

const STEPS = [
	["mattsteele.dev", "https://mattsteele.dev"],
	["GitHub", "https://github.com/mattsteele"],
	["LinkedIn", "https://www.linkedin.com/in/mattsteeledev"],
	["Email", "mailto:mattsteele@outlook.com"],
] as const;

test("the ladder has its steps in order", async ({ page }) => {
	await page.goto("/");
	const ladder = page.getByRole("navigation", { name: "Footer" });

	await expect(ladder.getByRole("link")).toHaveCount(STEPS.length);
	for (const [index, [name, href]] of STEPS.entries()) {
		const step = ladder.getByRole("link").nth(index);
		await expect(step).toHaveAccessibleName(name);
		await expect(step).toHaveAttribute("href", href);
	}
});

test("a focused step has a white ring inside it", async ({ page }) => {
	await page.goto("/");
	const steps = page
		.getByRole("navigation", { name: "Footer" })
		.getByRole("link");

	for (const step of await steps.all()) {
		await step.press("Shift");
		await expect(step).toHaveCSS("outline-style", "solid");
		await expect(step).toHaveCSS("outline-color", "rgb(255, 255, 255)");
		await expect(step).toHaveCSS("outline-offset", "-8px");
	}
});

test("the colophon shows the version", async ({ page }) => {
	await page.goto("/");

	await expect(page.getByRole("contentinfo")).toContainText(
		`v${packageJson.version} · Built with Next.js + Tailwind · hosted on Cloudflare`,
	);
});
