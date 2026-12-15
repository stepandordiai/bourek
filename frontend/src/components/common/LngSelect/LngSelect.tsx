"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import ChevronDownIcon from "@/components/icons/ChevronDownIcon";
import "./LngSelect.scss";

interface Lng {
	locale: string;
	label: string;
	iconSrc: string;
}

const languages: Lng[] = [
	{
		locale: "cs",
		label: "CZ",
		iconSrc: "/icons/cs.svg",
	},
	{
		locale: "uk",
		label: "UA",
		iconSrc: "/icons/uk.svg",
	},
	{
		locale: "en",
		label: "EN",
		iconSrc: "/icons/en.svg",
	},
];

// TODO: LEARN THIS: button now Link
const LngSelect = () => {
	const locale = useLocale();
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const lngSelect = useRef<HTMLDivElement>(null);
	const selectedLng = languages.find((lng) => lng.locale === locale);

	useEffect(() => {
		if (!open) return;

		const onClick = (e: MouseEvent) => {
			if (lngSelect.current && !lngSelect.current.contains(e.target as Node)) {
				setOpen(false);
			}
		};

		// ADDED: Escape closes the menu (keyboard accessibility)
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};

		document.addEventListener("click", onClick);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("click", onClick);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);

	return (
		<div ref={lngSelect} className="lng-select">
			<button
				onClick={() => setOpen((prev) => !prev)}
				className={`lng-select__btn ${open ? "lng-select__btn--active" : ""}`}
				aria-expanded={open}
				aria-controls="lng-select-list"
			>
				<span className="lng-select__btn-value">{selectedLng?.label}</span>
				<img width={20} height={20} src={selectedLng?.iconSrc} alt="" />
				<span
					className={`lng-select__btn-icon ${
						open ? "lng-select__btn-icon--active" : ""
					}`}
				>
					<ChevronDownIcon size={20} />
				</span>
			</button>
			<ul
				className={`lng-select__list ${
					open ? "lng-select__list--visible" : ""
				}`}
				id="lng-select-list"
				inert={!open}
			>
				{languages.map((lng) => {
					return (
						<li key={lng.locale}>
							<Link
								href={pathname}
								locale={lng.locale}
								hrefLang={lng.locale}
								onClick={() => setOpen(false)}
								aria-current={lng.locale === locale ? "true" : undefined}
								className={`lng-select__option ${
									lng.locale === locale ? "lng-select__option--active" : ""
								}`}
							>
								<span>{lng.label}</span>
								<img width={20} height={20} src={lng.iconSrc} alt="" />
							</Link>
						</li>
					);
				})}
			</ul>
		</div>
	);
};

export default LngSelect;
