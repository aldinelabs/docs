import { cn } from 'cn';
import type { LucideIcon } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface Option<T extends string> {
	value: T;
	label: string;
	icon: LucideIcon;
	/** The name for assistive technology, where it says more than the label. */
	name?: string;
	/** Classes that mark the choice from the page's own attributes, before React knows it. */
	chosen: string;
}

interface Props<T extends string> {
	label: string;
	options: Option<T>[];
	value: T | undefined;
	onChange(value: T): void;
}

/** One of a few icons. Shown only where scripts run. */
export function ChoiceToggle<T extends string>({ label, options, value, onChange }: Props<T>) {
	return (
		<ToggleGroup
			type="single"
			spacing={0}
			aria-label={label}
			value={value ?? ''}
			onValueChange={(next) => next && onChange(next as T)}
			className="hidden h-8 shrink-0 rounded-full bg-muted p-0.5 text-muted-foreground in-[.js]:inline-flex"
		>
			{options.map(({ value, label, icon: Icon, name = label, chosen }) => (
				<ToggleGroupItem
					key={value}
					value={value}
					aria-label={name}
					title={label}
					className={cn(
						'size-7 min-w-0 rounded-full! px-0! data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-sm dark:data-[state=on]:bg-input/50',
						chosen,
					)}
				>
					<Icon className="size-3.5" aria-hidden="true" />
				</ToggleGroupItem>
			))}
		</ToggleGroup>
	);
}
