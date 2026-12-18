import { expect, test } from "@playwright/test";

test("the studio page has its sections in order", async ({ page }) => {
	await page.goto("/");
	const headings = await page
		.locator("main h1, main h2, main h3, section[aria-label='Contact'] h2")
		.evaluateAll((els) => els.map((el) => el.tagName).join(" "));
	expect(headings).toBe("H1 H2 H3 H3 H2 H3 H3 H3 H3 H2");
});

test("the hero slashes are decoration only", async ({ page }) => {
	await page.goto("/");
	await expect(
		page.locator("main section").first().locator("svg"),
	).toHaveAttribute("aria-hidden", "true");
});

test("every email link goes to the studio address", async ({ page }) => {
	await page.goto("/");
	for (const name of ["Get in touch", "Email"]) {
		await expect(
			page.getByRole("link", { name, exact: true }).first(),
		).toHaveAttribute("href", "mailto:mattsteele@outlook.com");
	}
});

test("How it's built jumps to its section", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("link", { name: "How it's built" }).click();
	await expect(page).toHaveURL(/#how$/);
	await expect(
		page.getByRole("heading", { name: "AI speed, human standards" }),
	).toBeInViewport();
});
