'use client'

import {
	LucideAlertCircle,
	LucideClipboardClock,
	LucideInbox,
	LucideSquare,
	LucideTable,
} from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { AgronomicRecommendantionGrid } from '$/components/AgronomicRecommendantion/Grid'
import { QuantityBox } from '$/components/AgronomicRecommendantion/QuantityBox'
import { AgronomicRecommendantionTable } from '$/components/AgronomicRecommendantion/Table'
import { GrapeLoader } from '$/components/ui/GrapeLoading'
import { Toast } from '$/components/ui/Toast'
import { useCounter } from '$/hooks/useCounter'
import { useRecommendations } from '$/hooks/useRecommendations'
import { useRecommendationStore } from '$/stores/recommendationStore'
import { tw } from './tw'

export default function AgronomicRecommendationPage(): ReactNode {
	const [viewMode, setViewMode] = useState<'card' | 'table'>('card')
	const [loading, setLoading] = useState(true)
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter(0)
	const fetchAgronomicRecommendations = useRecommendations()
	const { recommendations, priority, pendency } = useRecommendationStore()

	useEffect(() => {
		setLoading(true)
		fetchAgronomicRecommendations()
			.then((response) => {
				if (!response.ok) {
					setCount(1800)
					setRequestOk(response.ok)
					setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
				}
			})
			.finally(() => {
				setLoading(false)
			})
	}, [fetchAgronomicRecommendations, setCount])

	if (loading) {
		return <GrapeLoader />
	}

	return (
		<div id='container' className={`${tw.container}`}>
			<div id='displayRow' className={`${tw.displayRow}`}>
				<div id='quantityBoxRow' className={`${tw.quantityBoxRow}`}>
					<QuantityBox title='Total' quantity={recommendations.length} color='bg-blue-400/40'>
						<LucideInbox className='size-5 text-blue-400' />
					</QuantityBox>
					{priority.length ? (
						<QuantityBox title='Prioridade' quantity={priority.length} color='bg-red-400/40'>
							<LucideAlertCircle className='size-5 text-red-400' />
						</QuantityBox>
					) : null}
					{pendency.length ? (
						<QuantityBox title='Pendentes' quantity={pendency.length} color='bg-yellow-500/40'>
							<LucideClipboardClock className='size-5 text-yellow-500' />
						</QuantityBox>
					) : null}
				</div>
				<div id='displayMode' className={`${tw.displayMode}`}>
					<button
						type='button'
						id='card'
						disabled={viewMode === 'card'}
						onClick={() => {
							setViewMode('card')
						}}
						className={`${tw.displayButton}`}
					>
						<LucideSquare className='size-5' />
					</button>
					<button
						type='button'
						id='table'
						disabled={viewMode === 'table'}
						onClick={() => {
							setViewMode('table')
						}}
						className={`${tw.displayButton}`}
					>
						<LucideTable className='size-5' />
					</button>
				</div>
			</div>
			{viewMode === 'card' ? <AgronomicRecommendantionGrid /> : <AgronomicRecommendantionTable />}
			<Toast
				requestOk={requestOk}
				requestConfirmation={requestConfirmation}
				setRequestOk={setRequestOk}
				count={count}
				setCount={setCount}
			/>
		</div>
	)
}
