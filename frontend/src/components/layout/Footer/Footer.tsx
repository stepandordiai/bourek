"use client";

import { useTranslations } from "next-intl";
import navLinksData from "@/data/nav-links-data.json";
import { Link } from "@/i18n/navigation";
import CustomDivider from "@/components/CustomDivider/CustomDivider";
import { useState } from "react";
import EnvelopeIcon from "@/components/icons/EnvelopeIcon";
import PinIcon from "@/components/icons/PinIcon";
import TelIcon from "@/components/icons/TelIcon";
import { usePathname } from "@/i18n/navigation";
import "./Footer.scss";
import CopyBtn from "@/components/CopyBtn/CopyBtn";

const aboutUsLinks = navLinksData.find((link) => link.id === 2)?.nestedLinks;

const Footer = () => {
	const pathname = usePathname();
	const t = useTranslations();

	return (
		<footer className="footer">
			<Link className="footer__logo" href="/">
				<img
					width={40}
					height={40}
					src="/logo/bourek.png"
					alt="MUDr. Josef Bourek"
				/>
				<span>MUDr. Josef Bourek s.r.o.</span>
			</Link>
			<p className="footer__logo-details">Ordinace rehabilitačních lékařů</p>
			<CustomDivider />
			<div className="footer__nav">
				<div>
					<p>{t("footer.nav_title")}</p>
					<ul>
						{navLinksData
							.filter((link) => !link.nestedLinks)
							.map((link) => {
								return (
									<li key={link.id}>
										<Link
											className={`footer__link ${pathname === link.path ? "footer__link--active" : ""}`}
											href={link.path}
										>
											{t(link.name)}
										</Link>
									</li>
								);
							})}
					</ul>
				</div>
				<div>
					<p>{t("about_us_title")}</p>
					<ul>
						{aboutUsLinks?.map((link) => {
							return (
								<li key={link.id}>
									<Link
										className={`footer__link ${pathname === `/${link.id}` ? "footer__link--active" : ""}`}
										href={`/${link.id}`}
									>
										{t(link.name)}
									</Link>
								</li>
							);
						})}
					</ul>
				</div>
				<div>
					<p>{t("contacts_title")}</p>
					<p style={{ marginTop: 10 }}>Kolín</p>
					<ul className="footer__contact-list">
						<li style={{ fontWeight: "500" }}>Rehabilitační ordinace</li>
						<li>
							<TelIcon size={20} />
							<a href="tel:+420773802024">+420 773 802 024</a>
						</li>
						<li style={{ fontWeight: "500" }}>Fyzioterapie</li>
						<li>
							<TelIcon size={20} />
							<a href="tel:+420773802025">+420 773 802 025</a>
						</li>
						<li>
							<EnvelopeIcon size={20} />
							<a href="mailto:josef@bourek.cz">josef@bourek.cz</a>
						</li>
						<li>
							<PinIcon size={20} />
							<a
								href="https://maps.app.goo.gl/qpbWKMAZ28ndXQRa9"
								target="_blank"
								rel="noopener noreferrer"
							>
								Pod Hroby 271, 280 02 Kolín IV
							</a>
						</li>
					</ul>
					<p style={{ marginTop: 10 }}>Český Brod</p>
					<ul className="footer__contact-list">
						<li style={{ fontWeight: "500" }}>Rehabilitační ordinace</li>
						<li>
							<TelIcon size={20} />
							<a href="tel:+420773802026">+420 773 802 026</a>
						</li>
						<li>
							<EnvelopeIcon size={20} />
							<a href="mailto:josef@bourek.cz">josef@bourek.cz</a>
						</li>
						<li>
							<PinIcon size={20} />
							<a
								href="https://maps.app.goo.gl/SuWAbEfPY9TAUzDE7"
								target="_blank"
								rel="noopener noreferrer"
							>
								Žižkova 282, 282 01 Český Brod
							</a>
						</li>
					</ul>
				</div>
				<div>
					<p style={{ marginTop: 10 }}>MUDr. Josef Bourek s.r.o.</p>
					<ul>
						<li>
							<Link
								className={`footer__link ${pathname === "/gdpr" ? "footer__link--active" : ""}`}
								href="/gdpr"
							>
								{t("personal_data_title")}
							</Link>
						</li>
						<li>
							<span style={{ fontWeight: 600 }}>IČO</span> <CopyBtn />
						</li>
					</ul>
				</div>
			</div>
			<CustomDivider />
			<p>
				&copy; {new Date().getFullYear()} MUDr. Josef Bourek s.r.o.{" "}
				{t("footer.all_rights_reserved")}.
			</p>

			<p>
				Website created by{" "}
				<a
					className="footer__creator-link"
					href="https://www.heeeyooo.com"
					target="_blank"
					rel="noopener"
				>
					heeeyooo studio
				</a>
			</p>
		</footer>
	);
};

export default Footer;
