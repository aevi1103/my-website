"use client";

import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Glass card with a cursor-following glow. Sets `data-inview` once it scrolls
 * into view so CSS can start one-shot animations inside it.
 */
export default function SpotlightCard({
	children,
	className,
	innerClassName,
}: { children: ReactNode; className?: string; innerClassName?: string }) {
	const ref = useRef<HTMLElement>(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setInView(true);
					io.disconnect();
				}
			},
			{ threshold: 0.35 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	const onPointerMove = (e: PointerEvent<HTMLElement>) => {
		const r = e.currentTarget.getBoundingClientRect();
		e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
		e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
	};

	return (
		<article
			ref={ref}
			data-inview={inView ? "" : undefined}
			onPointerMove={onPointerMove}
			className={cn(
				"group relative overflow-hidden border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md transition-[border-color,background-color,translate] duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white/[0.06]",
				className,
			)}
		>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				style={{
					background:
						"radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklch, var(--primary) 16%, transparent), transparent 65%)",
				}}
			/>
			<div className={cn("relative h-full", innerClassName)}>{children}</div>
		</article>
	);
}
