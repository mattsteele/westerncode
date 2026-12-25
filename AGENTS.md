# AGENTS.md: westerncode.com

Western Code is Matt Steele's small web studio. Version 2 rebuilds it as a one-page studio site on the same stack and design system as mattsteele.dev: Next.js and Tailwind CSS, exported as static files, hosted on Cloudflare Pages.

## The sibling

- mattsteele.dev (`../mattsteele`) is the source of truth for the shared design system: type, spacing, radius, motion, the slate ramp, focus rules, components and the North Star.
- Western Code mirrors that system and never changes it here first. Change it in mattsteele.dev, then mirror it here in the same session.
- `npm run check:sibling` fails here when a mirrored part differs. mattsteele.dev runs this same check from its side and only warns, since its change comes first.
- Cousins, not twins: Western Code has its own accent (steel blue and navy, from the logo) and its own content. It is also where new ideas are tried first (North Star rule 5).

## Before you change anything

- Read `.steering/north-star.md`. It wins every tie.
- Read the steering file for the work at hand:
  - `.steering/tokens.md`: color, type, spacing, motion
  - `.steering/components.md`: building blocks and accessibility
  - `.steering/content.md`: voice and claims
  - `.steering/release.md`: definition of done, hosting, shipping
- For anything bigger than a small fix, show Matt a plan and get an OK before writing code.

## Stack

- Next.js 16 (App Router), React, TypeScript (strict), Tailwind CSS v4. The same versions as mattsteele.dev: update both together.
- Static export to `dist/` with trailing slashes. Nothing runs on a server.
- Fonts: Geist and Geist Mono from the `geist` package, self-hosted. Nothing else.
- npm, with `package-lock.json` committed. Keep dependencies few.

## Commands

```sh
npm run dev             # local dev server (localhost:3000)
npm run check           # everything below, in order; must pass before a commit
npm run lint            # ESLint
npm run check:tokens    # no raw colors or sizes outside the token file
npm run check:contrast  # WCAG AA contrast for every color pair, both themes
npm run check:sibling   # the mirrored parts still match mattsteele.dev
npm run format:check    # Prettier, check only (npm run format writes changes)
npm run build           # static export to dist/, then the script hashes and a placeholder check
npm test                # browser tests against the last build
```

GitHub Actions runs `npm run check` and `npm test` on every push. The test jobs install the browsers that match `@playwright/test`, so the two never drift.

## Git

- Commit directly to `main`. No other branches, task branches or pull requests (Matt, 2026-12-17).
- `main` is the live site: every push to it goes live. Run `npm run check` and `npm test` before asking Matt to push.
- One change per commit, in Conventional Commits style: `type(scope): Short, terse message`.
  - Type is usually `feat`, `fix` or `chore`. Other conventional types (`docs`, `refactor`, `style`, `test`, `perf`, `build`, `ci`, `revert`) are fine when they fit better.
  - The scope is required. The message starts with a capital letter, has no period, and the whole line is 72 characters at most.
  - Keep the message short and terse: a few words that name the change, never why or how.
  - Subject line only. Never a commit body, and no trailers such as `Co-Authored-By`.
- Agents commit, and push `main` only when Matt asks for that push, because that push is the release. Never create or push another branch, and never force-push.
- After a push Matt asked for, and once GitHub Actions passes, the agent tags that commit `v` plus the version in `package.json` (such as `v10.0.1`) and pushes the tag. Never move or delete a tag.
- The update workflow is the one exception: it pushes package updates to `main` by itself once every check and test passes (see `.steering/release.md`).
- After a push, check that GitHub Actions passed and westerncode.com works.
- Never touch `archive/*` branches.
