'use client'

import type { ReactNode } from 'react'
import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import { useLimitsStore } from '$/stores/limitStore'
import { tw } from './tw'
import { loadIcon } from './utils/loadIcons'

export function LimitBox({
	title,
	parameter,
}: Readonly<{ title: string; parameter: keyof ConfigLimitsGetResponse }>): ReactNode {
	const limitStore = useLimitsStore()
	const { setState } = useLimitsStore()

	const saveMinLimit = (parameter: keyof ConfigLimitsGetResponse, value: string) => {
		setState(`${parameter}Min`, value)
	}
	const saveMaxLimit = (parameter: keyof ConfigLimitsGetResponse, value: string) => {
		setState(`${parameter}Max`, value)
	}

	return (
		<div id='container' className={`${tw.container}`}>
			<span id='titleContainer' className={`${tw.titleContainer}`}>
				{loadIcon[parameter]}
				<p id='title' className={`${tw.title}`}>
					{title}
				</p>
			</span>
			<div id='inputsContainer' className={`${tw.inputsContainer}`}>
				<div id='inputContainer' className={`${tw.inputContainer}`}>
					<p id='inputLabel' className={`${`${tw.inputLabel}`}`}>
						Min
					</p>
					<input
						className={`${tw.input}`}
						type='number'
						onChange={(e) => {
							saveMinLimit(parameter, e.target.value)
						}}
						value={limitStore[`${parameter}Min`] ? limitStore[`${parameter}Min`] : ''}
						name='Min'
						id={`${parameter}InputMin`}
						min={0}
						max={limitStore[`${parameter}Max`]}
					/>
				</div>
				<div id='inputContainer' className={`${tw.inputContainer}`}>
					<p id='inputLabel' className={`${tw.inputLabel}`}>
						Max
					</p>
					<input
						className={`${tw.input}`}
						type='number'
						onChange={(e) => {
							saveMaxLimit(parameter, e.target.value)
						}}
						value={limitStore[`${parameter}Max`] ? limitStore[`${parameter}Max`] : ''}
						name='Max'
						id={`${parameter}InputMax`}
						min={limitStore[`${parameter}Min`]}
						max={parameter === 'ph' ? 14 : Number.POSITIVE_INFINITY}
					/>
				</div>
			</div>
		</div>
	)
}
