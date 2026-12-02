import { Activity, Factory, Plug, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { type ServiceIcon, services } from "@/data/profile";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { AssistantVisual, FlowVisual, OeeVisual, SignalVisual } from "./ServiceVisuals";
import SpotlightCard from "./SpotlightCard";

const cards: Record<ServiceIcon, { Icon: typeof Factory; visual: ReactNode; wide: boolean }> = {
	factory: { Icon: Factory, visual: <OeeVisual />, wide: true },
	activity: { Icon: Activity, visual: <SignalVisual />, wide: false },
	plug: { Icon: Plug, visual: <FlowVisual />, wide: false },
	sparkles: { Icon: Sparkles, visual: <AssistantVisual />, wide: true },
};

export default function Services() {
	return (
		<section id="work" className="scroll-mt-14 px-6 py-24 md:py-32">
			<div className="mx-auto max-w-6xl">
				<SectionHeading index="01" label="What I build" title="Software for the plant floor." />
				<Reveal className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
					{services.map(({ icon, title, body }, i) => {
						const { Icon, visual, wide } = cards[icon];
						return (
							<SpotlightCard
								key={title}
								className={cn(wide && "lg:col-span-2")}
								innerClassName={cn("flex flex-col", wide && "lg:grid lg:grid-cols-[1fr_1.15fr] lg:gap-8")}
							>
								<div className="flex flex-col">
									<div className="flex items-start justify-between">
										<span className="grid size-11 place-content-center border border-primary/30 bg-primary/10 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
											<Icon className="size-5 text-primary" strokeWidth={1.75} />
										</span>
										<span className="font-mono text-xs text-white/30">0{i + 1}</span>
									</div>
									<h3 className="mt-6 font-heading text-xl font-semibold text-white">{title}</h3>
									<p className="mt-3 leading-relaxed text-white/70">{body}</p>
								</div>
								<div className={cn("mt-8 flex-1", wide && "lg:mt-0")}>{visual}</div>
							</SpotlightCard>
						);
					})}
				</Reveal>
			</div>
		</section>
	);
}
