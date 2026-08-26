import type { ReactNode } from 'react'
import { DatasheetSkeleton } from './Datasheet/skeleton'
import { tw } from './tw'

export function PageSkeleton(): ReactNode {
	return (
		<div className={tw.page}>
			<h3 className={`${tw.title} animate-pulse`}>{'Sensor'}</h3>
			<div className='flex flex-row justify-between'>
				<p className='animate-pulse'>
					<strong className={tw.stats}>Status:</strong>
					{' - '}
				</p>
				<p className='animate-pulse'>
					<strong className={tw.stats}>Nível de bateria:</strong>
					{' - %'}
				</p>
				<p className='animate-pulse'>
					<strong className={tw.stats}>Última medição:</strong>
					{'dd/MM/yyyy - HH:mm'}
				</p>
			</div>
			<div className='h-full'>
				<div className={tw.tabsContainer}>
					<div className={tw.tabsPage}>
						<DatasheetSkeleton />
					</div>
				</div>
			</div>
		</div>
	)
}
