# AGENTS.md: westerncode.com

Western Code is Matt Steele's small web studio. Version 2 rebuilds it as a one-page studio site on the same stack and design system as mattsteele.dev: Next.js and Tailwind CSS, exported as static files, hosted on Cloudflare Pages.

## The sibling

- mattsteele.dev (`../mattsteele`) is the source of truth for the shared design system: type, spacing, radius, motion, the slate ramp, focus rules, components and the North Star.
- Western Code mirrors that system and never changes it here first. Change it in mattsteele.dev, then mirror it here in the same session.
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

GitHub Actions runs `npm run check` and `npm test` on every push. When you update `@playwright/test`, change the image version in `.github/workflows/check.yml` to match.

## Git

- Until launch, commit directly to `v2`. No task branches or pull requests.
- Never commit to `main`: it serves the live site until launch.
- One change per commit, in Conventional Commits style: `type(scope): Short, terse message`.
  - Type is usually `feat`, `fix` or `chore`. Other conventional types (`docs`, `refactor`, `style`, `test`, `perf`, `build`, `ci`, `revert`) are fine when they fit better.
  - The scope is required. The message starts with a capital letter, has no period, and the whole line is 72 characters at most.
  - Keep the message short and terse: a few words that name the change, never why or how.
  - Subject line only. Never a commit body, and no trailers such as `Co-Authored-By`.
- Agents commit, and push `v2` only when Matt asks for that push. Never push another branch, and never force-push. Matt merges, tags and releases.
- After a push, check that GitHub Actions passed and the preview works.
- Never touch `archive/*` branches.
