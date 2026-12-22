import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import CustomDivider from "@/components/CustomDivider/CustomDivider";
import Breadcrumbs from "@/components/common/PageTitle/Breadcrumbs";
import Container from "@/components/Container/Container";
import ContactClient from "./ContactClient";
import "./Contact.scss";

const page = "kontakt";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "contacts.meta" });
	const languages = Object.fromEntries(
		routing.locales.map((l) => [l, `/${l}/${page}`]),
	);

	return {
		title: t("title"),
		description: t("desc"),
		alternates: {
			canonical: `/${locale}/${page}`,
			languages: {
				...languages,
				"x-default": `/${routing.defaultLocale}/${page}`,
			},
		},
	};
}

export default async function Contact({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const t = await getTranslations();

	return (
		<main>
			<Breadcrumbs title={t("contacts_title")} />
			<Container>
				<div className="contact__wrapper">
					<div className="contact-details-container">
						<div
							style={{
								width: "100%",
								borderRadius: 10,
								padding: 10,
							}}
						>
							<p className="contact-details__title">Kolín</p>
							<a
								style={{ color: "hsl(0, 0%, 50%)" }}
								className="link"
								href="https://maps.app.goo.gl/qpbWKMAZ28ndXQRa9"
								target="_blank"
								rel="noopener noreferrer"
							>
								Pod Hroby 271, 280 02 Kolín IV
							</a>
							<div className="contact__list">
								<a href="tel:+420773802024" className="contact__link">
									<span>Rehabilitační ordinace</span>
									<span>+420 773 802 024</span>
								</a>
								<a href="tel:+420773802025" className="contact__link">
									<span>Fyzioterapie</span>
									<span>+420 773 802 025</span>
								</a>
							</div>
						</div>
						<div
							style={{
								width: "100%",
								borderRadius: 10,
								padding: 10,
							}}
						>
							<p className="contact-details__title">Český Brod</p>
							<a
								style={{ color: "hsl(0, 0%, 50%)" }}
								className="link"
								href="https://maps.app.goo.gl/SuWAbEfPY9TAUzDE7"
								target="_blank"
								rel="noopener noreferrer"
							>
								Žižkova 282, 282 01 Český Brod
							</a>
							<div className="contact__list">
								<a href="tel:+420773802026" className="contact__link">
									<span>Rehabilitační ordinace</span>
									<span>+420 773 802 026</span>
								</a>
							</div>
						</div>
					</div>
					<CustomDivider />
					<div className="form-map-wrapper">
						<div className="map-wrapper">
							<h2 className="contact__map-title">{t("contacts.map_title")}</h2>
							<ContactClient />
						</div>
					</div>
				</div>
			</Container>
		</main>
	);
}
