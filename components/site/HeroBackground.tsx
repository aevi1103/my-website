"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";
import { preload } from "react-dom";
import photos from "@/assets/images/backgrounds";
import heroPhoto from "@/assets/images/DSCF6957.webp";
import heroBg from "@/assets/images/hero-bg.jpg";
import RippleDistortion from "@/components/RippleDistortion";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HeroBackground() {
	const [src, setSrc] = useState(heroBg.src);

	// Static import → content-hashed URL served with a 1-year immutable cache.
	// Preload so the download starts with the HTML, before WebGL boots.
	// crossOrigin matches RippleDistortion's Image() so the preload is reused.
	preload(heroBg.src, {
		as: "image",
		fetchPriority: "high",
		crossOrigin: "anonymous",
	});

	useGSAP(() => {
		// Hero image stays first; the rest are reshuffled on every page load.
		// Shuffled here (client-only) so SSR output stays deterministic.
		// heroPhoto is the same shot as hero-bg.jpg, so skip it to avoid showing it twice.
		const rest = photos
			.filter((img) => img !== heroPhoto)
			.map((img) => img.src);
		for (let i = rest.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[rest[i], rest[j]] = [rest[j], rest[i]];
		}
		const backgrounds = [heroBg.src, ...rest];

		// One image per viewport height of scroll; wraps to the hero only after all have shown.
		ScrollTrigger.create({
			start: 0,
			end: "max",
			onUpdate: (self) =>
				setSrc(
					backgrounds[
						Math.floor(self.scroll() / window.innerHeight) % backgrounds.length
					],
				),
		});
	});

	return (
		<div aria-hidden className="fixed inset-0 -z-10">
			<RippleDistortion
				src={src}
				grayscale={false}
				tintAmount={0}
				quality="medium"
				strength={0.15}
				glint={0.3}
				dispersion={0.2}
				brushSize={140}
			/>
			<div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/45 via-black/70 to-black/90" />
			<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />
		</div>
	);
}
