'use client'

import { useProductionEstimateStore } from '$/stores/productionEstimateStore'
import { AreaCounter } from './AreaCounter'
import { FileUploader } from './FileUploader'
import { Result } from './Result'
import { tw } from './tw'

export function PageIndex() {
	const currentStep = useProductionEstimateStore((s) => s.currentStep)

	const returnPage = () => {
		switch (currentStep) {
			case 1:
				return <FileUploader />
			case 2:
				return <AreaCounter />
			case 3:
				return <Result />
			default:
				return <FileUploader />
		}
	}

	return (
		<div id='container' className={tw.container}>
			<div id='contentContainer' className={tw.contentContainer}>
				{returnPage()}
			</div>
		</div>
	)
}
