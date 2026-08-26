import { DateTime } from 'luxon'
import { useRecommendationStore } from '$/stores/recommendationStore'
import { tw } from './tw'

export function AgronomicRecommendantionTable() {
	const { recommendations } = useRecommendationStore()
	return (
		<div id='table' className={`${tw.table}`}>
			<div id='headerRow' className={`${tw.headerRow}`}>
				<div id='headerCellAlert' className={`${tw.headerCell}`}>
					<p id='headerTextAlert' className={`${tw.headerText}`}>
						Alerta
					</p>
				</div>
				<div id='headerCellRecommendantion' className={`${tw.headerCell}`}>
					<p id='headerTextRecommendantion' className={`${tw.headerText}`}>
						Recomendação
					</p>
				</div>
				<div id='headerCellDate' className={`${tw.headerCell}`}>
					<p id='headerTextDate' className={`${tw.headerText}`}>
						Data
					</p>
				</div>
			</div>
			<div id='body' className={`${tw.body}`}>
				{recommendations.map((recomendation) => {
					const key = `${recomendation.alert}-${recomendation.data}`

					return (
						<div id='bodyRow' className={`${tw.bodyRow}`} key={key}>
							<div id={`bodyCell-1-${key}`} className={`${tw.bodyCell}`}>
								<p id={`bodyText-1-${key}`} className={`${tw.bodyText}`}>
									{recomendation.alert}
								</p>
							</div>
							<div id={`bodyCell-2-${key}`} className={`${tw.bodyCell}`}>
								<p id={`bodyText-2-${key}`} className={`h-20 overflow-auto ${tw.bodyText}`}>
									{recomendation.recommendation}
								</p>
							</div>
							<div id={`bodyCell-3-${key}`} className={`${tw.bodyCell}`}>
								<p id={`bodyText-3-${key}`} className={`${tw.bodyText}`}>
									{DateTime.fromISO(recomendation.data)
										.toFormat('dd LLLL yyyy', { locale: 'pt-br' })
										.toString()}
								</p>
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
}
