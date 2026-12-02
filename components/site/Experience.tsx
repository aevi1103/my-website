import { experience } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Renders **bold** segments as highlighted metrics. */
function Highlight({ text }: { text: string }) {
	return (
		<>
			{text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
				i % 2 ? (
					<strong key={i} className="font-semibold text-primary">
						{part}
					</strong>
				) : (
					part
				),
			)}
		</>
	);
}

export default function Experience() {
	return (
		<section id="experience" className="scroll-mt-14 px-6 py-24 md:py-32">
			<div className="mx-auto max-w-6xl">
				<SectionHeading
					index="02"
					label="Experience"
					title="12 years inside manufacturing."
				/>
				<Reveal className="relative border-l border-white/15">
					{experience.map((job) => (
						<div
							key={job.period + job.role}
							className="relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[180px_1fr] md:gap-10 md:pl-12"
						>
							<span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
							<p className="font-mono text-xs tracking-widest text-white/50 uppercase md:pt-1">
								{job.period}
							</p>
							<div>
								<h3 className="font-heading text-xl font-semibold text-white">
									{job.role}
								</h3>
								<p className="mt-1 text-sm text-white/60">{job.company}</p>
								<ul className="mt-4 grid gap-2 text-white/75">
									{job.highlights.map((h) => (
										<li key={h} className="flex gap-3 leading-relaxed">
											<span className="mt-2.5 h-px w-3 shrink-0 bg-white/40" />
											<span>
												<Highlight text={h} />
											</span>
										</li>
									))}
								</ul>
							</div>
						</div>
					))}
				</Reveal>
			</div>
		</section>
	);
}
