import type { ToolboxTooltipFormatterParams } from 'echarts/types/src/component/toolbox/ToolboxModel.js'
import type { EChartsOption } from 'echarts-for-react'
import { useMemo } from 'react'
import type { TimeRange } from '$/interfaces/plotter'
import type { EvapotranspirationResponse } from '$/interfaces/responses/evapotranspiration'
import { RESTORE_PATH } from '$/lib/echarts/assets/svgPaths'
import { formatLocalDay } from '$/utils/date'

export function useEvapoEChartsOptions({
	xRange,
	visibleData,
	resetX,
}: {
	xRange?: TimeRange
	visibleData: EvapotranspirationResponse[]
	resetX: () => void
}) {
	const yEvapoRange = useMemo(() => {
		if (!visibleData.length) return undefined
		const gdValues = visibleData.map((data) => data.evapotranspiration)
		const minGD = Math.min(...gdValues)
		const maxGD = Math.max(...gdValues)

		return [minGD, maxGD]
	}, [visibleData])

	const evapoData = useMemo(() => {
		return visibleData.map((data) => [new Date(data.timestamp).getTime(), data.evapotranspiration])
	}, [visibleData])

	const option = useMemo<EChartsOption>(() => {
		return {
			title: {
				text: 'Evapotranspiração',
			},
			grid: {
				left: 40,
				right: 70,
				top: 55,
				bottom: 30,
				containLabel: true,
			},
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'cross',
				},
			},
			xAxis: {
				type: 'time',
				axisLabel: {
					rotate: 0,
					hideOverlap: true,
					showMaxLabel: true,
					showMinLabel: true,
					formatter: formatLocalDay,
				},
			},
			yAxis: {
				type: 'value',
				name: 'mm/dia',
				min: yEvapoRange?.[0],
				max: yEvapoRange?.[1],
			},
			dataZoom: [
				{
					type: 'inside',
					xAxisIndex: [0],
					startValue: xRange?.[0],
					endValue: xRange?.[1],
					zoomOnMouseWheel: true,
					moveOnMouseMove: true,
					moveOnMouseWheel: false,
				},
			],
			series: [
				{
					name: 'Evapotranspiração',
					type: 'line',
					sampling: 'lttb',
					showSymbol: false,
					data: evapoData,
				},
			],
			toolbox: {
				show: true,
				tooltip: {
					show: true,
					formatter: (params: ToolboxTooltipFormatterParams) => {
						if (params?.name === 'myRestore') {
							return 'Restaurar eixos'
						}
						if (params?.name === 'saveAsImage') {
							return 'Baixar gráfico'
						}
						return params?.name
					},
					backgroundColor: '#ffffff',
					borderColor: '#d1d5db',
					borderWidth: 1,
					padding: [6, 10],
					textStyle: {
						color: '#374151',
						fontSize: 12,
					},
				},
				feature: {
					saveAsImage: {
						title: '',
					},
					myRestore: {
						show: true,
						title: '',
						icon: RESTORE_PATH,
						onclick: resetX,
					},
				},
			},
			animation: false,
		}
	}, [xRange, yEvapoRange, evapoData, resetX])

	return { option }
}
