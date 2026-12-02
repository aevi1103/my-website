"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Fades and lifts direct children into view on scroll. No-op with reduced motion. */
export default function Reveal({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			const mm = gsap.matchMedia();
			mm.add("(prefers-reduced-motion: no-preference)", () => {
				gsap.from(ref.current!.children, {
					opacity: 0,
					y: 32,
					duration: 0.9,
					ease: "power3.out",
					stagger: 0.12,
					scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
				});
			});
		},
		{ scope: ref },
	);

	return (
		<div ref={ref} className={className}>
			{children}
		</div>
	);
}
