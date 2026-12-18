import { Audiences } from "@/components/home/audiences";
import { Hero } from "@/components/home/hero";
import { Standard } from "@/components/home/standard";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
	description:
		"Custom applications, built with modern technology, for enterprise companies and agencies.",
	path: "/",
});

export default function HomePage() {
	return (
		<>
			<Hero />
			<Audiences />
			<Standard />
		</>
	);
}
