import { DateTime } from 'luxon'
import { useMemo } from 'react'
import { useEvapotranspirationStore } from '$/stores/evapotranspirationStore'

export function useAgroSeries() {
	const { evapotranspiration } = useEvapotranspirationStore()
	return useMemo(() => {
		const sorted = [...evapotranspiration].sort((a, b) => a.timestamp.localeCompare(b.timestamp))

		const agroSeries = sorted.map((row) => ({
			...row,
			timestamp: DateTime.fromISO(row.timestamp).toISODate() as string,
		}))

		return { agroSeries }
	}, [evapotranspiration])
}
