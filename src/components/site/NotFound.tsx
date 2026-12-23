import { Button } from '@/components/ui/button';
import { locales, languageTag, localize, t } from '@/i18n';

/** One page answers for every address, so it speaks every language. */
export function NotFound() {
	return (
		<div className="mx-auto flex max-w-xl flex-col items-center px-4 pt-24 text-center md:pt-32">
			<p className="text-sm font-medium text-muted-foreground">404</p>
			{locales.map((locale, index) => {
				const text = t(locale);
				const Title = index === 0 ? 'h1' : 'h2';
				return (
					<section key={locale} lang={languageTag[locale]} className="mt-4 flex flex-col items-center not-first-of-type:mt-14">
						<Title className="text-4xl font-medium tracking-[-0.03em] md:text-5xl">{text.notFound}</Title>
						<p className="mt-4 text-muted-foreground">{text.notFoundHint}</p>
						<Button asChild variant={index === 0 ? 'default' : 'secondary'} className="mt-6">
							<a href={localize('/', locale)}>{text.backHome}</a>
						</Button>
					</section>
				);
			})}
		</div>
	);
}
