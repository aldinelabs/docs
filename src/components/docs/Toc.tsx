import { cn } from 'cn';
import { useEffect, useState } from 'react';

export interface Heading {
	depth: number;
	slug: string;
	text: string;
}

/** The heading that the reader is at: the last one that has passed the header. */
function useReading(headings: Heading[]) {
	const [reading, setReading] = useState<string>();

	useEffect(() => {
		const elements = headings.map(({ slug }) => document.getElementById(slug)).filter((element) => element !== null);
		let frame = 0;
		const update = () => {
			frame = 0;
			const page = document.documentElement;
			const atEnd = page.scrollTop > 0 && page.scrollTop + window.innerHeight >= page.scrollHeight - 2;
			const passed = atEnd ? elements : elements.filter((element) => element.getBoundingClientRect().top < 140);
			setReading(passed.at(-1)?.id);
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
		};
	}, [headings]);

	return reading;
}

/** The sections of the page being read. */
export function Toc({ headings, onFollow, className }: { headings: Heading[]; onFollow?(): void; className?: string }) {
	const reading = useReading(headings);
	return (
		<ul className={cn('flex flex-col border-l text-sm leading-5', className)}>
			{headings.map(({ depth, slug, text }) => (
				<li key={slug}>
					<a
						href={`#${slug}`}
						onClick={onFollow}
						aria-current={slug === reading ? 'location' : undefined}
						className={cn(
							'-ml-px block border-l border-transparent py-1 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground focus-visible:underline aria-[current]:border-foreground aria-[current]:text-foreground',
							depth > 2 ? 'pl-7' : 'pl-4',
						)}
					>
						{text}
					</a>
				</li>
			))}
		</ul>
	);
}
