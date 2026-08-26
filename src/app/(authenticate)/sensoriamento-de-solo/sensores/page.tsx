'use client'

import { type ReactNode, useEffect, useState } from 'react'
import { SensorsList } from '$/components/Sensors/List'
import { SensorsPageContent } from '$/components/Sensors/Page'
import { Toast } from '$/components/ui/Toast'
import { useCounter } from '$/hooks/useCounter'
import { useSensorData } from '$/hooks/useSensorData'

export default function Sensors(): ReactNode {
	const { isError } = useSensorData()
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter(0)

	useEffect(() => {
		if (isError) {
			setCount(1800)
			setRequestOk(false)
			setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
		}
	}, [isError, setCount])

	return (
		<div className={'w-full h-dvh overflow-auto p-4 bg-white flex flex-row'}>
			<SensorsList />
			<SensorsPageContent />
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
