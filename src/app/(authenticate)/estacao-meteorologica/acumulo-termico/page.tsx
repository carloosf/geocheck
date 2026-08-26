'use client'

//#region Imports

import { LucideListFilter } from 'lucide-react'
import Link from 'next/link'
import { Activity, type ReactNode, useCallback, useEffect, useState } from 'react'
import { DateInput } from '$/components/MeteorologicStation/ThermalAccumulation/DateInput'
import { DegreeDayECharts } from '$/components/MeteorologicStation/ThermalAccumulation/DegreeDayPlot'
import { EvapoECharts } from '$/components/MeteorologicStation/ThermalAccumulation/EvapotranspirationPlot'
import { ButtonStandard } from '$/components/ui/Button/Standard'
import { GrapeLoader } from '$/components/ui/GrapeLoading'
import { Toast } from '$/components/ui/Toast'
import { useAgroSeries } from '$/hooks/useAgroSeries'
import { useCounter } from '$/hooks/useCounter'
import { useGetEvapotranspirationData } from '$/hooks/useGetEvapotranspirationData'
import { useSyncedChartRanges } from '$/hooks/useSyncedChartRanges'
import type { ChartMeasurement } from '$/interfaces/plotter'

//#endregion

export default function ThermalAccumulationPage(): ReactNode {
	//#region Hooks

	const [startDate, setStartDate] = useState<string>('')
	const [endDate, setEndDate] = useState<string>('')
	const getEvapotranspirationData = useGetEvapotranspirationData()
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter()
	const [loading, setLoading] = useState<boolean>(true)
	const { agroSeries } = useAgroSeries()
	const [evapoPlotReady, setEvapoPlotReady] = useState<boolean>(false)
	const [gdPlotReady, setGdPlotReady] = useState<boolean>(false)

	const getMeasurementX = useCallback((m: ChartMeasurement) => new Date(m.timestamp).getTime(), [])

	const { xRange, onRangeChange, resetX } = useSyncedChartRanges({
		getX: getMeasurementX,
		data: agroSeries,
	})

	useEffect(() => {
		setLoading(true)
		getEvapotranspirationData({})
			.then((response) => {
				if (!response.ok) {
					setCount(1800)
					setRequestOk(response.ok)
					setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
				}
			})
			.finally(() => {
				setLoading(false)
			})
	}, [getEvapotranspirationData, setCount])

	const handleFilters = useCallback(() => {
		setLoading(true)
		getEvapotranspirationData({ endDate, startDate })
			.then((response) => {
				if (!response.ok) {
					setCount(1800)
					setRequestOk(response.ok)
					setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
				}
			})
			.finally(() => setLoading(false))
	}, [endDate, startDate, getEvapotranspirationData, setCount])

	//#endregion

	//#region Render
	return (
		<div className='w-full min-h-[calc(100%-100px)] outline-none flex flex-col gap-2 p-4 overflow-auto'>
			<div className='w-full flex flex-row justify-between border-b border-gray-300'>
				<div className='w-2/5 flex flex-col p-4 items-start'>
					<p>Período</p>
					<div className='flex flex-row border border-gray-300 rounded-lg bg-gray-200'>
						<DateInput value={startDate} onChange={setStartDate} />
						<DateInput value={endDate} onChange={setEndDate} />
					</div>
				</div>
				<div className='w-1/5 flex flex-col p-4 justify-end'>
					<ButtonStandard onClick={handleFilters} disabled={loading}>
						<LucideListFilter /> Aplicar Filtros
					</ButtonStandard>
				</div>
			</div>
			<div className='size-auto flex flex-col justify-center items-center gap-2'>
				{loading || !evapoPlotReady || !gdPlotReady ? (
					<div className='w-full h-120 flex justify-center items-center'>
						<GrapeLoader />
					</div>
				) : null}
				<Toast
					requestOk={requestOk}
					requestConfirmation={requestConfirmation}
					setRequestOk={setRequestOk}
					count={count}
					setCount={setCount}
				/>
				<Activity mode={loading ? 'hidden' : 'visible'}>
					<DegreeDayECharts
						xRange={xRange}
						visibleData={agroSeries}
						ready={gdPlotReady}
						setReady={setGdPlotReady}
						onRangeChange={onRangeChange}
						resetX={resetX}
					/>
					<EvapoECharts
						xRange={xRange}
						visibleData={agroSeries}
						ready={evapoPlotReady}
						setReady={setEvapoPlotReady}
						onRangeChange={onRangeChange}
						resetX={resetX}
					/>
				</Activity>
			</div>
			<p className='self-center text-foreground-600 font-semibold'>
				Dados meteorológicos fornecidos por{' '}
				<Link
					href={'https://open-meteo.com'}
					className='underline'
					target='_blank'
					rel='noopener noreferrer'
				>
					OpenMeteo
				</Link>
			</p>
		</div>
	)
}
//#endregion
