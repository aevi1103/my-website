export default function SectionHeading({
	index,
	label,
	title,
}: {
	index: string;
	label: string;
	title: string;
}) {
	return (
		<div className="mb-12 md:mb-16">
			<p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
				{index} / {label}
			</p>
			<h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white md:text-5xl">
				{title}
			</h2>
		</div>
	);
}
