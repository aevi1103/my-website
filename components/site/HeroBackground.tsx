"use client";

import { preload } from "react-dom";
import heroBg from "@/assets/images/hero-bg.jpg";
import RippleDistortion from "@/components/RippleDistortion";

export default function HeroBackground() {
	// Static import → content-hashed URL served with a 1-year immutable cache.
	// Preload so the download starts with the HTML, before WebGL boots.
	// crossOrigin matches RippleDistortion's Image() so the preload is reused.
	preload(heroBg.src, { as: "image", fetchPriority: "high", crossOrigin: "anonymous" });

	return (
		<div aria-hidden className="fixed inset-0 -z-10">
			<RippleDistortion
				src={heroBg.src}
				grayscale={false}
				tintAmount={0}
				quality="medium"
				strength={0.15}
				glint={0.3}
				dispersion={0.2}
				brushSize={140}
			/>
			<div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/70 to-black/90" />
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />
		</div>
	);
}
