'use client'

//#region Imports

import {
	type FormEvent,
	type ReactNode,
	useActionState,
	useEffect,
	useRef,
	useState,
	useTransition,
} from 'react'
import { submitSoilAnalysis } from '$/app/api/soilAnalysis/action'
import { Toast } from '$/components/ui/Toast'
import { useCounter } from '$/hooks/useCounter'
import { FormContent } from './FormContent'
import { tw } from './tw'

//#endregion

export function SoilAnalysisForm(): ReactNode {
	//#region Hooks
	const [state, formAction] = useActionState(submitSoilAnalysis, null)
	const [_isPending, startTransition] = useTransition()
	const [resetForm, setResetForm] = useState(Date.now())
	const { count, setCount } = useCounter(0)
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const formRef = useRef<HTMLFormElement>(null)

	useEffect(() => {
		setRequestOk(state?.success ?? false)
		setCount(state?.success !== undefined ? 1800 : 0)
		setRequestConfirmation(state?.message ?? 'Ocorreu um erro inesperado.')
		if (state?.success) {
			formRef.current?.reset()
			setResetForm(Date.now())
		}
	}, [state, setCount])

	useEffect(() => {
		if (count === 5) {
			setRequestOk(null)
			setRequestConfirmation('')
		}
	}, [count])

	const onSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		const formData = new FormData(e.currentTarget)

		startTransition(async () => {
			formAction(formData)
		})
	}
	//#endregion

	//#region Render
	return (
		<form ref={formRef} className={tw.form} onSubmit={onSubmit}>
			<FormContent key={resetForm} />
			<Toast
				requestOk={requestOk}
				requestConfirmation={requestConfirmation}
				setRequestOk={setRequestOk}
				count={count}
				setCount={setCount}
			/>
		</form>
		//#endregion
	)
}
