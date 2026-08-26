'use client'

import { type ReactNode, useEffect, useState } from 'react'
import { useDefaultLimits } from '$/hooks/useDefaultLimits'
import { useUpdatePhenologicalStage } from '$/hooks/useUpdatePhenologicalStage'
import { usePhenologicalStageStore } from '$/stores/phenologicalStageStore'

export function PhenologicalPhaseConfig(): ReactNode {
	const { phenologicalStage, setState } = usePhenologicalStageStore()
	const [loading, setLoading] = useState(true)
	const updatePhenologicalStage = useUpdatePhenologicalStage()
	const { getDefaultLimits } = useDefaultLimits()
	useEffect(() => {
		setLoading(true)
		updatePhenologicalStage().finally(() => {
			setLoading(false)
		})
	}, [updatePhenologicalStage])

	return (
		<select
			className='max-w-64 outline-none p-1 rounded-md bg-white disabled:bg-foreground-200 disabled:animate-pulse border border-foreground-200 text-foreground-700'
			name='phenologicalStage'
			id='phenologicalStage'
			onChange={(e) => {
				setState('phenologicalStage', e.target.value)
				getDefaultLimits(e.target.value)
			}}
			value={phenologicalStage ?? ''}
			disabled={loading}
		>
			<option value='' hidden>
				Selecione o tipo de dado
			</option>
			<option value='establishment'>Estabelecimento</option>
			<option value='vegetative'>{'Desenvolvimento vegetativo'}</option>
			<option value='fruiting'>Frutificação</option>
			<option value='maturation'>Maturação</option>
			<option value='senescence'>Senescência</option>
		</select>
	)
}
