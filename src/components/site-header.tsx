import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/svgs/westerncode.svg";
import logoReverse from "@/assets/svgs/westerncode-reverse.svg";
import { Container } from "@/components/container";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
	return (
		<header className="border-b border-border">
			<Container className="flex items-center gap-2 py-3 md:py-4">
				<Link href="/" className="mr-auto flex min-h-target items-center">
					{/* One logo per theme. The link's name comes from the visible one. */}
					<Image
						src={logo}
						alt="Western Code home"
						className="h-10 w-auto md:h-12 dark:hidden"
						loading="eager"
					/>
					<Image
						src={logoReverse}
						alt="Western Code home"
						className="hidden h-10 w-auto md:h-12 dark:block"
						loading="eager"
					/>
				</Link>
				<ThemeToggle />
			</Container>
		</header>
	);
}
