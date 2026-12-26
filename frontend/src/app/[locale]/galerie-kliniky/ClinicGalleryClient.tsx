"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import Breadcrumbs from "@/components/common/PageTitle/Breadcrumbs";
import Container from "@/components/Container/Container";
import "./ClinicGallery.scss";

const clinicGallery = [
	{
		src: "/clinic/01-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/02-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/03-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/04-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/05-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/06-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/07-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/08-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/09-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/10-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/11-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/12-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/13-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/14-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/15-c.jpg",
		alt: "",
	},
	{
		src: "/clinic/16-c.jpg",
		alt: "",
	},
];

function ClinicGalleryClient() {
	const t = useTranslations();

	const [isImgSliderActive, setIsImgSliderActive] = useState(false);
	const [imgIndex, setImgIndex] = useState<number>(0);

	const showImgSlider = (index: number) => {
		setIsImgSliderActive(true);
		setImgIndex(index);

		document.body.style.overflow = "hidden";
	};

	const handleImgSlider = (direction: number) => {
		setImgIndex((prev) => {
			const galleryLength = clinicGallery.length;
			let nextIndex = prev + direction;

			if (nextIndex === galleryLength) nextIndex = 0;
			if (nextIndex < 0) nextIndex = galleryLength - 1;
			return nextIndex;
		});
	};

	const hideImgSlider = () => {
		setIsImgSliderActive(false);

		document.body.style.overflow = "auto";
	};

	return (
		<>
			<main>
				<Breadcrumbs
					heading={t("clinicGallery.heading")}
					title={t("nav.clinicGallery")}
				/>
				<Container>
					<div className="clinic-gallery__masonry">
						{clinicGallery.map((img, index) => {
							return (
								<img
									key={index}
									onClick={() => showImgSlider(index)}
									src={img.src}
									alt=""
									loading="lazy"
								/>
							);
						})}
					</div>
				</Container>
			</main>
			<div
				className={`img-slider ${
					isImgSliderActive ? "img-slider--active" : ""
				}`}
			>
				<div className="img-slider__pagination">
					{imgIndex + 1} / {clinicGallery.length}
				</div>
				<button className="img-slider__close-btn" onClick={hideImgSlider}>
					{t("banner.close_btn")}
				</button>
				<img src={clinicGallery[imgIndex].src} alt="" />
				<button
					onClick={() => handleImgSlider(-1)}
					className="img-slider__prev-btn"
				>
					❮
				</button>
				<button
					onClick={() => handleImgSlider(1)}
					className="img-slider__next-btn"
				>
					❯
				</button>
			</div>
		</>
	);
}

export default ClinicGalleryClient;
