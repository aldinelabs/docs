import { cn } from 'cn';
import { MailIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { CONTACT, ICP, MAIN_URL, OCTAVO_SITE_URL, ORG_NAME } from '@/consts';
import { localize, t, type Locale } from '@/i18n';
import { container } from '@/lib/ui';
import { products } from '@/products';
import { Logo } from './Logo';

const link = 'text-muted-foreground transition-colors hover:text-foreground';

const GitHubIcon = () => (
	<svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
		<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
	</svg>
);

const XIcon = () => (
	<svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
		<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
	</svg>
);

const contacts = [
	{ href: CONTACT.github, label: 'aldinelabs', name: 'GitHub', icon: <GitHubIcon />, external: true },
	{ href: CONTACT.x, label: '@aldinelabs', name: 'X', icon: <XIcon />, external: true },
	{ href: `mailto:${CONTACT.email}`, label: CONTACT.email, name: 'Email', icon: <MailIcon className="size-4" aria-hidden="true" />, external: false },
];

/** `children` is the theme switch, which the page hydrates. */
export function Footer({ locale, children }: { locale: Locale; children?: ReactNode }) {
	const text = t(locale);
	const main = (path: string) => MAIN_URL + localize(path, locale);
	const columns = [
		{
			title: text.docs,
			links: Object.entries(products).map(([id, { name }]) => ({ href: localize(`/${id}/`, locale), label: name })),
		},
		{
			title: text.products,
			links: [
				{ href: main('/trutina/'), label: 'Trutina' },
				{ href: main('/pine/'), label: 'Pine' },
				{ href: OCTAVO_SITE_URL + localize('/octavo/', locale), label: 'Octavo' },
			],
		},
		{
			title: text.company,
			links: [
				{ href: main('/'), label: text.aldine },
				{ href: main('/journal/'), label: text.journal },
				{ href: '/sitemap-index.xml', label: text.sitemap },
			],
		},
	];
	return (
		<footer className="mt-32 border-t">
			<div className={cn(container, 'grid gap-10 py-12 sm:grid-cols-[1fr_auto]')}>
				<div className="flex flex-col items-start gap-6">
					<a href={main('/')} aria-label={text.home} className="flex rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/30">
						<Logo className="h-7" />
					</a>
					<ul aria-label={text.contact} className="flex flex-col gap-2 text-sm">
						{contacts.map(({ href, label, name, icon, external }) => (
							<li key={name}>
								<a href={href} aria-label={`${name}: ${label}`} className={cn('inline-flex items-center gap-2', link)} {...(external && { target: '_blank', rel: 'noopener' })}>
									{icon}
									{label}
								</a>
							</li>
						))}
					</ul>
				</div>
				<div className="grid grid-cols-2 gap-x-16 gap-y-10 sm:grid-cols-3">
					{columns.map(({ title, links }) => (
						<div key={title} className="flex flex-col gap-3 text-sm">
							<p className="font-medium">{title}</p>
							<ul className="flex flex-col gap-2">
								{links.map(({ href, label }) => (
									<li key={href}>
										<a href={href} className={link}>
											{label}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
			<div className={cn(container, 'flex items-center justify-between gap-4 pb-10 text-sm text-muted-foreground')}>
				<p className="flex flex-wrap gap-x-4 gap-y-1">
					<span>
						© {new Date().getFullYear()} {ORG_NAME}
					</span>
					<a href={ICP.href} target="_blank" rel="noopener" className="transition-colors hover:text-foreground">
						{ICP.number}
					</a>
				</p>
				{children}
			</div>
		</footer>
	);
}
