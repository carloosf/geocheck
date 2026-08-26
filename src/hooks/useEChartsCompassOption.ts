import type { EChartsOption } from 'echarts'
import { useMemo, useRef } from 'react'
import { compassCollors } from '$/constants/echarts'
import { createCompassRenderItem, normalizeAngle, shortestAngle } from '$/utils/echart/compass'

export function useEChartsCompassOption(angle: number) {
	const normalizedAngle = normalizeAngle(angle)

	/**
	 * Mantemos um valor angular contínuo para impedir que:
	 *
	 * 359° -> 1°
	 *
	 * faça o ponteiro dar uma volta inteira.
	 */
	const continuousAngleRef = useRef(normalizedAngle)
	const previousAngle = continuousAngleRef.current
	const continuousAngle = shortestAngle(previousAngle, normalizedAngle)
	continuousAngleRef.current = continuousAngle
	const option = useMemo<EChartsOption>(() => {
		const renderItem = createCompassRenderItem()
		return {
			animation: true,
			animationDuration: 500,
			animationDurationUpdate: 600,
			animationEasing: 'cubicOut',
			animationEasingUpdate: 'cubicOut',
			backgroundColor: compassCollors.background,
			title: {
				show: true,
				text: 'Direção do vento',
				left: 'center',
				top: 4,
				textStyle: {
					color: compassCollors.text,
					fontFamily: 'Sen, sans-serif',
					fontSize: 24,
					fontWeight: 500,
				},
			},
			tooltip: {
				show: false,
			},
			series: [
				{
					id: 'compass',
					type: 'custom',
					coordinateSystem: 'none',
					data: [
						{
							value: continuousAngle,
							name: 'Direção',
						},
					],
					renderItem,
					silent: true,
					z: 1,
				},
			],
		}
	}, [continuousAngle])

	return option
}
