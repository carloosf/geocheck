'use client'

import { useCallback } from 'react'
import type { ConfigPhenologicalStageGetResponse } from '$/interfaces/responses/config'
import { usePhenologicalStageStore } from '$/stores/phenologicalStageStore'

export function useUpdatePhenologicalStage() {
	const { setState } = usePhenologicalStageStore()

	const update = useCallback(async () => {
		try {
			return await fetch('/api/config/phenological-stage').then(async (response) => {
				try {
					const body: ConfigPhenologicalStageGetResponse = await response.json()
					setState('phenologicalStage', body.phenologicalStage)
					return response
				} catch {
					throw response
				}
			})
		} catch (error) {
			return error as Response
		}
	}, [setState])

	return update
}
