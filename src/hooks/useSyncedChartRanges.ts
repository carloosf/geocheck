import { useCallback, useEffect, useMemo, useState } from 'react'
import { DAY } from '$/constants/magicNumbers'
import type { ChartMeasurement, TimeRange } from '$/interfaces/plotter'

export function useSyncedChartRanges<T extends ChartMeasurement>({
	getX,
	data,
}: {
	getX: (item: T) => number
	data: T[]
}) {
	const initialXRange = useMemo<TimeRange | undefined>(() => {
		if (!data.length) {
			return undefined
		}

		const lastTimestamp = getX(data[data.length - 1])

		return [lastTimestamp - 30 * DAY, lastTimestamp]
	}, [data, getX])

	const [xRange, setXRange] = useState<TimeRange | undefined>(initialXRange)

	useEffect(() => {
		setXRange((currentRange) => {
			if (currentRange || !initialXRange) {
				return currentRange
			}

			return initialXRange
		})
	}, [initialXRange])

	const onRangeChange = useCallback((range: TimeRange) => {
		setXRange((currentRange) => {
			if (currentRange?.[0] === range?.[0] && currentRange?.[1] === range?.[1]) {
				return currentRange
			}

			return range
		})
	}, [])

	const resetX = useCallback(() => {
		setXRange(initialXRange)
	}, [initialXRange])

	return {
		xRange,
		onRangeChange,
		resetX,
		initialRanges: {
			x: initialXRange,
		},
	}
}
