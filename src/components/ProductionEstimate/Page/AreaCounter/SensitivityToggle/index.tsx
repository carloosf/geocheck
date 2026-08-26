import { useCallback, useMemo, useState } from 'react'
import { COUNT_SENSITIVITY_OPTIONS } from '$/constants/video'
import type { CountSensitivity } from '$/interfaces/types'
import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { tw } from './tw'

export function SensitivityToggle({
	disabled,
}: Readonly<{
	disabled: boolean
}>) {
	const countSensitivity = useProductionEstimateStore((s) => s.countSensitivity)
	const setState = useProductionEstimateStore((s) => s.setState)
	const [countSensitivityMotionDirection, setCountSensitivityMotionDirection] = useState<
		'left' | 'right'
	>('right')
	const [countSensitivityMotionKey, setCountSensitivityMotionKey] = useState(0)

	const selectedSensitivity = COUNT_SENSITIVITY_OPTIONS.find(
		(option) => option.value === countSensitivity,
	)

	const countSensitivityIndex = useMemo(
		() =>
			Math.max(
				0,
				COUNT_SENSITIVITY_OPTIONS.findIndex((option) => option.value === countSensitivity),
			),
		[countSensitivity],
	)

	const handleCountSensitivityChange = useCallback(
		(nextSensitivity: CountSensitivity) => {
			if (nextSensitivity === countSensitivity) {
				return
			}

			const nextIndex = COUNT_SENSITIVITY_OPTIONS.findIndex(
				(option) => option.value === nextSensitivity,
			)

			setCountSensitivityMotionDirection(nextIndex > countSensitivityIndex ? 'right' : 'left')
			setCountSensitivityMotionKey((current) => current + 1)
			setState('countSensitivity', nextSensitivity)
		},
		[countSensitivity, countSensitivityIndex, setState],
	)
	return (
		<div className={tw.container}>
			<div className='overflow-hidden relative min-w-100 max-w-100 h-12 grid w-full grid-cols-3 items-center rounded-full border border-border bg-background/90 p-0.5 shadow-sm'>
				<span
					aria-hidden='true'
					className='count-sensitivity-indicator'
					style={{
						transform: `translateX(${countSensitivityIndex * 100}%)`,
					}}
				>
					<span
						key={`${countSensitivity}-${countSensitivityMotionKey}`}
						className={`count-sensitivity-indicator__core count-sensitivity-indicator__core--${countSensitivityMotionDirection}`}
					/>
					<span className='count-sensitivity-indicator__shine' />
				</span>
				{COUNT_SENSITIVITY_OPTIONS.map((option) => (
					<button
						key={option.value}
						type='button'
						onClick={() => handleCountSensitivityChange(option.value)}
						disabled={disabled}
						aria-pressed={countSensitivity === option.value}
						className={`${tw.button} ${
							countSensitivity === option.value ? 'text-white' : tw.buttonDesactivatedText
						}`}
					>
						{option.label}
					</button>
				))}
			</div>
			{selectedSensitivity && (
				<p className={tw.descriptionText}>{selectedSensitivity.description}</p>
			)}
		</div>
	)
}
