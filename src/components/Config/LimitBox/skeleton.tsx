import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import { tw } from './tw'
import { loadIcon } from './utils/loadIcons'

export function LimitBoxSkeleton({
	title,
	parameter,
}: Readonly<{ title: string; parameter: keyof ConfigLimitsGetResponse }>) {
	return (
		<div id='container' className={tw.container}>
			<span id='titleContainer' className={tw.titleContainer}>
				{loadIcon[parameter]}
				<p id='title' className={tw.title}>
					{title}
				</p>
			</span>
			<div id='inputsContainer' className={tw.inputsContainer}>
				<div id='inputContainer' className={tw.inputContainer}>
					<p id='inputLabel' className={tw.inputLabel}>
						Min
					</p>
					<input
						className={`${tw.input} animate-pulse`}
						type='number'
						name='Min'
						disabled
						id={`${parameter}InputMin`}
						min={0}
					/>
				</div>
				<div id='inputContainer' className={tw.inputContainer}>
					<p id='inputLabel' className={tw.inputLabel}>
						Max
					</p>
					<input
						className={`${tw.input} animate-pulse`}
						type='number'
						name='Max'
						disabled
						id={`${parameter}InputMax`}
						max={0}
					/>
				</div>
			</div>
		</div>
	)
}
