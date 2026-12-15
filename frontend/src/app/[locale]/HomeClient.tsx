"use client";

import { useEffect, useRef, useState } from "react";

// TODO: learn this
const IMAGE_COUNT = 16;
const SLOTS = 4;
const CYCLE_MS = 5000;
const FADE_MS = 1000;
const COLORS = [
	"var(--blue-clr-1)",
	"var(--blue-clr-2)",
	"var(--blue-clr-3)",
	"var(--blue-clr-4)",
];

function pickNumbers(exclude: number[] = []) {
	const pool = Array.from({ length: IMAGE_COUNT }, (_, i) => i + 1).filter(
		(n) => !exclude.includes(n),
	);
	for (let i = pool.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[pool[i], pool[j]] = [pool[j], pool[i]];
	}
	return pool.slice(0, SLOTS);
}

export default function HomeClient() {
	const [animating, setAnimating] = useState(false);
	const [numbers, setNumbers] = useState<number[]>([]);
	const [cycle, setCycle] = useState(0);
	const [loaded, setLoaded] = useState<boolean[]>(Array(SLOTS).fill(false));
	const numbersRef = useRef<number[]>([]);

	const handleLoad = (i: number) => {
		requestAnimationFrame(() => {
			setLoaded((prev) => prev.map((v, idx) => (idx === i ? true : v)));
		});
	};

	useEffect(() => {
		const first = pickNumbers();
		numbersRef.current = first;
		setNumbers(first);

		let timeout: ReturnType<typeof setTimeout>;

		const interval = setInterval(() => {
			setLoaded(Array(SLOTS).fill(false));
			setAnimating((prev) => !prev);

			timeout = setTimeout(() => {
				const next = pickNumbers(numbersRef.current);
				numbersRef.current = next;
				setNumbers(next);
				setCycle((c) => c + 1);
			}, FADE_MS);
		}, CYCLE_MS);

		return () => {
			clearInterval(interval);
			clearTimeout(timeout);
		};
	}, []);

	const renderSlot = (i: number) => (
		<div style={{ background: COLORS[i] }} className="hero-img-wrapper">
			{numbers[i] !== undefined && (
				<img
					key={`${cycle}-${numbers[i]}`}
					onLoad={() => handleLoad(i)}
					className={`hero-img ${loaded[i] ? "hero-img--visible" : "hero-img--hidden"}`}
					src={`/clinic/${String(numbers[i]).padStart(2, "0")}-c.jpg`}
					alt=""
				/>
			)}
		</div>
	);

	return (
		<div className="hero-container">
			<div
				className={`hero-img-container hero-img-container-top ${animating ? "hero-img-container-top--active" : ""}`}
			>
				{renderSlot(0)}
				{renderSlot(1)}
			</div>
			<div
				className={`hero-img-container hero-img-container-bottom ${animating ? "hero-img-container-bottom--active" : ""}`}
			>
				{renderSlot(2)}
				{renderSlot(3)}
			</div>
		</div>
	);
}
