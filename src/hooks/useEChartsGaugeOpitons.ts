import type { EChartsOption } from 'echarts'
import { useMemo } from 'react'
import { GaugeColors, gaugeMinimumSerie, sensorsMetadata } from '$/constants/echarts'
import type { Accessors, Measurement } from '$/interfaces/responses/measurements'
import { useLimitsStore } from '$/stores/limitStore'
import { createGaugeZones, formatGaugeValue, isValueAcceptable } from '$/utils/echart/gauge'

export function useEChartsGaugeOpitons({
	accessor,
	unit,
	color,
	angle,
}: {
	accessor: Exclude<Accessors<Measurement>, 'angle'>
	unit: string
	color: string
	angle: number
}) {
	const config = sensorsMetadata[accessor]
	const value = Number.isFinite(angle) ? angle : config.range[0]
	const [min, max] = config.range
	const gaugeValue = Math.min(max, Math.max(min, value))
	const minLimit = useLimitsStore((state) => state[`${accessor}Min`])
	const maxLimit = useLimitsStore((state) => state[`${accessor}Max`])
	const acceptableRange: [number, number] = useMemo(
		() => [Number(minLimit), Number(maxLimit || max)],
		[minLimit, maxLimit, max],
	)
	const valueIsAcceptable = isValueAcceptable(value, acceptableRange)
	const capEndColor =
		acceptableRange[1] === max ? GaugeColors.acceptable : GaugeColors.outsideAcceptable
	const zones = useMemo(
		() => createGaugeZones(config.range, acceptableRange),
		[config.range, acceptableRange],
	)
	const option = useMemo<EChartsOption>(() => {
		const valueColor = valueIsAcceptable ? color : '#ff766b'
		const commonGauge = {
			min,
			max,
			startAngle: 225,
			endAngle: -45,
			center: ['50%', '54%'],
			radius: '80%',
		}
		return {
			animation: true,
			animationDuration: 500,
			animationDurationUpdate: 500,
			animationEasing: 'cubicOut',
			animationEasingUpdate: 'cubicOut',
			title: {
				show: true,
				text: config.title,
				left: 'center',
				top: 4,
				textStyle: {
					color: GaugeColors.text,
					fontFamily: 'Sen, sans-serif',
					fontSize: 24,
					fontWeight: 500,
				},
			},
			series: [
				//#region Série 1
				{
					type: 'gauge',
					...commonGauge,
					axisLine: {
						roundCap: true,
						lineStyle: {
							width: 24,
							color: [[1, capEndColor]],
						},
					},
					progress: {
						show: false,
					},
					...gaugeMinimumSerie,
				},
				//#region Série 2
				{
					type: 'gauge',
					...commonGauge,
					axisLine: {
						lineStyle: {
							width: 24,
							color: zones,
						},
					},
					progress: {
						show: false,
					},
					...gaugeMinimumSerie,
				},
				//#region Série 3
				{
					type: 'gauge',
					...commonGauge,
					axisLine: {
						show: false,
					},
					progress: {
						show: true,
						width: 24,
						roundCap: true,
						itemStyle: {
							color: valueColor,
							shadowBlur: 10,
							shadowColor: `${valueColor}da`,
							shadowOffsetX: 0,
							shadowOffsetY: 0,
							borderColor: '#ffffff5a',
							borderWidth: 2,
						},
					},
					...gaugeMinimumSerie,
					data: [
						{
							value: gaugeValue,
						},
					],
				},
				//#region Série 4
				{
					type: 'gauge',
					...commonGauge,
					axisLine: {
						show: false,
					},
					progress: {
						show: true,
						width: 4,
						roundCap: true,
						itemStyle: {
							color: '#fff',
							shadowBlur: 8,
							shadowColor: '#fff',
							shadowOffsetX: 0,
							shadowOffsetY: 0,
							borderColor: '#ffffff5a',
							borderWidth: 2,
						},
					},
					...gaugeMinimumSerie,
					data: [
						{
							value: gaugeValue,
						},
					],
				},
				//#region Série 5
				{
					type: 'gauge',
					...commonGauge,
					axisLine: {
						show: false,
					},
					progress: {
						show: false,
					},
					pointer: {
						show: true,
						length: '62%',
						width: 5,
						itemStyle: {
							color: valueColor,
							shadowBlur: 6,
							shadowColor: `${valueColor}da`,
							shadowOffsetX: 0,
							shadowOffsetY: 0,
						},
					},
					anchor: {
						show: true,
						size: 12,
						itemStyle: {
							color: valueColor,
							borderColor: valueColor,
							borderWidth: 8,
							shadowBlur: 6,
							shadowColor: `${valueColor}da`,
							shadowOffsetX: 0,
							shadowOffsetY: 0,
						},
					},
					axisTick: {
						show: true,
						distance: 14,
						length: 10,
						splitNumber: 5,
						lineStyle: {
							color: '#333',
							width: 2,
						},
					},
					splitNumber: config.splitNumber,
					splitLine: {
						show: true,
						distance: 14,
						length: 16,
						lineStyle: {
							color: '#333',
							width: 4,
						},
					},
					axisLabel: {
						show: true,
						distance: 14,
						color: GaugeColors.mutedText,
						fontSize: 14,
						formatter: (axisValue: number) => {
							if (axisValue < acceptableRange[0]) {
								return `{low|${axisValue}}`
							}
							if (axisValue > acceptableRange[1]) {
								return `{high|${axisValue}}`
							}
							return `{acceptable|${axisValue}}`
						},
						rich: {
							low: {
								color: '#ef4444',
								fontSize: 10,
							},
							acceptable: {
								color: '#10b981',
								fontSize: 10,
							},
							high: {
								color: '#ef4444',
								fontSize: 10,
							},
						},
					},
					detail: {
						show: true,
						valueAnimation: false,
						offsetCenter: [0, '30%'],
						fontSize: 24,
						fontWeight: 600,
						color: valueColor,
						formatter: () => formatGaugeValue(value, config.decimals ?? 0, unit),
					},
					title: {
						show: false,
					},
					data: [
						{
							value: gaugeValue,
						},
					],
				},
			],
		}
	}, [
		config,
		gaugeValue,
		value,
		valueIsAcceptable,
		capEndColor,
		zones,
		color,
		unit,
		min,
		max,
		acceptableRange,
	])

	return option
}
