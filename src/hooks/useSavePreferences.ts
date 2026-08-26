import { useUpdateLimits } from '$/hooks/useUpdateLimits'
import { useLimitsStore } from '$/stores/limitStore'
import { usePhenologicalStageStore } from '$/stores/phenologicalStageStore'
import { useUpdatePhenologicalStage } from './useUpdatePhenologicalStage'

export function useSavePreferences() {
	const limits = useLimitsStore()
	const phenologicalStageStore = usePhenologicalStageStore()
	const updateLimits = useUpdateLimits()
	const updatePhenologicalStage = useUpdatePhenologicalStage()
	const savePreferences = async () => {
		try {
			const configResponse = await fetch('/api/config/save-preferences', {
				method: 'PUT',
				body: JSON.stringify({
					limits: {
						temperature: {
							min: limits.temperatureMin === '' ? null : limits.temperatureMin,
							max: limits.temperatureMax === '' ? null : limits.temperatureMax,
						},
						moisture: {
							min: limits.moistureMin === '' ? null : limits.moistureMin,
							max: limits.moistureMax === '' ? null : limits.moistureMax,
						},
						conductivity: {
							min: limits.conductivityMin === '' ? null : limits.conductivityMin,
							max: limits.conductivityMax === '' ? null : limits.conductivityMax,
						},
						ph: {
							min: limits.phMin === '' ? null : limits.phMin,
							max: limits.phMax === '' ? null : limits.phMax,
						},
						nitrogen: {
							min: limits.nitrogenMin === '' ? null : limits.nitrogenMin,
							max: limits.nitrogenMax === '' ? null : limits.nitrogenMax,
						},
						phosphorus: {
							min: limits.phosphorusMin === '' ? null : limits.phosphorusMin,
							max: limits.phosphorusMax === '' ? null : limits.phosphorusMax,
						},
						potassium: {
							min: limits.potassiumMin === '' ? null : limits.potassiumMin,
							max: limits.potassiumMax === '' ? null : limits.potassiumMax,
						},
					},
					phenologicalStage: { phenologicalStage: phenologicalStageStore.phenologicalStage },
				}),
			})
				.then((response) => response)
				.finally(() => {
					updateLimits()
					updatePhenologicalStage()
				})

			return configResponse
		} catch (error) {
			console.error('Erro ao salvar preferências:', error)
			return error as Response
		}
	}
	return { savePreferences }
}
