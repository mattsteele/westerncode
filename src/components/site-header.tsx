import Link from "next/link";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
	return (
		<header className="border-b border-border">
			<Container className="flex items-center gap-2 py-3 md:py-4">
				<Link href="/" className="mr-auto flex min-h-target items-center">
					<Logo />
					<span className="sr-only"> home</span>
				</Link>
				<ThemeToggle />
			</Container>
		</header>
	);
}
