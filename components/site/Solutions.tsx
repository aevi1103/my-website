import { AppWindow, ArrowRight, Bot, Cable, LayoutDashboard, RefreshCcw, Workflow } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { type SolutionIcon, solutions } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<SolutionIcon, typeof AppWindow> = {
	app: AppWindow,
	dashboard: LayoutDashboard,
	workflow: Workflow,
	modernize: RefreshCcw,
	integrate: Cable,
	ai: Bot,
};

export default function Solutions() {
	return (
		<section id="solutions" className="scroll-mt-14 px-6 py-24 md:py-32">
			<div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
				<div className="lg:sticky lg:top-28 lg:self-start">
					<SectionHeading index="02" label="Custom solutions" title="Beyond the plant floor." />
					<p className="-mt-4 max-w-md text-lg leading-relaxed text-white/75">{solutions.intro}</p>
					<a href="#contact" className={`${buttonVariants({ size: "lg" })} group/cta mt-8`}>
						Start a project
						<ArrowRight data-icon="inline-end" className="transition-transform group-hover/cta:translate-x-1" />
					</a>
				</div>

				<Reveal className="grid gap-px self-start border border-white/10 bg-white/10 sm:grid-cols-2">
					{solutions.items.map(({ icon, title, body }) => {
						const Icon = icons[icon];
						return (
							<article
								key={title}
								className="group relative bg-black/55 p-7 backdrop-blur-md transition-colors duration-300 hover:bg-black/40"
							>
								<span
									aria-hidden
									className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
								/>
								<Icon
									className="size-6 text-white/60 transition-[color,translate] duration-300 group-hover:-translate-y-0.5 group-hover:text-primary"
									strokeWidth={1.5}
								/>
								<h3 className="mt-5 font-heading text-lg font-semibold text-white">{title}</h3>
								<p className="mt-2 text-sm leading-relaxed text-white/65">{body}</p>
							</article>
						);
					})}
				</Reveal>
			</div>
		</section>
	);
}
