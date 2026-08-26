import { DateTime } from 'luxon'
import { useCallback } from 'react'
import type { PhenologyStageResponse } from '$/interfaces/responses/phenologyPhase'
import { usePhenologicalStageStore } from '$/stores/phenologicalStageStore'

export function usePhenologyPhases() {
	const { phenologicalStages, setState } = usePhenologicalStageStore()
	const getPhenologyPhases = useCallback(async () => {
		try {
			return await fetch('/api/phenologyPhaseHistory').then(async (response) => {
				if (!response.ok) throw response
				try {
					const body: PhenologyStageResponse[] = await response.json()
					setState('phenologicalStages', body)
					return response
				} catch {
					return response
				}
			})
		} catch (error) {
			return error as Response
		}
	}, [setState])

	const getPhenologyInfo = useCallback(
		(date: string) => {
			const d = DateTime.fromISO(date)

			const phase = phenologicalStages.find((phase) => {
				return d >= DateTime.fromISO(phase.startDate) && d <= DateTime.fromISO(phase.endDate)
			})

			const phaseColor = phase?.color ?? '#999'
			const phaseName = phase?.phenologicalStage ?? '-'

			return { phaseColor, phaseName }
		},
		[phenologicalStages],
	)

	return { getPhenologyPhases, getPhenologyInfo }
}
