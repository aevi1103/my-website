import { ArrowUpRight, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

async function Year() {
	"use cache";
	return new Date().getFullYear();
}

export default function Contact() {
	const outline = cn(
		buttonVariants({ variant: "outline", size: "lg" }),
		"border-white/25 text-white backdrop-blur-sm",
	);

	return (
		<section id="contact" className="scroll-mt-14 px-6 pt-24 pb-10 md:pt-32">
			<Reveal className="mx-auto max-w-6xl">
				<p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
					05 / Contact
				</p>
				<h2 className="mt-4 max-w-4xl font-heading text-4xl leading-tight font-bold tracking-tight text-white md:text-7xl">
					Let&apos;s build something for your floor.
				</h2>
				<p className="mt-6 max-w-2xl text-lg text-white/70">
					Need a custom MES, a machine-data dashboard, or software that finally
					replaces the spreadsheet? Get in touch.
				</p>
				<div className="mt-10 flex flex-wrap gap-3">
					<a
						href={`mailto:${profile.links.email}`}
						className={buttonVariants({ size: "lg" })}
					>
						<Mail data-icon="inline-start" /> Email me
					</a>
					<a
						href={profile.links.linkedin}
						target="_blank"
						rel="noopener noreferrer"
						className={outline}
					>
						LinkedIn <ArrowUpRight data-icon="inline-end" />
					</a>
					<a
						href={profile.links.github}
						target="_blank"
						rel="noopener noreferrer"
						className={outline}
					>
						GitHub <ArrowUpRight data-icon="inline-end" />
					</a>
				</div>
			</Reveal>

			<footer className="mx-auto mt-32 flex max-w-6xl flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs tracking-widest text-white/40 uppercase sm:flex-row">
				<span>
					© <Year /> {profile.name}
				</span>
				<span>
					{profile.tagline} · {profile.location}
				</span>
			</footer>
		</section>
	);
}
