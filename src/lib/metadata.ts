import type { Metadata } from "next";
import shareImage from "@/assets/share.png";
import { SITE_NAME } from "@/lib/site";

type PageInfo = {
	/** Leave out on Home. */
	title?: string;
	description: string;
	/** The page's address, such as "/". */
	path: string;
};

/** The title, description, address and share preview of a page. */
export function pageMetadata({ title, description, path }: PageInfo): Metadata {
	const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

	return {
		title: { absolute: fullTitle },
		description,
		alternates: { canonical: path },
		openGraph: {
			type: "website",
			siteName: SITE_NAME,
			title: fullTitle,
			description,
			url: path,
			images: {
				url: shareImage.src,
				width: shareImage.width,
				height: shareImage.height,
				alt: "The westerncode logo and name, above a ladder of steps from steel to navy",
			},
		},
		twitter: { card: "summary_large_image" },
	};
}
