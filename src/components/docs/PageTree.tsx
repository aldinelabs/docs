import { cn } from 'cn';
import type { NavPage } from '@/lib/nav';

const link =
	'block rounded-2xl px-3 py-1.5 text-sm leading-5 transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground dark:hover:not-aria-[current=page]:bg-muted/50';

/** The pages of a product: single pages, and groups with their pages under them. */
export function PageTree({ pages }: { pages: NavPage[] }) {
	return (
		<ul className="flex flex-col gap-4">
			{pages.map((page) => (
				<li key={page.href} data-flag={page.flag}>
					<a href={page.href} aria-current={page.current ? 'page' : undefined} className={cn(link, 'font-medium')}>
						{page.title}
					</a>
					{page.children.length > 0 && (
						<ul className="mt-0.5 flex flex-col gap-0.5">
							{page.children.map((child) => (
								<li key={child.href} data-flag={child.flag}>
									<a href={child.href} aria-current={child.current ? 'page' : undefined} className={cn(link, 'text-muted-foreground')}>
										{child.title}
									</a>
								</li>
							))}
						</ul>
					)}
				</li>
			))}
		</ul>
	);
}
