import { tw } from './tw'

export function CardHeader({ title, subtitle }: Readonly<{ title: string; subtitle: string }>) {
	return (
		<div id='header' className={tw.header}>
			<h2 className={tw.headerTitle}>{title}</h2>
			<h3 className={tw.headerSubtitle}>{subtitle}</h3>
		</div>
	)
}
