import type { ReactNode } from 'react'
import { GrapeLoader } from '$/components/ui/GrapeLoading'

export function DatasheetSkeleton(): ReactNode {
	return (
		<div
			className='w-full h-full flex justify-center items-center animate-pulse relative'
			id='DatasheetSkeleton'
		>
			<GrapeLoader />
		</div>
	)
}
