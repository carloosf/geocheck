import { useRecommendationStore } from '$/stores/recommendationStore'
import { AgronomicRecommendantionGridCard } from './Card'

export function AgronomicRecommendantionGrid() {
	const { recommendations } = useRecommendationStore()
	return (
		<div className={'relative grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6'}>
			{recommendations.map((recommendation) => (
				<AgronomicRecommendantionGridCard
					key={`${recommendation.alert}-${recommendation.data}`}
					recommendation={recommendation}
				/>
			))}
		</div>
	)
}
