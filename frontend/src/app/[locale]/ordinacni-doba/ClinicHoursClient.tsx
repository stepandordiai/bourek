"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import PersonFillIcon from "@/components/icons/PersonFillIcon";

const ourTeam = [
	{
		profession: "our_team.profession_type_1",
		name: "MUDr. Josef Bourek",
		number: "+420 602 273 579",
		email: "josef@bourek.cz",
		workingHours: [
			{ id: 3, name: "our_team.wed", start: "12:30", end: "17:00" },
			{ id: 4, name: "our_team.thu", start: "8:30", end: "11:30" },
		],
		place: 1,
	},
	{
		profession: "our_team.profession_type_1",
		name: "MUDr. Julie Cadorini",
		email: "cadorinij@seznam.cz",
		workingHours: [
			{ id: 1, name: "our_team.mon", start: "7:30", end: "11:30" },
			{ id: 2, name: "our_team.tue", start: "7:30", end: "11:30" },
			{ id: 3, name: "our_team.wed", start: "7:30", end: "11:30" },
		],
		place: 1,
	},
	{
		profession: "our_team.profession_type_2",
		name: "Matějková Iva",
		number: "+420 607 841 622",
		workingHours: [
			{ id: 1, name: "our_team.mon", start: "6:00", end: "14:00" },
			{ id: 2, name: "our_team.tue", start: "6:00", end: "14:00" },
			{ id: 3, name: "our_team.wed", start: "6:00", end: "18:00" },
			{ id: 4, name: "our_team.thu", start: "6:00", end: "13:30" },
			{ id: 5, name: "our_team.fri", start: "6:00", end: "13:00" },
		],
		place: 1,
	},
	{
		profession: "our_team.profession_type_2",
		name: "Jansová Radka",
		workingHours: [
			{ id: 1, name: "our_team.mon", start: "7:00", end: "14:30" },
			{ id: 2, name: "our_team.tue", start: "7:00", end: "17:00" },
			{ id: 3, name: "our_team.wed", start: "7:00", end: "15:00" },
			{ id: 4, name: "our_team.thu", start: "7:00", end: "14:30" },
			{ id: 5, name: "our_team.fri", start: "7:00", end: "14:00" },
		],
		place: 1,
	},
	{
		profession: "our_team.profession_type_3",
		name: "Pixová Dagmar",
		workingHours: [
			{ id: 1, name: "our_team.mon", start: "7:30", end: "11:30" },
			{ id: 3, name: "our_team.wed", start: "12:30", end: "17:00" },
			{ id: 4, name: "our_team.thu", start: "8:30", end: "11:30" },
		],
		place: 1,
	},
	{
		profession: "our_team.profession_type_3",
		name: "Soňa Minovska",
		workingHours: [
			{ id: 2, name: "our_team.tue", start: "13:00", end: "16:30" },
		],
		place: 1,
	},
	{
		profession: "our_team.profession_type_3",
		name: "Elena Zajičkova",
		number: "+420 601 369 198",
		workingHours: [
			{ id: 2, name: "our_team.tue", start: "8:30", end: "14:30" },
		],
		place: 2,
	},
];

function timeToMinutes(time: string): number {
	const [h, m] = time.split(":").map(Number);
	return h * 60 + m;
}

const getPragueNow = () =>
	new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Prague" }));

export default function ClinicHoursClient({ place }: { place: number }) {
	const t = useTranslations();
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		setNow(getPragueNow());
		const id = setInterval(() => setNow(getPragueNow()), 60_000);
		return () => clearInterval(id);
	}, []);

	const day = now?.getDay();
	const minutes = now ? now.getHours() * 60 + now.getMinutes() : 0;

	return (
		<div className="our-team__grid">
			{ourTeam
				.filter((m) => m.place === place)
				.map(({ profession, name, number, email, workingHours }) => {
					const working = workingHours.some(
						(d) =>
							d.id === day &&
							minutes >= timeToMinutes(d.start) &&
							minutes < timeToMinutes(d.end),
					);

					return (
						<div key={name} className="our-team__card">
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: 10,
									visibility: now ? "visible" : "hidden",
								}}
							>
								<span
									className={`our-team__card-indicator ${working ? "indicator--active" : ""}`}
								></span>
								<span>
									{working ? t("our_team.atWork") : t("our_team.offWork")}
								</span>
							</div>
							<div
								style={{
									color: working ? "var(--blue-clr)" : "rgba(0,0,0,0.1)",
									display: "grid",
									placeItems: "center",
								}}
							>
								<PersonFillIcon />
							</div>
							<div className="our-team__card-top">
								<p>{t(profession)}</p>
								<p style={{ fontWeight: 500 }}>{name}</p>
								{number && (
									<a href={`tel:${number.replaceAll(" ", "")}`}>{number}</a>
								)}
								{email && <a href={`mailto:${email}`}>{email}</a>}
							</div>
							<div className="our-team__card-bottom">
								<p style={{ marginBottom: 5, fontWeight: 600 }}>
									{t("our_team.working_hours")} (mimo státní svátky)
								</p>
								<ul className="our-team__working-hours">
									{workingHours.map((d) => (
										<li
											key={d.id}
											className={`day ${d.id === day ? "day--active" : ""}`}
										>
											<span>{t(d.name)}:</span>
											<span>
												{d.start} - {d.end}
											</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					);
				})}
		</div>
	);
}
