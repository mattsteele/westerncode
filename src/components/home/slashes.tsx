/** Four slashes from the logo, stepping up like the footer ladder. Decoration only. */
const SLASHES = [
	{ d: "M0 240h28l40-120H40z", fill: "fill-ladder-1" },
	{ d: "M44 240h28l53-160H97z", fill: "fill-ladder-2" },
	{ d: "M88 240h28l67-200h-28z", fill: "fill-ladder-3" },
	{ d: "M132 240h28l80-240h-28z", fill: "fill-accent-logo-ink" },
];

export function Slashes() {
	return (
		<svg
			viewBox="0 0 240 240"
			aria-hidden="true"
			className="hidden w-full justify-self-end md:block"
		>
			{SLASHES.map(({ d, fill }, index) => (
				<path
					key={d}
					d={d}
					className={`slash-drift ${fill}`}
					style={{ "--step": index } as React.CSSProperties}
				/>
			))}
		</svg>
	);
}
