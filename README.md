# Western Code

Custom applications, built with modern technology, for agencies and enterprise.

The source of [westerncode.com](https://westerncode.com/): [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/), exported as static files and hosted on [Cloudflare Pages](https://pages.cloudflare.com/).

[![Check status](https://github.com/mattsteele/westerncode/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/mattsteele/westerncode/actions/workflows/check.yml) [![Built with Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/) [![Styled with Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/) [![Hosted on Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://pages.cloudflare.com/)

Its sibling is [mattsteele.dev](https://mattsteele.dev), the source of truth for the shared stack, tokens and rules. The two are cousins, not twins: Western Code has its own accent and copy, and is where new ideas are tried first.

<details>
<summary>Commands</summary>

Run from the root of the project:

| Command                  | Action                                                  |
| :----------------------- | :------------------------------------------------------ |
| `npm install`            | Install dependencies                                    |
| `npm run dev`            | Start the dev server at `localhost:3000`                |
| `npm run build`          | Build the static site to `./dist/`                      |
| `npx serve dist`         | Preview the build locally                               |
| `npm run check`          | Run every check and the build; must pass before commits |
| `npm test`               | Run the browser tests on the last build                 |
| `npm run lint`           | Check the code with ESLint                              |
| `npm run check:tokens`   | Check for raw colors and sizes outside the token file   |
| `npm run check:contrast` | Check WCAG AA contrast for every color pair             |
| `npm run check:sibling`  | Check the shared files still match mattsteele.dev       |
| `npm run format`         | Format files with Prettier                              |
| `npm run format:check`   | Check formatting without changing files                 |

The first time, run `npx playwright install` to download the test browsers. `npm run check:sibling` needs the mattsteele repository next to this one, and skips when it isn't there.

</details>

## How it's built

The rules for this project live in [`AGENTS.md`](AGENTS.md) and [`.steering/`](.steering/): accessibility, both themes, tokens, speed, content and release.
