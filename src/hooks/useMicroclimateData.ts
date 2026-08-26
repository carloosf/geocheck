'use client'

import { useQuery } from '@tanstack/react-query'
import type { Measurement } from '$/interfaces/responses/measurements'

export function useMicroclimateData() {
	const fetchMicroclimate = async () => {
		const response = await fetch('/api/measurements/microclimate')

		if (!response.ok) {
			throw new Error(`Erro HTTP: ${response.status}`)
		}

		const body: Measurement[] = await response.json()

		return body
	}

	return useQuery({
		queryKey: ['microclimate'],
		queryFn: () => fetchMicroclimate(),
		placeholderData: [],
		refetchInterval: 1000 * 60 * 15, //15 minutos
		staleTime: 1000 * 60 * 15,
	})
}
