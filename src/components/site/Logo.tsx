import { cn } from 'cn';
import { BRAND } from '@/consts';

export function Logo({ className }: { className?: string }) {
	return (
		<span className={cn('flex h-6', className)}>
			<img src={BRAND.logoOnLight} alt="Aldine" className="h-full w-auto dark:hidden" width="122" height="40" />
			<img src={BRAND.logoOnDark} alt="Aldine" className="hidden h-full w-auto dark:block" width="122" height="40" />
		</span>
	);
}
