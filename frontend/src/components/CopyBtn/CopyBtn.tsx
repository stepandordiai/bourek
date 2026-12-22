"use client";

import { useState } from "react";
import "./styles.scss";

export default function CopyBtn() {
	const [btnValueCopied, setBtnValueCopied] = useState(false);

	const handleCopy = (value: string) => {
		navigator.clipboard.writeText(value);

		setBtnValueCopied(true);

		setTimeout(() => {
			setBtnValueCopied(false);
		}, 1500);
	};
	return (
		<button
			onClick={() => handleCopy("02478714")}
			style={
				btnValueCopied
					? { cursor: "not-allowed", color: "var(--blue-clr)" }
					: { cursor: "pointer", color: "#000" }
			}
			className="footer__copy-btn"
			disabled={btnValueCopied}
		>
			{btnValueCopied ? "Zkopírováno" : "02478714"}
		</button>
	);
}
