import { useCallback } from 'react'
import type { RecommendationResponse } from '$/interfaces/responses/recommendation'
import type { FlatRecommendation } from '$/interfaces/stores'
import { useRecommendationStore } from '$/stores/recommendationStore'

export function useRecommendations() {
	const { setState } = useRecommendationStore()

	const fetchRecommendations = useCallback(async () => {
		try {
			return await fetch('/api/agronomicRecommendation').then(async (response) => {
				try {
					const body: RecommendationResponse[] = await response.json()
					const flatRecommendations = body.flatMap((recommendation) =>
						recommendation.items.map((item) => ({ ...item, data: recommendation.generatedAt })),
					)
					const priority: Array<FlatRecommendation> = []
					const pendency: Array<FlatRecommendation> = []
					flatRecommendations.forEach((recommendation) => {
						if (recommendation.priority) {
							priority.push(recommendation)
						}
						if (!recommendation.resolved) {
							pendency.push(recommendation)
						}
					})
					setState('recommendations', flatRecommendations)
					setState('priority', priority)
					setState('priority', pendency)

					return response
				} catch {
					throw response
				}
			})
		} catch (error) {
			return error as Response
		}
	}, [setState])

	return fetchRecommendations
}
