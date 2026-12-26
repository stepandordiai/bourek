import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Breadcrumbs from "@/components/common/PageTitle/Breadcrumbs";
import Container from "@/components/Container/Container";
import ClinicHoursClient from "./ClinicHoursClient";
import "./ClinicHours.scss";

const PAGE = "ordinacni-doba";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "our_team.meta" });
	const languages = Object.fromEntries(
		routing.locales.map((l) => [l, `/${l}/${PAGE}`]),
	);

	return {
		title: t("title"),
		description: t("desc"),
		alternates: {
			canonical: `/${locale}/${PAGE}`,
			languages: {
				...languages,
				"x-default": `/${routing.defaultLocale}/${PAGE}`,
			},
		},
	};
}

export default async function ClinicHours({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations();

	return (
		<main>
			<Breadcrumbs title={t("clinicHoursTitle")} />
			<Container>
				<div className="our-team">
					<p className="our-team__title">Kolín</p>
					<ClinicHoursClient place={1} />
					<p className="our-team__title">Český Brod</p>
					<ClinicHoursClient place={2} />
				</div>
			</Container>
		</main>
	);
}
