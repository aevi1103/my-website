import { stack } from "@/data/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-14 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" label="Tech stack" title="Tools of the trade." />
        <Reveal className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map(({ group, items }) => (
            <div key={group} className="bg-black/50 p-6 backdrop-blur-md">
              <p className="font-mono text-xs tracking-[0.25em] text-primary uppercase">{group}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="border border-white/15 bg-white/5 px-3 py-1 text-sm text-white/85">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
