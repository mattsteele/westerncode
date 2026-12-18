// Makes src/assets/share.png, the picture shown when a page is shared. It uses
// the built site's fonts and tokens. Run `npm run build` first.
import { mkdirSync, statSync } from "node:fs";
import { chromium } from "@playwright/test";
import { openBuiltPage } from "./lib/open-built-page.mjs";

const IMAGE = "src/assets/share.png";

// The mark from src/components/logo.tsx.
const mark = `
	<svg viewBox="0 0 48 40" style="height: 120px">
		<g style="fill: var(--color-accent-logo)">
			<path d="M2 9h8l9 27h-8z" />
			<path d="M20 9h8l9 27h-8z" />
			<path d="M38 9h8l-9 27h-8z" />
		</g>
		<path style="fill: var(--color-accent-logo-ink)" d="M22 3h8L19 36h-8z" />
	</svg>`;

const html = `
	<div style="display: flex; flex-direction: column; height: 630px; background: var(--color-bg)">
		<div style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 28px; padding: 0 80px">
			<p style="font: 400 28px var(--font-mono); color: var(--color-accent-text)">westerncode.com</p>
			<div style="display: flex; align-items: center; gap: 36px">
				${mark}
				<p style="font: 400 112px/1 var(--font-mono); letter-spacing: -0.04em; color: var(--color-text-strong)">westerncode</p>
			</div>
			<p style="font: 400 40px var(--font-sans); color: var(--color-text-secondary)">Custom applications, built with modern technology.</p>
		</div>
		${[1, 2, 3, 4].map((step) => `<div style="height: 42px; background: var(--color-ladder-${step})"></div>`).join("")}
	</div>`;

mkdirSync("src/assets", { recursive: true });
const browser = await chromium.launch();

try {
	const page = await browser.newPage({
		viewport: { width: 1200, height: 630 },
		colorScheme: "dark",
	});
	await openBuiltPage(page, "/");
	await page.evaluate((content) => {
		document.body.innerHTML = content;
	}, html);
	await page.screenshot({ path: IMAGE });
	console.log(`${IMAGE}: ${Math.round(statSync(IMAGE).size / 1024)} KB`);
} finally {
	await browser.close();
}
