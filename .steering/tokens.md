# Tokens

The code source is `src/app/globals.css`, the only file where raw values are allowed. The shared tokens are mirrored from mattsteele.dev (`src/app/globals.css` there), which is the source of truth.

## Rules

- Define every color, space, radius, duration and easing as a Tailwind v4 theme variable (`@theme`). Tailwind's own defaults for these are turned off, so a class without a token does nothing.
- Colors get semantic names that switch per theme (`--color-bg`, `--color-text-muted`, `--color-accent-text`). Define both values at once: `light-dark(light, dark)`. Components use the semantic names only: no palette classes, no hex, no arbitrary values.
- Shared tokens (type, space, radius, motion, the slate ramp, focus) change in mattsteele.dev first, then here.
- Western Code's own tokens are its accent: steel blue and navy, from the logo. They replace rose. Everything else is shared.
- `npm run check:sibling` compares the token file with mattsteele.dev's, leaving out Western Code's own tokens: the steel and navy palette, the accent, the focus ring and the ladder. It also compares the mirrored components, configs, versions and North Star rules. It runs where both repositories sit side by side and skips elsewhere.
- CSS only Western Code needs, such as an experiment, goes between `/* Western Code only */` and `/* End Western Code only */` in the token file. The sibling check leaves those blocks out.

## The accent

| Token         | Value     | Used for                                                  |
| ------------- | --------- | --------------------------------------------------------- |
| `--steel-300` | `#a2bbcd` | accent text on hover, dark                                |
| `--steel-400` | `#8baac0` | accent text and focus ring, dark                          |
| `--steel-500` | `#507894` | the logo's blue: button fill in dark, ladder step 1       |
| `--steel-600` | `#406177` | accent text and focus ring, light; ladder step 2          |
| `--steel-700` | `#324b5d` | button fill in light, accent text on hover, ladder step 3 |
| `--navy-800`  | `#1a244f` | the logo's navy: ladder step 4, light                     |
| `--navy-900`  | `#0d1538` | ladder step 4, dark                                       |

- `--color-accent-logo` and `--color-accent-logo-ink` are the logo's two colors. The ink is navy in light and turns light in dark, where navy would disappear.

- Need a value that isn't a token? Propose a token to Matt first.

## Color

- The class is the property plus the token: `bg-surface`, `text-text-muted`, `border-border-strong`.
- `border` and `border-medium` are decorative. Controls use `border-strong`.
- Text contrast is at least 4.5:1, and meaningful borders and icons at least 3:1, in both themes. `npm run check:contrast` tests every pair listed in `scripts/check-contrast.mjs`. Using a new pair? Add it there.

## Type and space

- Geist for reading. Geist Mono for labels. Weights 400 and 600 only.
- Spacing follows the 4 px scale. Prefer the named spaces (`section`, `gutter`, `content`, `grid`, `card`, `card-gap`).
- Sizes are in rem. No shadows; 1 px borders.

## Motion

- Durations 250, 400 and 750 ms, with one easing.
- Every transition and animation is off under `prefers-reduced-motion: reduce`.

## Exceptions

If a raw value can't be avoided, add `token-check-ignore: <reason>` in a comment on that line. `npm run check:tokens` fails on anything else.
