# Release

## A change is done when

- It works and looks right in both themes, at desktop width and at 390 px. Check with screenshots.
- `npm run check` passes, then `npm test` passes in Chromium, Firefox and WebKit. New pages are listed in `tests/pages.spec.ts`, and new behavior has its own test.
- Lighthouse has been run on every page that changed, on mobile and desktop, against the built site. The target is 100 in every category; explain anything lower.
- Anything interactive has been tested by keyboard and for its screen reader name and role, with reduced motion on and off.
- Its docs are updated: `.steering/` or `AGENTS.md`.
- The commit message follows the format in `AGENTS.md`.

Report what was checked and what wasn't. Never call something done that wasn't tested.

## Placeholders

- Unknown copy is written in brackets, such as `[STUDIO INTRO]`. The live build fails while any are left. Previews still show them.

## Versions

- The version lives in `package.json`. Version 2 starts at `2.0.0-alpha.1`. Semantic versioning: minor for new features or sections, patch for fixes, major for a redesign.
- Every release that changes the site bumps the version in its own commit, before the push: patch for fixes, minor for features. Package updates from the update workflow don't.
- Matt reviews in both themes and approves each release by asking for the push. The agent then tags it (see `AGENTS.md`). Version 2 launched from `v2` on 2026-12-17; since then every change is committed to `main`, and a push to `main` is a release.

## Hosting

- `.nvmrc` pins the Node version for local work, GitHub Actions and Cloudflare.
- Cloudflare Pages runs `npm run build` and serves `dist/`. Agents never change Cloudflare settings.
- `public/_redirects` takes paths on this site only. www to the apex and HTTP to HTTPS are redirect rules in the Cloudflare dashboard, which only Matt changes.
- `public/_headers`: keep X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, HSTS with preload and `frame-ancestors 'none'`. HTML is `max-age=0, must-revalidate`; hashed assets are `max-age=31536000, immutable`.

## Package updates

- `.github/workflows/update.yml` runs every Monday, or by hand from the Actions tab. It runs `scripts/update-packages.mjs`, then `npm run check` and `npm test` in every browser, and pushes `chore(deps): Update packages` to `main` only if all of them pass. That push deploys like any other (North Star rule 8 allows it).
- The script keeps the holds by itself: TypeScript stays within the range `typescript-eslint` supports, and `@types/node` stays on the Node major version in `.nvmrc`. Each hold lifts by itself once the newer version is supported.
- If a run fails, nothing is pushed and GitHub emails Matt. Fix the cause in its own commit; the next run picks up the updates.
- The script also moves `.nvmrc` to the newest Node release of the same major version. A new major (the next LTS) is a manual change to `.nvmrc`; then `@types/node` follows by itself.
- Scheduled workflows only run from `main`.

## Analytics

- Google Analytics 4 and Cloudflare Web Analytics, the same as mattsteele.dev (Matt, 2026-12-22). The GA4 ID comes from `NEXT_PUBLIC_GA_ID`, never hard-coded, and stays out of inline script text.
- Google Analytics (`src/components/google-analytics.tsx`, copied from mattsteele.dev) loads last, and only when Cloudflare builds `main`. Local builds never load it. It adds about 180 KB per first visit, and Cloudflare's script about 11 KB (measured live, 2026-12-22).
- Moves between pages are counted by GA4's "Page changes based on browser history events" setting, which is on by default. Keep it on.
- The security policy allows both services. Keep it that way.

## Content Security Policy

- `npm run build` ends with `scripts/add-csp.mjs`, which adds a `script-src` policy to every page: our own files, the two analytics hosts and that page's inline scripts by hash. Never add `'unsafe-inline'` to `script-src`.
- Every other directive is in `public/_headers`.
