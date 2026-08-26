import { LucideXCircle } from 'lucide-react'
import type { Dispatch, SetStateAction } from 'react'
import { opacity, tw } from './tw'

export function Toast({
	requestOk,
	requestConfirmation,
	setRequestOk,
	count,
	setCount,
	level = 100,
}: Readonly<{
	requestOk: boolean | null
	requestConfirmation: string
	count: number | null
	setRequestOk: Dispatch<SetStateAction<boolean | null>>
	setCount: Dispatch<SetStateAction<number | null>>
	level?: number
}>) {
	return (
		<div
			className={`
						${tw.toastContainer}
						${requestOk ? tw.toastContainerRequestOk : tw.toastContainerRequestNotOk}
						${count ? tw.toastContainerCountTrue : tw.toastContainerCountFalse}
						${opacity[count as keyof typeof opacity]}
`}
			style={{ top: level }}
		>
			{requestConfirmation}
			<LucideXCircle
				className='stroke-2 cursor-pointer'
				onClick={() => {
					setRequestOk(null)
					setCount(null)
				}}
			/>
		</div>
	)
}
