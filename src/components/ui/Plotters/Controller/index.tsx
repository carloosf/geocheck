import { LucideChevronLeft, LucideChevronRight } from 'lucide-react'
import { type Dispatch, type SetStateAction, useEffect, useState } from 'react'
import type { Accessors, Measurement } from '$/interfaces/responses/measurements'
import { formatFromIso, getDate } from '$/utils/date'

export function PlotterController({
	visibleData,
	accessor,
	setAngle,
}: {
	visibleData: Measurement[]
	accessor: Accessors<Measurement>
	setAngle: Dispatch<SetStateAction<number>>
}) {
	const [date, setDate] = useState<string | null>(null)
	const [time, setTime] = useState<string | null>(null)
	const [measurementsOfDay, setMeasurementsOfDay] = useState<
		(Partial<Measurement> & { timestamp: Date })[]
	>([])
	const [control, setControl] = useState(1)
	const measurementIndex = measurementsOfDay.length - control

	useEffect(() => {
		setDate(
			formatFromIso(visibleData[visibleData.length - 1]?.timestamp ?? Date.now(), 'yyyy-MM-dd'),
		)
	}, [visibleData])

	useEffect(() => {
		setTime(formatFromIso(measurementsOfDay[measurementIndex]?.timestamp ?? Date.now(), 'HH:mm'))
	}, [measurementsOfDay, measurementIndex])

	useEffect(() => {
		const measurementsOfDay = visibleData.filter((measurement) =>
			measurement.timestamp.toString().includes(getDate(date) ?? '---'),
		)
		setMeasurementsOfDay(measurementsOfDay)
	}, [date, visibleData])

	useEffect(() => {
		setAngle(Number(measurementsOfDay[measurementIndex]?.[accessor] ?? 0))
	}, [setAngle, accessor, measurementsOfDay, measurementIndex])

	return (
		<div className='absolute bottom-4 left-1/2 -translate-x-1/2 p-1 flex items-center gap-4'>
			<input
				type='date'
				name='date'
				id='date'
				value={date ?? ''}
				onChange={(e) => {
					setDate(e.target.value)
					setControl(1)
				}}
			/>
			<button
				type='button'
				className='text-2xl disabled:text-foreground-500'
				disabled={control === measurementsOfDay.length}
				onClick={() =>
					setControl((prev) => {
						const newControlValue = prev + 1
						if (newControlValue - measurementsOfDay.length >= 0) {
							return measurementsOfDay.length
						}
						return newControlValue
					})
				}
			>
				<LucideChevronLeft />
			</button>
			<p className='text-nowrap'>{time !== 'Invalid DateTime' ? time : 'Sem Registros'}</p>
			<button
				type='button'
				className='text-2xl disabled:text-foreground-500'
				disabled={control === 1}
				onClick={() =>
					setControl((prev) => {
						const newControlValue = prev - 1
						if (newControlValue === 0) {
							return 1
						}
						return newControlValue
					})
				}
			>
				<LucideChevronRight />
			</button>
		</div>
	)
}
