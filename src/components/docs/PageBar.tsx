import { cn } from 'cn';
import { ListTreeIcon, PanelLeftIcon } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { t, type Locale } from '@/i18n';
import type { NavPage } from '@/lib/nav';
import { container } from '@/lib/ui';
import { PageTree } from './PageTree';
import { Toc, type Heading } from './Toc';

interface Props {
	locale: Locale;
	/** Name of the documentation, e.g. "Pine documentation". */
	name: string;
	pages: NavPage[];
	headings: Heading[];
	/** The flag this page is behind, and so its sections. */
	flag?: string;
}

function Panel({ side, title, description, trigger, closeLabel, children }: { side: 'left' | 'right'; title: string; description: string; trigger: ReactNode; closeLabel: string; children(close: () => void): ReactNode }) {
	const [open, setOpen] = useState(false);
	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger asChild>{trigger}</SheetTrigger>
			<SheetContent side={side} closeLabel={closeLabel} onCloseAutoFocus={(event) => event.preventDefault()}>
				<SheetHeader className="pb-3">
					<SheetTitle>{title}</SheetTitle>
					<SheetDescription className="sr-only">{description}</SheetDescription>
				</SheetHeader>
				<div className="flex-1 overflow-y-auto overscroll-contain px-3 pb-8">{children(() => setOpen(false))}</div>
			</SheetContent>
		</Sheet>
	);
}

/** Under the header where there is no room for the columns beside the text: the pages, and the sections of this one. */
export function PageBar({ locale, name, pages, headings, flag }: Props) {
	const text = t(locale);
	return (
		<div data-page-bar className={cn(container, 'flex h-10 items-center justify-between gap-4 pb-1 lg:hidden')}>
			<Panel
				side="left"
				title={name}
				description={text.contents}
				closeLabel={text.close}
				trigger={
					<Button variant="secondary">
						<PanelLeftIcon aria-hidden="true" />
						{text.contents}
					</Button>
				}
			>
				{() => (
					<nav aria-label={text.contents}>
						<PageTree pages={pages} />
					</nav>
				)}
			</Panel>
			{headings.length > 0 && (
				<Panel
					side="right"
					title={text.onThisPage}
					description={text.onThisPage}
					closeLabel={text.close}
					trigger={
						<Button variant="ghost" className="text-muted-foreground" data-flag={flag}>
							<ListTreeIcon aria-hidden="true" />
							{text.onThisPage}
						</Button>
					}
				>
					{(close) => <Toc headings={headings} onFollow={close} className="mx-3" />}
				</Panel>
			)}
		</div>
	);
}
