import type { EChartsOption } from 'echarts'
import type { ToolboxTooltipFormatterParams } from 'echarts/types/src/component/toolbox/ToolboxModel.js'
import type { EChartsInstance } from 'echarts-for-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { TimeRange } from '$/interfaces/plotter'
import type { Accessors, Measurement } from '$/interfaces/responses/measurements'
import { RESTORE_PATH } from '$/lib/echarts/assets/svgPaths'
import { useLimitsStore } from '$/stores/limitStore'
import { formatLocalDay } from '$/utils/date'

export function useEChartsPlotterOptions<T extends Measurement>({
	xRange,
	visibleData,
	accessor,
	title,
	unit,
	color,
	resetX,
}: {
	xRange?: TimeRange
	accessor: Accessors<T>
	visibleData: T[]
	title: string
	unit: string
	color: string
	resetX: () => void
}) {
	const limitStore = useLimitsStore()
	const [showLegend, setShowLegend] = useState(false)

	const [chartInstance, setChartInstance] = useState<EChartsInstance | null>(null)
	const lastUserRange = useRef<TimeRange | undefined>(undefined)
	const seriesData = useMemo(
		() =>
			visibleData
				.map((measurement) => {
					const value = Number(measurement[accessor])
					if (!Number.isFinite(value)) {
						return null
					}
					return [new Date(measurement.timestamp).getTime(), value] as [number, number]
				})
				.filter((value): value is [number, number] => value !== null),
		[visibleData, accessor],
	)

	const yRange = useMemo<[number, number]>(() => {
		switch (accessor) {
			case 'ph':
				return [1.999, 10]
			case 'angle':
				return [-1, 8]
			default: {
				const values = seriesData.map(([, value]) => value).filter(Number.isFinite)
				if (!values.length) {
					return [0, 1]
				}
				const min = Math.min(...values)
				const max = Math.max(...values)
				const padding = max - min || Math.abs(max) * 0.05 || 1
				return [min - padding / 2, max + padding / 2]
			}
		}
	}, [accessor, seriesData])

	const minLimit = Number(limitStore[`${String(accessor)}Min` as keyof typeof limitStore])
	const maxLimit = Number(limitStore[`${String(accessor)}Max` as keyof typeof limitStore])

	const markLineData = useMemo(() => {
		const lines: Array<{
			yAxis: number
			lineStyle: {
				color: string
				width: number
				type: 'dashed' | 'dotted'
			}
		}> = []

		if (Number.isFinite(minLimit) && minLimit !== 0) {
			lines.push({
				yAxis: minLimit,
				lineStyle: {
					color: 'red',
					width: 2,
					type: 'dotted',
				},
			})
		}

		if (Number.isFinite(maxLimit) && maxLimit !== 0) {
			lines.push({
				yAxis: maxLimit,
				lineStyle: {
					color: 'red',
					width: 2,
					type: 'dashed',
				},
			})
		}

		return lines
	}, [minLimit, maxLimit])

	const option = useMemo<EChartsOption>(() => {
		return {
			title: {
				text: `${title} ${unit}`,
			},
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'cross',
				},
			},
			grid: {
				left: 10,
				right: 30,
				top: 65,
				bottom: 50,
			},
			xAxis: {
				type: 'time',
				axisLabel: {
					hideOverlap: true,
					showMaxLabel: true,
					showMinLabel: true,
					formatter: formatLocalDay,
				},
				splitLine: {
					show: true,
					lineStyle: {
						color: '#BBBBBB',
						width: 1,
					},
				},
			},
			yAxis: {
				type: 'value',
				min: yRange[0],
				max: yRange[1],
				axisLabel: {
					formatter: (value: number) => `${value.toFixed(2)}`,
				},
				splitLine: {
					show: true,
					lineStyle: {
						color: '#BBBBBB',
						width: 1,
					},
				},
			},
			dataZoom: [
				{
					type: 'inside',
					xAxisIndex: 0,
					zoomOnMouseWheel: true,
					moveOnMouseMove: true,
					moveOnMouseWheel: false,
				},
			],
			series: [
				{
					name: title,
					type: 'line',
					sampling: 'lttb',
					showSymbol: false,
					data: seriesData,
					lineStyle: {
						color,
						width: 2,
					},
					itemStyle: {
						color,
					},
					markLine:
						markLineData.length > 0
							? {
									silent: true,
									symbol: 'none',
									data: markLineData,
								}
							: undefined,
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
						if (params?.name === 'myLegend') {
							return 'Legendas'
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
					...(markLineData.length > 0
						? {
								myLegend: {
									show: true,
									title: 'Legenda',
									icon: 'path://M64 128h896v128H64zM64 448h896v128H64zM64 768h896v128H64z',
									onclick: () => {
										setShowLegend((state) => !state)
									},
								},
							}
						: {}),
				},
			},
			animation: false,
		}
	}, [title, unit, color, yRange, seriesData, markLineData, resetX])

	useEffect(() => {
		if (!chartInstance || !xRange) {
			return
		}

		if (lastUserRange.current?.[0] === xRange[0] && lastUserRange.current?.[1] === xRange[1]) {
			return
		}

		chartInstance.dispatchAction({
			type: 'dataZoom',
			startValue: xRange[0],
			endValue: xRange[1],
		})
	}, [chartInstance, xRange])

	return { showLegend, markLineData, option, lastUserRange, setChartInstance }
}
