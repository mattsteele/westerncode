/**
 * Every icon on the site, as one path each. Mirrored from mattsteele.dev
 * (src/lib/icons.ts): a 24 px grid, 2 px of padding, points on whole and half
 * pixels, a 1.5 px round stroke and no fills.
 */
export const ICONS = {
	sun: "M8.5 12a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0 M12 3v2 M12 19v2 M3 12h2 M19 12h2 M5.5 5.5l1.5 1.5 M17 17l1.5 1.5 M5.5 18.5l1.5-1.5 M17 7l1.5-1.5",
	moon: "M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z",
} as const;

export type IconName = keyof typeof ICONS;
