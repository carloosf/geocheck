'use client'

import { type ReactNode, useEffect, useState } from 'react'
import { Carousel } from '$/components/MeteorologicStation/MicroWeather/Carousel'
import { Dashboard } from '$/components/ui/Dashboard'
import { GrapeLoader } from '$/components/ui/GrapeLoading'
import { Toast } from '$/components/ui/Toast'
import { microclimateMetadata } from '$/constants/echarts'
import { useCounter } from '$/hooks/useCounter'
import { useMicroclimateData } from '$/hooks/useMicroclimateData'
import type { PlotterAccessors } from '$/interfaces/plotter'
import { tw } from './tw'

const microClimateGraphsProps = Object.entries(microclimateMetadata) as [
	PlotterAccessors,
	{
		title: string
		color: string
		unit: string
	},
][]

export default function MicroclimatePage(): ReactNode {
	const { data: measurementsMicroclimate = [], isError, isFetching } = useMicroclimateData()

	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter(0)

	useEffect(() => {
		if (isError) {
			setCount(1800)
			setRequestOk(false)
			setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
		}
	}, [isError, setCount])

	return (
		<>
			{isFetching ? (
				<div id='loader' className={tw.loader}>
					<GrapeLoader />
				</div>
			) : null}
			<div className={`${isFetching ? 'invisible h-0' : 'size-full'}  overflow-auto`}>
				<div id='container' className={tw.container}>
					<div className='w-full flex justify-center min-w-0'>
						<Carousel />
					</div>
					<Dashboard
						measurements={measurementsMicroclimate}
						graphProps={microClimateGraphsProps}
						className={tw.dashboard}
					/>
					<Toast
						requestOk={requestOk}
						requestConfirmation={requestConfirmation}
						setRequestOk={setRequestOk}
						count={count}
						setCount={setCount}
					/>
				</div>
			</div>
		</>
	)
}
