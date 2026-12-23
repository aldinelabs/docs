/**
 * Copyright (c) 2026 David Haz, MIT + Commons Clause: see src/components/react-bits/LICENSE.md.
 *
 * A menu whose links pop up as bubbles, one after another. Adapted from React Bits' BubbleMenu (https://reactbits.dev):
 * the big, tilted, touching bubbles of its wide layout, laid like bricks in rows of one and two for a phone, with CSS animations instead of GSAP and Radix's dialog
 * for focus and Escape. The animations are in global.css.
 */
import { cn } from 'cn';
import { Dialog } from 'radix-ui';
import { useEffect, useState, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from 'react';

export interface BubbleMenuItem extends AnchorHTMLAttributes<HTMLAnchorElement> {
	key: string;
	children: ReactNode;
}

interface Props {
	/** Names the button and the menu. */
	label: string;
	items: BubbleMenuItem[];
	/** For the button; the menu itself covers the screen. */
	className?: string;
}

/** The original's tilts in degrees, and its colors, which show while a bubble is pressed. */
const looks = [
	[-8, '#3b82f6'],
	[8, '#10b981'],
	[8, '#f59e0b'],
	[8, '#ef4444'],
	[-8, '#8b5cf6'],
] as const;

/** Uneven extra seconds, so that the bubbles do not pop up like clockwork. */
const jitter = [0.03, 0, 0.05, 0.01, 0.04];

const line = 'block h-0.5 w-4.5 rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none';

/*! React Bits (https://reactbits.dev), Copyright (c) 2026 David Haz, MIT + Commons Clause: https://aldine.cn/licenses/react-bits.txt */
export function BubbleMenu({ label, items, className }: Props) {
	const [open, setOpen] = useState(false);

	// The menu covers the page, so the page stays where it is. A wider window has the links in the header instead.
	useEffect(() => {
		if (!open) return;
		const root = document.documentElement;
		const wide = matchMedia('(min-width: 48rem)');
		const close = () => setOpen(false);
		root.style.overflow = 'hidden';
		wide.addEventListener('change', close);
		return () => {
			root.style.overflow = '';
			wide.removeEventListener('change', close);
		};
	}, [open]);

	return (
		<Dialog.Root modal={false} open={open} onOpenChange={setOpen}>
			<Dialog.Trigger
				aria-label={label}
				className={cn(
					'flex size-9 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full transition-[background-color,box-shadow] outline-none focus-visible:ring-3 focus-visible:ring-ring/30 data-open:bg-popover data-open:shadow-[0_4px_16px_rgba(0,0,0,0.12)] dark:data-open:bg-secondary',
					className,
				)}
			>
				<span className={cn(line, open && 'translate-y-1 rotate-45')} />
				<span className={cn(line, open && '-translate-y-1 -rotate-45')} />
			</Dialog.Trigger>
			<Dialog.Content
				aria-describedby={undefined}
				className="bubble-menu fixed inset-0 -z-1 h-dvh overflow-x-hidden overflow-y-auto overscroll-contain bg-border/80 px-3 backdrop-blur-xl outline-none dark:bg-background/70"
				// A link was followed, or the space around the bubbles was pressed.
				onClick={() => setOpen(false)}
			>
				<Dialog.Title className="sr-only">{label}</Dialog.Title>
				<nav aria-label={label} className="flex min-h-full items-center pt-20 pb-10">
					<ul className="mx-auto flex w-full max-w-md flex-wrap gap-y-1">
						{items.map(({ key, children, className: itemClass, ...link }, index) => {
							const [tilt, color] = looks[index % looks.length];
							// Every third bubble has a row to itself, so that each row sits half a bubble off the last.
							const alone = index % 3 === (items.length % 3 === 2 ? 2 : 0);
							return (
								<li key={key} className={cn('flex justify-center', alone ? 'w-full' : 'w-1/2')}>
									<a
										{...link}
										style={{ rotate: `${tilt}deg`, '--pressed': color, '--bubble-delay': `${(index * 0.1 + jitter[index % jitter.length]).toFixed(2)}s` } as CSSProperties}
										className={cn(
											'bubble flex h-20 items-center justify-center rounded-full bg-popover px-4 text-2xl tracking-[-0.02em] text-popover-foreground shadow-[0_4px_14px_rgba(0,0,0,0.10)] outline-none focus-visible:ring-3 focus-visible:ring-ring/30 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground dark:not-aria-[current=page]:bg-secondary',
											'active:bg-(--pressed)! active:text-white!',
											alone ? 'w-1/2' : 'w-full',
											itemClass,
										)}
									>
										<span className="bubble-label flex min-w-0 items-center gap-2">{children}</span>
									</a>
								</li>
							);
						})}
					</ul>
				</nav>
			</Dialog.Content>
		</Dialog.Root>
	);
}
