'use client'

import { LucideSave } from 'lucide-react'
import { type ReactNode, useState } from 'react'
import { LimitBoxMapper } from '$/components/Config/LimitBox/utils/Mapper'
import { PhenologicalPhaseConfig } from '$/components/Config/PhenologicalPhase'
import { ButtonAction } from '$/components/ui/Button/Action'
import { Toast } from '$/components/ui/Toast'
import { useCounter } from '$/hooks/useCounter'
import { useSavePreferences } from '$/hooks/useSavePreferences'
import { tw } from './tw'

export default function Configuration(): ReactNode {
	const { savePreferences } = useSavePreferences()
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter()

	const handleSave = async () => {
		const response = await savePreferences()
		setCount(1800)
		setRequestOk(response.ok)
		try {
			const body = await response.json()
			if (Array.isArray(body)) {
				setRequestConfirmation('Algumas opções não puderam ser salvas, revise suas configurações')
			} else {
				setRequestConfirmation('Preferências atualizadas')
			}
		} catch {
			setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
		}
	}

	return (
		<div id='container' className={`${tw.container}`}>
			<div className='min-h-auto flex flex-col gap-10'>
				<div id='sectionContainer' className={`${tw.sectionContainer}`}>
					<h3 id='sectionTitle' className={`${tw.sectionTitle}`}>
						Fase fenológica
					</h3>
					<div id='section' className={`${tw.section}`}>
						<PhenologicalPhaseConfig />
					</div>
				</div>
				<div id='sectionContainer' className={`${tw.sectionContainer}`}>
					<h3 id='sectionTitle' className={`${tw.sectionTitle}`}>
						Limites de tolerância
					</h3>
					<div id='section' className={`${tw.section}`}>
						<LimitBoxMapper />
					</div>
				</div>
			</div>
			<ButtonAction disabled={!!requestOk} title='Salvar Preferências' onClick={handleSave}>
				<LucideSave />
			</ButtonAction>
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
