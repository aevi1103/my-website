// Small decorative, CSS-animated visuals for the "What I build" cards.
// Animations live in app/globals.css and are disabled under reduced motion.

const panel = "relative h-full min-h-36 overflow-hidden border border-white/10 bg-black/35 p-4";
const label = "font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase";

/** OEE ring with availability / performance / quality bars. */
export function OeeVisual() {
	const r = 42;
	const c = 2 * Math.PI * r;
	const oee = 0.857;
	const bars = [
		{ k: "Availability", v: 92 },
		{ k: "Performance", v: 95 },
		{ k: "Quality", v: 98 },
	];
	return (
		<div aria-hidden className={`${panel} flex items-center gap-6`}>
			<div className="relative size-28 shrink-0 lg:size-36">
				<svg viewBox="0 0 100 100" className="size-full -rotate-90">
					<circle cx="50" cy="50" r={r} fill="none" strokeWidth="7" className="stroke-white/10" />
					<circle
						cx="50"
						cy="50"
						r={r}
						fill="none"
						strokeWidth="7"
						strokeLinecap="round"
						className="ring-fill stroke-primary"
						strokeDasharray={c}
						strokeDashoffset={c * (1 - oee)}
						style={{ "--ring-from": c, "--ring-to": c * (1 - oee) } as React.CSSProperties}
					/>
				</svg>
				<div className="absolute inset-0 grid place-content-center text-center">
					<span className="font-heading text-xl font-semibold text-white lg:text-2xl">85.7%</span>
					<span className={label}>OEE</span>
				</div>
			</div>
			<div className="grid flex-1 gap-3">
				{bars.map((b, i) => (
					<div key={b.k}>
						<div className="flex justify-between font-mono text-[10px] tracking-wider text-white/60 uppercase">
							<span>{b.k}</span>
							<span className="text-white/80">{b.v}%</span>
						</div>
						<div className="mt-1.5 h-1 bg-white/10">
							<div
								className="grow-x h-full bg-primary/80"
								style={{ width: `${b.v}%`, "--d": `${0.2 + i * 0.15}s` } as React.CSSProperties}
							/>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

// One seamless period (0–400) of a machine-signal-like wave, drawn twice for looping.
const W = 400;
const H = 64;
const signal = (x: number) => {
	const t = (x / W) * Math.PI * 2;
	return H / 2 - (Math.sin(t * 2) * 10 + Math.sin(t * 5 + 1) * 6 + Math.sin(t * 11) * 3);
};
const pts = Array.from({ length: 161 }, (_, i) => {
	const x = (i / 160) * W * 2;
	return `${x.toFixed(1)},${signal(x % W).toFixed(1)}`;
});
const line = `M${pts.join(" L")}`;
const area = `${line} L${W * 2},${H} L0,${H} Z`;

/** Scrolling live signal from a machine. */
export function SignalVisual() {
	return (
		<div aria-hidden className={panel}>
			<div className="flex items-center justify-between">
				<span className={`${label} flex items-center gap-2`}>
					<span className="live-dot size-1.5 rounded-full bg-emerald-400" />
					Live · Press 03
				</span>
				<span className="font-mono text-[10px] text-white/50">OPC UA</span>
			</div>
			<div className="absolute inset-x-0 bottom-3 h-16 overflow-hidden">
				<svg viewBox={`0 0 ${W * 2} ${H}`} preserveAspectRatio="none" className="signal-scroll h-full w-[200%]">
					<defs>
						<linearGradient id="signal-fill" x1="0" x2="0" y1="0" y2="1">
							<stop offset="0%" style={{ stopColor: "var(--primary)", stopOpacity: 0.35 }} />
							<stop offset="100%" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
						</linearGradient>
					</defs>
					<path d={area} fill="url(#signal-fill)" />
					<path d={line} fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="stroke-primary" />
				</svg>
			</div>
		</div>
	);
}

/** Data packets flowing PLC → MES → ERP. */
export function FlowVisual() {
	const nodes = ["PLC", "MES", "ERP"];
	return (
		<div aria-hidden className={`${panel} flex flex-col justify-center gap-4`}>
			<div className="flex items-center">
				{nodes.map((n, i) => (
					<div key={n} className="contents">
						<span
							className={`grid h-9 min-w-12 place-content-center border px-2 font-mono text-[11px] tracking-wider ${
								n === "MES" ? "border-primary/60 bg-primary/15 text-white" : "border-white/20 bg-white/5 text-white/80"
							}`}
						>
							{n}
						</span>
						{i < nodes.length - 1 && (
							<span className="relative h-px flex-1 bg-white/15">
								{[0, 1, 2].map((p) => (
									<span
										key={p}
										className="flow-dot absolute -top-[2px] left-0 size-[5px] rounded-full bg-primary"
										style={{ "--d": `${p * 0.6 + i * 0.3}s` } as React.CSSProperties}
									/>
								))}
							</span>
						)}
					</div>
				))}
			</div>
			<div className="flex justify-between font-mono text-[10px] tracking-wider text-white/45 uppercase">
				<span>Machines</span>
				<span>SAP · Epicor</span>
			</div>
		</div>
	);
}

/** An assistant answering a question about plant data. */
export function AssistantVisual() {
	return (
		<div aria-hidden className={`${panel} grid content-center gap-3 font-mono text-xs`}>
			<div className="flex text-white/85">
				<span className="mr-2 text-primary">&gt;</span>
				<span className="typing">Why did Line 3 stop last shift?</span>
				<span className="caret ml-0.5 inline-block w-[7px] bg-primary/80" />
			</div>
			<div className="answer border-l border-primary/50 pl-3 leading-relaxed text-white/65">
				42 min unplanned downtime on Press 03.
				<br />
				Root cause: die change overran. 2 similar events this week.
			</div>
		</div>
	);
}
