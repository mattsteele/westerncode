import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Add every new page here.
const PAGES = [
	{ name: "home", path: "/", status: 200 },
	{ name: "404", path: "/no-such-page/", status: 404 },
];
const THEMES = ["light", "dark"] as const;

for (const { name, path, status } of PAGES) {
	test(`${name}: loads without console errors`, async ({ page }) => {
		const errors: string[] = [];
		page.on("pageerror", (error) => errors.push(error.message));
		page.on("console", (message) => {
			// Browsers log the 404 page's own status as an error.
			const isStatus = message.text().startsWith("Failed to load resource");
			if (message.type() === "error" && !isStatus) errors.push(message.text());
		});

		const response = await page.goto(path, { waitUntil: "networkidle" });

		expect(response?.status()).toBe(status);
		expect(errors).toEqual([]);
	});

	test(`${name}: has one h1 and a skip link to main`, async ({
		page,
		browserName,
	}) => {
		await page.goto(path);

		await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
		await expect(page.locator("main#main")).toHaveCount(1);

		// Safari on a Mac only tabs to links with Option held.
		const isSafari = browserName === "webkit" && process.platform === "darwin";
		await page.keyboard.press(isSafari ? "Alt+Tab" : "Tab");
		await expect(
			page.getByRole("link", { name: "Skip to content" }),
		).toBeFocused();
	});

	test(`${name}: fits a 320 px screen`, async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 640 });
		await page.goto(path);

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - window.innerWidth,
		);

		expect(overflow).toBeLessThanOrEqual(0);
	});

	for (const colorScheme of THEMES) {
		test(`${name}: has no axe issues in ${colorScheme}`, async ({ page }) => {
			await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
			await page.goto(path);

			const { violations } = await new AxeBuilder({ page }).analyze();

			expect(violations).toEqual([]);
		});
	}
}

test("the favicon is the tile", async ({ page, request }) => {
	await page.goto("/");
	const href = await page
		.locator('link[rel="icon"][type="image/svg+xml"]')
		.getAttribute("href");
	expect(href).toBe("/favicon/icon.svg");
	expect((await request.get("/favicon/icon.svg")).ok()).toBe(true);
});

test("pages have a share image", async ({ page, request }) => {
	await page.goto("/");
	const image = page.locator('meta[property="og:image"]');
	const url = new URL((await image.getAttribute("content"))!);
	expect((await request.get(url.pathname)).ok()).toBe(true);
	await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
		"content",
		"1200",
	);
	await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
		"content",
		"summary_large_image",
	);
});

test("the logo link names the site in both themes", async ({ page }) => {
	for (const colorScheme of THEMES) {
		await page.emulateMedia({ colorScheme });
		await page.goto("/");
		await expect(
			page.getByRole("link", { name: "westerncode home" }),
		).toBeVisible();
	}
});
