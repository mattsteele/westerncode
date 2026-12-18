/** The W: four equal slashes, the navy one rising above the rest. */
export function LogoMark({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 48 40" aria-hidden="true" className={className}>
			<g className="fill-accent-logo">
				<path d="M2 9h8l9 27h-8z" />
				<path d="M20 9h8l9 27h-8z" />
				<path d="M38 9h8l-9 27h-8z" />
			</g>
			<path className="fill-accent-logo-ink" d="M22 3h8L19 36h-8z" />
		</svg>
	);
}

/** The mark and the name. The name is live text, so it follows the theme. */
export function Logo() {
	return (
		<span className="flex items-center gap-3">
			<LogoMark className="h-8 w-auto md:h-10" />
			<span className="font-mono text-label text-text-strong md:text-small">
				westerncode
			</span>
		</span>
	);
}
