import { routing } from "@/i18n/routing";
import { BASE_URL } from "@/lib/constants";
import { MetadataRoute } from "next";

const staticPaths = [
	"",
	"/co-nabizime",
	"/cenik",
	"/galerie-kliniky",
	"/ordinacni-doba",
	"/kontakt",
	"/gdpr",
];

// TODO: LEANR THIS
export default function sitemap(): MetadataRoute.Sitemap {
	const alternates = (path: string) => ({
		...Object.fromEntries(
			routing.locales.map((l) => [l, `${BASE_URL}/${l}${path}`]),
		),
		"x-default": `${BASE_URL}/${routing.defaultLocale}${path}`,
	});

	return routing.locales.flatMap((locale) =>
		staticPaths.map((path) => ({
			url: `${BASE_URL}/${locale}/${path}`.replace(/\/$/, ""),
			alternates: {
				languages: alternates(path),
			},
		})),
	);
}
