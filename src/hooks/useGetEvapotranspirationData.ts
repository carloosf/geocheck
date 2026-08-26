import { useCallback } from 'react'
import type { EvapotranspirationResponse } from '$/interfaces/responses/evapotranspiration'
import { useEvapotranspirationStore } from '$/stores/evapotranspirationStore'

export function useGetEvapotranspirationData() {
	const { setState } = useEvapotranspirationStore()

	const getEvapotranspirationData = useCallback(
		async (filters: { startDate?: string; endDate?: string }) => {
			const { endDate, startDate } = filters
			try {
				return await fetch(
					`/api/evapotranspiration?startDate=${startDate}&endDate=${endDate}`,
				).then(async (response) => {
					if (!response.ok) throw response
					try {
						const body: EvapotranspirationResponse[] = await response.json()
						setState('evapotranspiration', body)
						return response
					} catch {
						return response
					}
				})
			} catch (error) {
				return error as Response
			}
		},
		[setState],
	)

	return getEvapotranspirationData
}
