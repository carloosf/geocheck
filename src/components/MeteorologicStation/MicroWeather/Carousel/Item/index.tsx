import { LucideArrowDown, LucideArrowUp, type LucideIcon } from 'lucide-react'
import { tw } from './tw'

type CarouselItemProps = {
	Icon: LucideIcon
	title: string
	value: number
	unit?: string
	variation: number
	color: string
}

export function CarouselItem({
	Icon,
	title,
	value,
	unit,
	variation,
	color,
}: Readonly<CarouselItemProps>) {
	const variationPositive = variation > 0
	return (
		<div className={tw.cardContainer}>
			<div className={tw.iconContainer} style={{ backgroundColor: `${color}40` }}>
				<Icon style={{ color: color }} />
			</div>
			<div className={tw.infoContainer}>
				<p className='text-sm font-semibold leading-3'>{title}</p>
				<p className='flex'>
					{`${value} ${unit}`}
					{variation ? (
						<span className={tw.variationContainer}>
							{variationPositive ? (
								<LucideArrowUp className={`${tw.variationIcon} text-green-400`} />
							) : (
								<LucideArrowDown className={`${tw.variationIcon} text-red-400`} />
							)}
							{variation}
						</span>
					) : null}
				</p>
			</div>
		</div>
	)
}
