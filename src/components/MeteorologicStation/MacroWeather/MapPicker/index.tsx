'use client'

import type { ReactNode } from 'react'
import { useActivationStore } from '$/stores/activationStore'
// import { GlobePicker } from './GlobeView'
import { tw } from './tw'

export function MapPicker(): ReactNode {
	const { mapPickerOpen, setState } = useActivationStore()

	return (
		<div dir='rtl' className={`${mapPickerOpen ? '' : 'invisible'} ${tw.container}`}>
			<div dir='ltr' className={`${mapPickerOpen ? 'w-full min-w-78' : 'w-0'} ${tw.sidemenu}`}>
				{/* <GlobePicker /> */}
			</div>
			<button
				aria-label='close out'
				type='button'
				className={`${mapPickerOpen ? 'w-full' : 'w-0'} ${tw.menuBackground}`}
				onClick={() => {
					setState('mapPickerOpen', false)
				}}
				onKeyUp={(e) => {
					if (e.key === 'Enter') {
						setState('mapPickerOpen', false)
					}
				}}
			/>
		</div>
	)
}
