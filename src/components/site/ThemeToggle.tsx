import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { t, type Locale } from '@/i18n';
import { ChoiceToggle } from './ChoiceToggle';

export function ThemeToggle({ locale }: { locale: Locale }) {
	const text = t(locale);
	const [theme, setTheme] = useTheme();
	return (
		<ChoiceToggle
			label={text.theme}
			value={theme}
			onChange={setTheme}
			options={[
				{
					value: 'light',
					label: text.light,
					name: text.themeLabel(text.light),
					icon: SunIcon,
					chosen: '[html[data-theme=light]_&]:bg-card [html[data-theme=light]_&]:text-foreground [html[data-theme=light]_&]:shadow-sm',
				},
				{
					value: 'system',
					label: text.system,
					name: text.themeLabel(text.system),
					icon: MonitorIcon,
					chosen:
						'[html[data-theme=system]_&]:bg-card [html[data-theme=system]_&]:text-foreground [html[data-theme=system]_&]:shadow-sm dark:[html[data-theme=system]_&]:bg-input/50',
				},
				{
					value: 'dark',
					label: text.dark,
					name: text.themeLabel(text.dark),
					icon: MoonIcon,
					chosen: '[html[data-theme=dark]_&]:bg-input/50 [html[data-theme=dark]_&]:text-foreground [html[data-theme=dark]_&]:shadow-sm',
				},
			]}
		/>
	);
}
