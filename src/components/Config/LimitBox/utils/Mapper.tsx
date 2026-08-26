'use client'

import { useEffect, useState } from 'react'
import { Toast } from '$/components/ui/Toast'
import { useCounter } from '$/hooks/useCounter'
import { useUpdateLimits } from '$/hooks/useUpdateLimits'
import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import limitBoxes from '$/schemas/limitBox.json'
import { LimitBox } from '..'
import { LimitBoxSkeleton } from '../skeleton'

export function LimitBoxMapper() {
	const updateLimits = useUpdateLimits()
	const [loaded, setLoaded] = useState(false)
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter(0)

	useEffect(() => {
		updateLimits()
			.then((response) => {
				if (!response.ok) {
					setCount(1800)
					setRequestOk(response.ok)
					setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
				}
			})
			.finally(() => {
				setLoaded(true)
			})
	}, [updateLimits, setCount])

	return (
		<>
			{limitBoxes.map((limitBox) => {
				return loaded ? (
					<LimitBox
						key={limitBox.title}
						title={limitBox.title}
						parameter={limitBox.parameter as keyof ConfigLimitsGetResponse}
					/>
				) : (
					<LimitBoxSkeleton
						key={limitBox.title}
						title={limitBox.title}
						parameter={limitBox.parameter as keyof ConfigLimitsGetResponse}
					/>
				)
			})}
			<Toast
				requestOk={requestOk}
				requestConfirmation={requestConfirmation}
				setRequestOk={setRequestOk}
				count={count}
				setCount={setCount}
			/>
		</>
	)
}
