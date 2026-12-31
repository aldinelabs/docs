import { cn } from 'cn';
import { ArrowLeftIcon, ArrowRightIcon, PencilIcon } from 'lucide-react';
import { Fragment } from 'react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { EDIT_URL } from '@/consts';
import { t, type Locale } from '@/i18n';

interface Link {
	title: string;
	href: string;
}

/** What the page is in: its product, and its group. */
export function Trail({ links }: { links: Link[] }) {
	return (
		<Breadcrumb className="mb-5">
			<BreadcrumbList className="gap-1.5 sm:gap-1.5">
				{links.map(({ title, href }, index) => (
					<Fragment key={href}>
						{index > 0 && <BreadcrumbSeparator />}
						<BreadcrumbItem>
							<BreadcrumbLink href={href}>{title}</BreadcrumbLink>
						</BreadcrumbItem>
					</Fragment>
				))}
			</BreadcrumbList>
		</Breadcrumb>
	);
}

/** The page before or after this one. One behind a flag comes with the page that is there instead while the flag is off. */
export interface Neighbour extends Link {
	flag?: string;
	instead?: Link;
}

type Marks = { 'data-flag'?: string; 'data-flag-closed'?: string };

function Neighbor({ label, page, next = false, ...marks }: { label: string; page: Link; next?: boolean } & Marks) {
	const Arrow = next ? ArrowRightIcon : ArrowLeftIcon;
	return (
		<a
			{...marks}
			href={page.href}
			className={cn(
				'group flex flex-col gap-1 rounded-card bg-secondary p-5 transition-colors outline-none hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] focus-visible:ring-3 focus-visible:ring-ring/30',
				next && 'items-end text-right sm:col-start-2',
			)}
		>
			<span className={cn('flex items-center gap-1.5 text-sm text-muted-foreground', next && 'flex-row-reverse')}>
				<Arrow className={cn('size-3.5 transition-transform', next ? 'group-hover:translate-x-0.5' : 'group-hover:-translate-x-0.5')} aria-hidden="true" />
				{label}
			</span>
			<span className="font-medium">{page.title}</span>
		</a>
	);
}

function Either({ label, page, next }: { label: string; page: Neighbour; next?: boolean }) {
	return (
		<>
			<Neighbor label={label} page={page} next={next} data-flag={page.flag} />
			{page.instead && <Neighbor label={label} page={page.instead} next={next} data-flag-closed={page.flag} />}
		</>
	);
}

export function PageFooter({ locale, source, previous, next }: { locale: Locale; source: string; previous?: Neighbour; next?: Neighbour }) {
	const text = t(locale);
	return (
		<footer className="mt-16">
			<Button variant="ghost" asChild className="-ml-3 text-muted-foreground">
				<a href={`${EDIT_URL}/${source}`} target="_blank" rel="noopener">
					<PencilIcon className="size-3.5" aria-hidden="true" />
					{text.edit}
				</a>
			</Button>
			{(previous || next) && (
				<nav aria-label={text.pagination} className="mt-4 grid gap-3 border-t pt-8 sm:grid-cols-2">
					{previous && <Either label={text.previous} page={previous} />}
					{next && <Either label={text.next} page={next} next />}
				</nav>
			)}
		</footer>
	);
}
