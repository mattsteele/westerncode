# Components

Shared components are mirrored from mattsteele.dev (`src/components/`). Change them there first, then copy them here. A component only Western Code needs lives here alone.

## Every page has

- A skip link to `#main`, and one `<main id="main">`. The root layout adds both, so pages never do.
- One `h1`, with headings in order.
- The header with the logo and the theme toggle.

## Every component

- Uses the right HTML element first. ARIA only fills what HTML can't do.
- Works by keyboard alone, with a visible 2 px focus ring at a 2 px offset.
- Has an accessible name. Icon-only controls are real buttons with a label.
- Works in both themes, at desktop width and at 390 px.
- Stays a server component unless it needs the browser.

## Theme

- Colors switch by themselves, because each token holds both values. Use the `dark:` variant only when something other than a color changes, such as an icon.
- The visitor's choice is a `light` or `dark` class on `<html>`, stored in `localStorage` under `theme`. Without a choice, or without JavaScript, the system setting decides. The code is in `src/lib/theme.ts`.
- The toggle is 44 px, and its name says what it will do: "Switch to dark theme".

## Contact band

- `ButtonLink` and `TextLink` use Next.js `Link` only for other pages on the site. Same-page (`#section`), email, outside and download links are plain `<a>`, so `#section` scrolls on every click.
- The root layout adds the contact band (`src/components/contact-band.tsx`) after `<main>`. Western Code's own: one email button, and no line about availability.

## Home page

- Its sections are in `src/components/home/`, and `page.tsx` lists them in order: hero, who Western Code helps, how it's built.
- The hero's slashes (`slashes.tsx`) repeat the logo's strokes, stepping up in the ladder colors. They are decoration, hidden from screen readers and from phones. Where the browser supports scroll-driven animation they drift apart as the hero scrolls away; with reduced motion they stay still.
- "How it's built" has four cards, Accessible, Fast, Documented and Reviewed, from North Star rules 1, 4, 7 and 8 that both sites share. If those rules change, change the cards too.

## Logo

- `src/components/logo.tsx`: the W is four equal slashes on a 48 by 40 grid, the navy one rising above the rest. It is drawn in code with the logo tokens, so it follows the theme and needs no file per theme.
- The name beside it is live Geist Mono text, "westerncode", like mattsteele.dev's header. The link reads "westerncode home".
- Flat: no shadows or gradients.
- The favicon (`public/favicon/`) is the W in white on a steel tile, with the rising slash in navy. Steel stays visible in dark browser tabs, where navy disappeared. mattsteele.dev's rose tile is its cousin. `icon.svg` is the source; the PNGs and `favicon.ico` are made from it. The Apple icon is a full square, because iOS rounds the corners itself.
- The share image is `src/assets/share.png`: the mark, the name, the headline and the four ladder steps, in the dark theme. `npm run share:image` makes it again from the built site's fonts and colors, so run `npm run build` first. mattsteele.dev's share image is its cousin.

## Page titles and sharing

- Every page sets its `metadata` with `pageMetadata()` (`src/lib/metadata.ts`): a description of 50 to 160 characters taken from the page's own copy, and its address. A new page also goes in `src/app/sitemap.ts`. `tests/seo.spec.ts` checks every page for both.

## Icons

- Every icon is in `src/lib/icons.ts`, with the same rules as mattsteele.dev. Show one with `<Icon name="moon" />`. `tests/icons.spec.ts` checks the grid and padding.
