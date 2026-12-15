"use client";

import FacebookIcon from "../icons/FacebookIcon";
import TelIcon from "../icons/TelIcon";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import "./styles.scss";

const FloatContact = () => {
	const t = useTranslations("floatContact");

	const [floatContactActive, setFloatContactActive] = useState(false);

	const toggleFloatContact = () => setFloatContactActive((prev) => !prev);

	useEffect(() => {
		if (!floatContactActive) return;

		const hideFloatContact = () => setFloatContactActive(false);
		const onEscapeKeydown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setFloatContactActive(false);
		};

		window.addEventListener("scroll", hideFloatContact, { passive: true });
		window.addEventListener("keydown", onEscapeKeydown);
		return () => {
			window.removeEventListener("scroll", hideFloatContact);
			window.removeEventListener("keydown", onEscapeKeydown);
		};
	}, [floatContactActive]);

	return (
		<div className="fixed-link-container">
			<a
				aria-label={t("tel")}
				title="Telefon"
				className={`fixed-link ${
					floatContactActive ? "fixed-link--active" : ""
				}`}
				href="tel:+420602273579"
				inert={!floatContactActive}
			>
				<TelIcon />
			</a>
			<a
				aria-label="Facebook"
				title="Facebook"
				className={`fixed-link1 ${
					floatContactActive ? "fixed-link1--active" : ""
				}`}
				href="https://www.facebook.com/profile.php?id=61575622597789"
				target="_blank"
				rel="noopener noreferrer"
				inert={!floatContactActive}
			>
				<FacebookIcon />
			</a>
			<button
				type="button"
				aria-label={t("toggle")}
				aria-expanded={floatContactActive}
				onClick={toggleFloatContact}
				className="fixed-link-container-btn"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					fill="currentColor"
					className="bi bi-three-dots-vertical"
					viewBox="0 0 16 16"
				>
					<path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
				</svg>
			</button>
		</div>
	);
};

export default FloatContact;
