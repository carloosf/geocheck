import type { ReactNode } from 'react'
import { SoilAnalysisForm } from '$/components/SoilAnalysis/Form'

export default function SoilAnalysisPage(): ReactNode {
	return (
		<div className={'w-full h-full p-4 bg-white overflow-auto outline-none'}>
			<SoilAnalysisForm />
		</div>
	)
}
