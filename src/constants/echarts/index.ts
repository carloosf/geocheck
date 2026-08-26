import type { Direction, GaugeConfig, PlotterAccessors } from '$/interfaces/plotter'
import type { ConfigLimitsGetResponse } from '$/interfaces/responses/config'
import type { Accessors, Measurement } from '$/interfaces/responses/measurements'

export const sensorsMetadata: Record<Exclude<Accessors<Measurement>, 'angle'>, GaugeConfig> = {
	temperature: {
		range: [0, 100],
		title: 'Temperatura',
		decimals: 1,
		splitNumber: 10,
	},
	counter: {
		range: [0, 200],
		title: 'Precipitação',
		decimals: 0,
		splitNumber: 10,
	},
	humidity: {
		range: [0, 100],
		title: 'Umidade',
		decimals: 1,
		splitNumber: 10,
	},
	moisture: {
		range: [0, 100],
		title: 'Umidade',
		decimals: 1,
		splitNumber: 10,
	},
	velocity: {
		range: [0, 10],
		title: 'Velocidade',
		decimals: 2,
		splitNumber: 10,
	},
	internalTemperature: {
		range: [0, 100],
		title: 'Temperatura interna',
		decimals: 1,
		splitNumber: 10,
	},
	ph: {
		range: [0, 14],
		title: 'pH',
		decimals: 2,
		splitNumber: 14,
	},
	conductivity: {
		range: [0, 20000],
		title: 'Condutividade Elétrica',
		decimals: 0,
		splitNumber: 10,
	},
	phosphorus: {
		range: [0, 2000],
		title: 'Fósforo',
		decimals: 0,
		splitNumber: 10,
	},
	nitrogen: {
		range: [0, 2000],
		title: 'Nitrogênio',
		decimals: 0,
		splitNumber: 10,
	},
	potassium: {
		range: [0, 2000],
		title: 'Potássio',
		decimals: 0,
		splitNumber: 10,
	},
}

export const microclimateMetadata: Record<
	PlotterAccessors,
	{
		title: string
		color: string
		unit: string
	}
> = {
	temperature: {
		color: '#15dfcb',
		title: 'Temperatura',
		unit: '°C',
	},
	angle: {
		color: '#15dfcb',
		title: 'Direção do vento',
		unit: '',
	},
	counter: {
		color: '#15dfcb',
		title: 'Precipitação',
		unit: 'mm',
	},
	humidity: {
		color: '#15dfcb',
		title: 'Umidade',
		unit: '%',
	},
	velocity: {
		color: '#15dfcb',
		title: 'Velocidade',
		unit: 'm/s',
	},
	internalTemperature: {
		color: '#15dfcb',
		title: 'Temperatura interna',
		unit: '°C',
	},
}

export const soloSensorsMetadata: Record<
	keyof ConfigLimitsGetResponse,
	{
		title: string
		color: string
		unit: string
	}
> = {
	temperature: {
		title: 'Temperatura do Solo',
		color: '#15dfcb',
		unit: '°C',
	},
	moisture: {
		title: 'Umidade do Solo',
		color: '#15dfcb',
		unit: '%',
	},
	ph: {
		title: 'pH',
		color: '#15dfcb',
		unit: '',
	},
	conductivity: {
		title: 'Condutividade',
		color: '#15dfcb',
		unit: 'S/m',
	},
	phosphorus: {
		title: 'Fósforo',
		color: '#15dfcb',
		unit: 'mg/kg',
	},
	nitrogen: {
		title: 'Nitrogênio',
		color: '#15dfcb',
		unit: 'mg/kg',
	},
	potassium: {
		title: 'Potássio',
		color: '#15dfcb',
		unit: 'mg/kg',
	},
}

export const GaugeColors = {
	track: '#e5e7eb',
	acceptable: '#dff',
	outsideAcceptable: '#FF6E76',
	value: '#dff',
	text: '#111827',
	mutedText: '#6b7280',
	limit: '#9ca3af',
}

export const gaugeMinimumSerie = {
	pointer: {
		show: false,
	},
	anchor: {
		show: false,
	},
	axisTick: {
		show: false,
	},
	splitLine: {
		show: false,
	},
	axisLabel: {
		show: false,
	},
	detail: {
		show: false,
	},
	title: {
		show: false,
	},
}

export const compassCollors = {
	cardinal: '#670012',
	intercardinal: '#215092',
	needle: '#fff',
	text: '#111827',
	cardinalText: '#fff',
	degreeText: '#111827',
	compassBackground: '#000',
	border: '#999',
	background: '#ffffff',
	center: '#000000',
	centerBorder: '#ffffff',
}

export const directions: Direction[] = [
	{
		text: 'NORTE',
		shortText: 'N',
		angle: 0,
		color: compassCollors.cardinal,
		cardinal: true,
	},
	{
		text: 'NORDESTE',
		shortText: 'NE',
		angle: 45,
		color: compassCollors.intercardinal,
		cardinal: false,
	},
	{
		text: 'LESTE',
		shortText: 'L',
		angle: 90,
		color: compassCollors.cardinal,
		cardinal: true,
	},
	{
		text: 'SUDESTE',
		shortText: 'SE',
		angle: 135,
		color: compassCollors.intercardinal,
		cardinal: false,
	},
	{
		text: 'SUL',
		shortText: 'S',
		angle: 180,
		color: compassCollors.cardinal,
		cardinal: true,
	},
	{
		text: 'SUDOESTE',
		shortText: 'SO',
		angle: 225,
		color: compassCollors.intercardinal,
		cardinal: false,
	},
	{
		text: 'OESTE',
		shortText: 'O',
		angle: 270,
		color: compassCollors.cardinal,
		cardinal: true,
	},
	{
		text: 'NOROESTE',
		shortText: 'NO',
		angle: 315,
		color: compassCollors.intercardinal,
		cardinal: false,
	},
]
