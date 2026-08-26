import type { ReactNode } from 'react'

export function LegendBox({
	color,
	value,
	nextColor,
}: Readonly<{
	color: number[]
	value: number
	nextColor?: number[]
}>): ReactNode {
	const bgColor = `linear-gradient(to top, rgba(${color[0]},${color[1]},${
		color[2]
	},${color[3] ?? 1}), rgba(${(nextColor ?? color)[0]},${
		(nextColor ?? color)[1]
	},${(nextColor ?? color)[2]},${(nextColor ?? color)[3] ?? 1}))`
	return (
		<div className={'relative w-4 h-4 group'} style={{ background: bgColor }}>
			{value >= 0 && (
				<div className='absolute group-hover:visible invisible'>
					<div className='relative size-10 rounded border shadow-2xl flex justify-center items-center -right-6 bg-white'>
						{value}
						<div
							className={
								'absolute right-10 size-0 border-t-8 border-r-8 border-b-8 border-t-transparent border-b-transparent border-r-black'
							}
						/>
					</div>
				</div>
			)}
		</div>
	)
}
