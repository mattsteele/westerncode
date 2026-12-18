import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Every public page. */
export default function sitemap(): MetadataRoute.Sitemap {
	return [{ url: `${SITE_URL}/` }];
}
