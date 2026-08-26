import type { ReactNode } from 'react'
import { PageIndex } from '$/components/ProductionEstimate/Page'
import { Stepper } from '$/components/ProductionEstimate/Stepper'

export default function ProductionEstimate(): ReactNode {
	return (
		<div className='white outline-none size-full p-6 flex flex-col items-center gap-2.5'>
			<div className='mb-6'>
				<Stepper />
			</div>
			<PageIndex />
		</div>
	)
}
