import { ArrowDown, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import WarpText from "@/components/WarpText";
import { profile, summary } from "@/data/profile";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-end px-6 pt-24 pb-16 md:pb-24">
      <div className="mx-auto w-full max-w-6xl">
        <p className="font-mono text-xs tracking-[0.3em] text-white/70 uppercase">
          {profile.role} <span className="text-primary">—</span> {profile.tagline}
        </p>

        <h1 className="sr-only">{summary.headline}</h1>
        <div aria-hidden className="mt-3 -ml-4 max-w-4xl">
          <WarpText
            text={summary.headline.replace(" to ", "\nto ")}
            align="left"
            fontSize="clamp(3rem, 9vw, 6.5rem)"
            fontWeight={700}
            letterSpacing="-0.03em"
            lineHeight={0.95}
            warpStrength={0.06}
            pointerStrength={0.32}
            refraction={0.02}
            chromatic={0.6}
            className="h-36 min-h-0 font-heading text-white sm:h-52 md:h-60"
          />
        </div>

        <div className="mt-4 grid max-w-3xl gap-4 text-base leading-relaxed text-white/80 md:text-lg">
          {summary.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#contact" className={buttonVariants({ size: "lg" })}>
            Let&apos;s talk
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/25 text-white backdrop-blur-sm")}
          >
            LinkedIn <ArrowUpRight data-icon="inline-end" />
          </a>
        </div>
      </div>

      <a
        href="#work"
        aria-label="Scroll to work"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/50 transition-colors hover:text-primary md:block"
      >
        <ArrowDown className="size-5 animate-bounce" />
      </a>
    </section>
  );
}
