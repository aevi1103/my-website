import { profile } from "@/data/profile";

const links = [
	{ href: "#work", label: "Work" },
	{ href: "#solutions", label: "Solutions" },
	{ href: "#stack", label: "Stack" },
	{ href: "#hobbies", label: "Hobbies" },
	{ href: "#contact", label: "Contact" },
];

export default function Nav() {
	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-md">
			<nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
				<a
					href="#top"
					className="font-heading text-sm font-semibold tracking-wider text-white uppercase"
				>
					{profile.name}
				</a>
				<ul className="flex items-center gap-5 text-xs tracking-widest text-white/70 uppercase sm:gap-8">
					{links.map((l) => (
						<li
							key={l.href}
							className={l.href === "#contact" ? "" : "hidden sm:block"}
						>
							<a href={l.href} className="transition-colors hover:text-primary">
								{l.label}
							</a>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
}
