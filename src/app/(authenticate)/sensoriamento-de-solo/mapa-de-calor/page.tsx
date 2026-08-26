'use client'

import dynamic from 'next/dynamic'
import type { ReactNode } from 'react'
import { GrapeLoader } from '$/components/ui/GrapeLoading'

const MapFrame = dynamic(() => import('$/components/MapFrame').then((mod) => mod.MapFrame), {
	ssr: false,
	loading: () => (
		<div className='w-full h-full flex justify-center items-center bg-slate-100 animate-pulse'>
			<GrapeLoader />
		</div>
	),
})

export default function Heatmap(): ReactNode {
	return (
		<div className={'w-full h-full p-7.5 bg-foreground-50'}>
			<MapFrame />
		</div>
	)
}
