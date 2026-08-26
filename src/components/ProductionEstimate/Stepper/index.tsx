'use client'

import { Check } from 'lucide-react'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { tw } from './tw'

export function Stepper() {
	const currentStep = useProductionEstimateStore((s) => s.currentStep)
	const steps = [
		{ number: 1, label: 'Enviar arquivo' },
		{ number: 2, label: 'Definir contagem' },
		{ number: 3, label: 'Resultado' },
	]

	return (
		<div id='container' className={tw.container}>
			{steps.map((step, index) => {
				const isActivatedStep = step.number < currentStep
				const isCurrentStep = step.number === currentStep
				const activationStepTw = isActivatedStep ? tw.activatedStep : tw.inactivatedStep
				const activationStepLabelTw = isActivatedStep ? 'text-[#15803D]' : 'text-muted-foreground'

				return (
					<div key={step.number} id={`stepDivisor-${step.number}`} className={tw.stepDivisor}>
						<div id={`stepContainer-${step.number}`} className={tw.stepContainer}>
							<div
								id={`step-${step.number}`}
								className={`${tw.step} ${isCurrentStep ? tw.currentStep : activationStepTw}`}
							>
								{isActivatedStep ? <Check className='h-4 w-4' strokeWidth={3} /> : step.number}
							</div>
							<span
								id={`stepLabel-${step.number}`}
								className={`${tw.stepLabel} ${isCurrentStep ? 'text-foreground' : activationStepLabelTw}`}
							>
								{step.label}
							</span>
						</div>
						{index < steps.length - 1 && (
							<div
								id={`stepperLine-${step.number}`}
								className={`${tw.stepperLine} ${
									isActivatedStep ? 'bg-[#15803D]' : 'bg-foreground-500'
								}`}
							/>
						)}
					</div>
				)
			})}
		</div>
	)
}
