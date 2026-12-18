# Western Code

My [studio site](https://westerncode.com/), built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/). Exported as static files and hosted on [Cloudflare Pages](https://pages.cloudflare.com/).

Its sibling is [mattsteele.dev](https://github.com/mattsteele/mattsteele), the source of truth for the shared stack, tokens and rules. The two are cousins, not twins: Western Code has its own accent and copy, and is where new ideas are tried first.

## Commands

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

## How it's built

The rules for this project live in [`AGENTS.md`](AGENTS.md) and [`.steering/`](.steering/): accessibility, both themes, tokens, speed, content and release.
