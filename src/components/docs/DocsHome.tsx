import { cn } from 'cn';
import { ArrowRightIcon, SearchIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { t, type Locale } from '@/i18n';
import { container } from '@/lib/ui';

interface Entry {
	title: string;
	description: string;
	href: string;
	/** Listed only while this flag is on. */
	flag?: string;
}

/** Opens the header's search (see Header). */
function SearchButton({ locale, className }: { locale: Locale; className?: string }) {
	return (
		<Button data-search variant="secondary" className={cn('h-11 w-full max-w-md justify-start gap-2.5 rounded-full px-4 text-base font-normal text-muted-foreground', className)}>
			<SearchIcon aria-hidden="true" />
			{t(locale).search}
		</Button>
	);
}

export interface ProductSummary extends Entry {
	sections: Entry[];
}

/** The first page of the site: what there is documentation for, and where each begins. */
export function DocsHome({ locale, products }: { locale: Locale; products: ProductSummary[] }) {
	const text = t(locale);
	return (
		<div className={cn(container, 'pt-16 md:pt-28')}>
			<h1 className="text-4xl font-medium tracking-[-0.03em] md:text-6xl">{text.documentation}</h1>
			<p className="mt-6 max-w-[34rem] text-xl">{text.siteDescription}</p>
			<SearchButton locale={locale} className="mt-8" />
			{products.map((product) => (
				<section key={product.href} aria-labelledby={`product-${product.title}`} className="mt-20 border-t pt-10 md:mt-28">
					<div className="flex items-start justify-between gap-6">
						<div>
							<h2 id={`product-${product.title}`} className="text-2xl font-medium tracking-[-0.02em]">
								{product.title}
							</h2>
							<p className="mt-2 max-w-[34rem] text-muted-foreground">{product.description}</p>
						</div>
						<Button variant="ghost" asChild className="-mr-3">
							<a href={product.href}>
								{text.viewAll}
								<ArrowRightIcon className="size-3.5" aria-hidden="true" />
							</a>
						</Button>
					</div>
					<ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{product.sections.map(({ title, description, href }) => (
							<li key={href}>
								<a
									href={href}
									className="flex h-full sm:min-h-40 flex-col justify-between gap-6 rounded-card bg-secondary p-6 transition-colors outline-none hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] focus-visible:ring-3 focus-visible:ring-ring/30"
								>
									<h3 className="text-lg font-medium tracking-[-0.01em]">{title}</h3>
									<p className="text-sm text-muted-foreground">{description}</p>
								</a>
							</li>
						))}
					</ul>
				</section>
			))}
		</div>
	);
}

interface Section extends Entry {
	/** For the section's address on this page. */
	id: string;
	/** A group's pages. */
	pages: Entry[];
	/** For a page of its own, what is on it. */
	headings: Omit<Entry, 'description'>[];
}

const item = 'flex h-full flex-col gap-1 rounded-2xl px-4 py-3 transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/30';

/** Every page of a product, under the groups they are in. */
export function ProductIndex({ locale, name, description, sections }: { locale: Locale; name: string; description: string; sections: Section[] }) {
	const text = t(locale);
	return (
		<div className={cn(container, 'pt-16 md:pt-28')}>
			<h1 className="text-4xl font-medium tracking-[-0.03em] md:text-6xl">{name}</h1>
			<p className="mt-6 max-w-[34rem] text-xl">{description}</p>
			<div className="mt-8 flex flex-wrap items-center gap-3">
				{sections[0] && (
					<Button size="lg" asChild>
						<a href={sections[0].href}>
							{text.startHere}
							<ArrowRightIcon className="size-3.5" aria-hidden="true" />
						</a>
					</Button>
				)}
				<Button data-search variant="secondary" size="lg">
					<SearchIcon className="size-3.5" aria-hidden="true" />
					{text.search}
				</Button>
			</div>
			<div className="mt-20 flex flex-col gap-14 md:mt-28">
				{sections.map(({ id, title, description, href, pages, headings }) => (
					<section key={id} aria-labelledby={`group-${id}`} className="grid gap-x-12 gap-y-8 border-t pt-10 md:grid-cols-[1fr_2fr]">
						<div>
							<h2 id={`group-${id}`} className="scroll-mt-24 text-xl font-medium tracking-[-0.01em]">
								<a href={href} className="decoration-1 underline-offset-4 hover:underline">
									{title}
								</a>
							</h2>
							<p className="mt-2 max-w-[24rem] text-sm text-muted-foreground">{description}</p>
						</div>
						<ul className={cn('-mx-4 grid content-start gap-x-1 sm:grid-cols-2', pages.length > 0 ? '-my-3' : '-my-1')}>
							{pages.map((page) => (
								<li key={page.href} data-flag={page.flag}>
									<a href={page.href} className={item}>
										<span className="font-medium">{page.title}</span>
										<span className="text-sm text-muted-foreground">{page.description}</span>
									</a>
								</li>
							))}
							{pages.length === 0 &&
								headings.map((heading) => (
									<li key={heading.href}>
										<a href={heading.href} className={cn(item, 'py-2 text-sm text-muted-foreground hover:text-foreground')}>
											{heading.title}
										</a>
									</li>
								))}
						</ul>
					</section>
				))}
			</div>
		</div>
	);
}
