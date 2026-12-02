import { Box, Camera, Hammer } from "lucide-react";
import { hobbies, type HobbyIcon } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<HobbyIcon, typeof Hammer> = {
	hammer: Hammer,
	box: Box,
	camera: Camera,
};

export default function Hobbies() {
	return (
		<section id="hobbies" className="scroll-mt-14 px-6 py-24 md:py-32">
			<div className="mx-auto max-w-6xl">
				<SectionHeading
					index="04"
					label="Off the clock"
					title="I like making things."
				/>
				<Reveal className="grid gap-4 md:grid-cols-3">
					{hobbies.map(({ icon, title, body }) => {
						const Icon = icons[icon];
						return (
							<article
								key={title}
								className="border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md transition-colors hover:border-primary/50 hover:bg-white/[0.07]"
							>
								<Icon className="size-7 text-primary" strokeWidth={1.5} />
								<h3 className="mt-6 font-heading text-xl font-semibold text-white">
									{title}
								</h3>
								<p className="mt-3 leading-relaxed text-white/70">{body}</p>
							</article>
						);
					})}
				</Reveal>
			</div>
		</section>
	);
}
