import type { EChartsOption } from 'echarts'
import type { ToolboxTooltipFormatterParams } from 'echarts/types/src/component/toolbox/ToolboxModel.js'
import { useMemo } from 'react'
import type { TimeRange } from '$/interfaces/plotter'
import type { EvapotranspirationResponse } from '$/interfaces/responses/evapotranspiration'
import { RESTORE_PATH } from '$/lib/echarts/assets/svgPaths'
import { formatLocalDay } from '$/utils/date'
import { usePhenologyPhases } from './usePhenologyPhases'

export function useDegreeDayEChartsOptions({
	xRange,
	visibleData,
	resetX,
}: {
	xRange?: TimeRange
	visibleData: EvapotranspirationResponse[]
	resetX: () => void
}) {
	const { getPhenologyInfo } = usePhenologyPhases()
	const yGDRange = useMemo(() => {
		if (!visibleData.length) return undefined
		const gdValues = visibleData.map((data) => data.degreeDay)
		const minGD = Math.min(...gdValues)
		const maxGD = Math.max(...gdValues)
		return [minGD, maxGD]
	}, [visibleData])

	const yGDARange = useMemo(() => {
		if (!visibleData.length) return undefined
		const gdaValues = visibleData.map((data) => data.accumulatedDegreeDay)
		const minGDA = Math.min(...gdaValues)
		const maxGDA = Math.max(...gdaValues)
		return [minGDA, maxGDA]
	}, [visibleData])

	const phaseData = useMemo(() => {
		return visibleData.map((data) => {
			const { phaseName, phaseColor } = getPhenologyInfo(data.timestamp)
			return {
				timestamp: new Date(data.timestamp).getTime(),
				phaseName,
				phaseColor,
			}
		})
	}, [visibleData, getPhenologyInfo])

	const barData = useMemo(() => {
		return visibleData.map((data, index) => {
			return {
				value: [new Date(data.timestamp).getTime(), data.degreeDay],
				itemStyle: {
					color: phaseData[index]?.phaseColor,
				},
				phaseName: phaseData[index]?.phaseName,
			}
		})
	}, [visibleData, phaseData])

	const gdaData = useMemo(() => {
		return visibleData.map((data) => [
			new Date(data.timestamp).getTime(),
			data.accumulatedDegreeDay,
		])
	}, [visibleData])

	const option = useMemo<EChartsOption>(() => {
		return {
			title: {
				text: 'Graus-dia',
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
				formatter: (params) => {
					if (!Array.isArray(params) || !params.length) {
						return ''
					}
					const firstValue = params[0]?.value
					const timestamp = Array.isArray(firstValue) ? firstValue[0] : undefined
					const formattedDate = typeof timestamp === 'number' ? formatLocalDay : ''
					const lines = [formattedDate]
					for (const item of params) {
						if (item.seriesName === 'GD diário') {
							const data = item.data as {
								value: [number, number]
								phaseName?: string
							}
							lines.push(`GD diário: ${data.value[1]}<br/>Fase: ${data.phaseName ?? '-'}`)
						}
						if (item.seriesName === 'GD acumulado') {
							const value = item.value
							if (Array.isArray(value)) {
								lines.push(`GD acumulado: ${value[1]}`)
							}
						}
					}
					return lines.join('<br/>')
				},
			},
			legend: {
				orient: 'horizontal',
				left: '2%',
				bottom: 0,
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
			yAxis: [
				{
					type: 'value',
					name: 'GD diário',
					min: yGDRange?.[0],
					max: yGDRange?.[1],
					minInterval: 1,
					splitLine: {
						show: false,
					},
				},
				{
					type: 'value',
					name: 'GD acumulado',
					position: 'right',
					min: yGDARange?.[0],
					max: yGDARange?.[1],
					minInterval: 1,
					splitLine: {
						show: false,
					},
				},
			],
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
					name: 'GD diário',
					type: 'bar',
					yAxisIndex: 0,
					data: barData,
				},
				{
					name: 'GD acumulado',
					type: 'line',
					sampling: 'lttb',
					yAxisIndex: 1,
					data: gdaData,
					showSymbol: false,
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
			animation: true,
		}
	}, [xRange, yGDRange, yGDARange, barData, gdaData, resetX])

	return { option }
}
