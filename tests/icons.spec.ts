import { expect, test } from "@playwright/test";
import { ICONS } from "../src/lib/icons";

// The same rules as mattsteele.dev (tests/icons.spec.ts there): one path on a
// 24 px grid, points on whole or half pixels, 2 px of padding.
test("every icon follows the construction rules", async ({ page }) => {
	for (const [name, path] of Object.entries(ICONS)) {
		const offGrid = (path.match(/\d+\.?\d*|\.\d+/g) ?? []).filter(
			(value) => !Number.isInteger(Number(value) * 2),
		);
		expect(offGrid, `${name}: points between half pixels`).toEqual([]);

		await page.setContent(`<svg viewBox="0 0 24 24"><path d="${path}"/></svg>`);
		const edges = await page.locator("path").evaluate((element) => {
			const { x, y, width, height } = (element as SVGPathElement).getBBox();
			return [x, y, x + width, y + height];
		});
		const halfStroke = 0.75;
		const [left, top, right, bottom] = edges as [
			number,
			number,
			number,
			number,
		];
		const inside =
			Math.min(left, top) - halfStroke >= 2 &&
			Math.max(right, bottom) + halfStroke <= 22;
		expect(inside, `${name}: inside the live area (${edges})`).toBe(true);
	}
});
