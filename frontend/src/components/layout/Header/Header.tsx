"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import navLinksData from "@/data/nav-links-data.json";
import React from "react";
import LngSelect from "@/components/common/LngSelect/LngSelect";
import { usePathname, Link } from "@/i18n/navigation";
import Image from "next/image";
import ChevronDownIcon from "@/components/icons/ChevronDownIcon";
import FacebookIcon from "@/components/icons/FacebookIcon";
import "./Header.scss";

const Header = () => {
	const t = useTranslations();
	const pathname = usePathname();

	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [menuDropdownOpen, setMenuDropdownOpen] = useState(false);

	const toggleMenu = () => {
		setIsMenuOpen((prev) => !prev);
		setMenuDropdownOpen(false);
	};

	const closeMenu = () => {
		setIsMenuOpen(false);
		setMenuDropdownOpen(false);
	};

	// Close menu on Esc
	useEffect(() => {
		const closeMenuOnEsc = (e: KeyboardEvent) => {
			if (e.key === "Escape") {
				closeMenu();
			}
		};

		document.addEventListener("keydown", closeMenuOnEsc);

		return () => document.removeEventListener("keydown", closeMenuOnEsc);
	}, []);

	return (
		<header className="header">
			<div className="header-wrapper">
				<Link className="header__logo" href="/">
					<Image
						src="/logo/bourek.png"
						width={40}
						height={40}
						alt="MUDr. Josef Bourek, s.r.o."
					/>
					<span>MUDr. Josef Bourek s.r.o.</span>
				</Link>
				<nav className="header__list">
					{navLinksData.map((link) => {
						return (
							<React.Fragment key={link.id}>
								{!link.nestedLinks ? (
									<div>
										<Link
											className={`nav__link ${pathname === link.path ? "nav__link--active" : ""}`.trim()}
											href={link.path}
										>
											{t(link.name)}
										</Link>
									</div>
								) : (
									<div className="nav__custom-select">
										<div className="nav__custom-select-item">
											<span>{t(link.name)}</span>
											<span className="nav__dd-btn-icon">
												<ChevronDownIcon size={20} />
											</span>
										</div>
										<div className="nav__custom-options">
											{link.nestedLinks.map((nestedLink) => {
												return (
													<Link
														key={nestedLink.id}
														className={`nav__link-option ${pathname === `/${nestedLink.id}` ? "nav__link-option--active" : ""}`.trim()}
														href={`/${nestedLink.id}`}
													>
														{t(nestedLink.name)}
													</Link>
												);
											})}
										</div>
									</div>
								)}
							</React.Fragment>
						);
					})}
				</nav>
				<div
					style={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						columnGap: 20,
					}}
				>
					<LngSelect />
					<button
						type="button"
						onClick={toggleMenu}
						className="burger__container"
						aria-expanded={isMenuOpen}
						aria-controls="menu"
					>
						<span>menu</span>
						<span
							className={`burger-btn ${isMenuOpen ? "burger-btn--active" : ""}`}
						>
							<span
								className={`burger-btn__center-line ${
									isMenuOpen ? "burger-btn__center-line--active" : ""
								}`}
							></span>
						</span>
					</button>
				</div>
				{/* menu */}
				<nav
					className={`burger-menu ${isMenuOpen ? "burger-menu--active" : ""}`}
					id="menu"
					inert={!isMenuOpen}
				>
					<ul className="burger-menu__nav">
						{navLinksData.map((link) => {
							return (
								<React.Fragment key={link.id}>
									{!link.nestedLinks ? (
										<li>
											<Link
												onClick={closeMenu}
												className={`burger-menu__nav-link ${pathname === link.path ? "burger-menu__nav-link--active" : ""}`.trim()}
												href={link.path}
											>
												{t(link.name)}
											</Link>
										</li>
									) : (
										<li className="burger-menu__select">
											<button
												type="button"
												onClick={() => setMenuDropdownOpen((prev) => !prev)}
												className="burger-menu__select-title"
												aria-expanded={menuDropdownOpen}
												aria-controls={`menu-dd-${link.id}`}
											>
												<span>{t(link.name)}</span>
												<span
													className={`burger-menu__dd-btn-icon ${
														menuDropdownOpen
															? "burger-menu__dd-btn-icon--active"
															: ""
													}`}
												>
													<ChevronDownIcon size={40} />
												</span>
											</button>
											<div
												id={`menu-dd-${link.id}`}
												inert={!menuDropdownOpen}
												className={`burger-menu__dd-wrapper ${
													menuDropdownOpen
														? "burger-menu__dd-wrapper--active"
														: ""
												}`}
											>
												<div className="burger-menu__dd">
													{link.nestedLinks.map((nestedLink) => {
														return (
															<Link
																key={nestedLink.id}
																onClick={closeMenu}
																className={`burger-menu__dd-link ${pathname === `/${nestedLink.id}` ? "burger-menu__dd-link--active" : ""}`}
																href={`/${nestedLink.id}`}
															>
																{t(nestedLink.name)}
															</Link>
														);
													})}
												</div>
											</div>
										</li>
									)}
								</React.Fragment>
							);
						})}
					</ul>
					<footer className="burger-menu__footer">
						<div className="burger-menu__contact">
							<p
								style={{
									color: "var(--blue-clr)",
									fontSize: "1.25rem",
									fontWeight: "500",
								}}
							>
								Kolín
							</p>
							<p style={{ fontWeight: "500" }}>Rehabilitační ordinace</p>
							<a href="tel:+420773802024">+420 773 802 024</a>
							<p style={{ fontWeight: "500" }}>Fyzioterapie</p>
							<a href="tel:+420773802025">+420 773 802 025</a>
							<p
								style={{
									color: "var(--blue-clr)",
									fontSize: "1.25rem",
									fontWeight: "500",
								}}
							>
								Český Brod
							</p>
							<p style={{ fontWeight: "500" }}>Rehabilitační ordinace</p>
							<a href="tel:+420773802026">+420 773 802 026</a>
						</div>
						<a
							className="burger-menu__footer-link"
							title="Facebook"
							aria-label="Facebook"
							href="https://www.facebook.com/profile.php?id=61575622597789"
							target="_blank"
							rel="noopener noreferrer"
						>
							<FacebookIcon />
						</a>
					</footer>
				</nav>
			</div>
		</header>
	);
};

export default Header;
