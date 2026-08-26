// import { type Color, HeatmapLayer } from 'deck.gl'
// import type { MeasurementGetResponse } from '$/interfaces/responses/measurements'
// import type { MeasurementStore } from '$/interfaces/stores'
// import colorValue from '$/schemas/colorValue.json'

// interface ColorRangeTable {
// 	temperature: Array<Color>
// 	moisture: Array<Color>
// 	ph: Array<Color>
// 	nitrogen: Array<Color>
// 	phosphorus: Array<Color>
// 	potassium: Array<Color>
// }

// interface ColorDomainTable {
// 	temperature: [number, number]
// 	moisture: [number, number]
// 	ph: [number, number]
// 	nitrogen: [number, number]
// 	phosphorus: [number, number]
// 	potassium: [number, number]
// }

// type typedColorRange = [number, number, number] | [number, number, number, number]

// const getColorRange = (key: MeasurementStore['sensorMode']) => {
// 	const colorRangeTable: ColorRangeTable = {
// 		temperature: colorValue.temperature.colorRange.map((color) => color.color as typedColorRange),
// 		moisture: colorValue.moisture.colorRange.map((color) => color.color as typedColorRange),
// 		ph: colorValue.ph.colorRange.map((color) => color.color as typedColorRange),
// 		nitrogen: colorValue.nitrogen.colorRange.map((color) => color.color as typedColorRange),
// 		phosphorus: colorValue.phosphorus.colorRange.map((color) => color.color as typedColorRange),
// 		potassium: colorValue.potassium.colorRange.map((color) => color.color as typedColorRange),
// 	}

// 	return colorRangeTable[key]
// }

// const getColorDomain = (key: MeasurementStore['sensorMode']) => {
// 	const colorRangeTable: ColorDomainTable = {
// 		temperature: colorValue.temperature.colorDomain as [number, number],
// 		moisture: colorValue.moisture.colorDomain as [number, number],
// 		ph: colorValue.ph.colorDomain as [number, number],
// 		nitrogen: colorValue.nitrogen.colorDomain as [number, number],
// 		potassium: colorValue.potassium.colorDomain as [number, number],
// 		phosphorus: colorValue.phosphorus.colorDomain as [number, number],
// 	}

// 	return colorRangeTable[key]
// }

// export const heatmapLayer = (
// 	measurements: Array<MeasurementGetResponse>,
// 	key: MeasurementStore['sensorMode'],
// ) => {
// 	const adjustedPh = measurements.map((measurement) => ({
// 		...measurement,
// 		ph: Number(measurement.ph) + 1,
// 	}))
// 	return new HeatmapLayer<MeasurementGetResponse>({
// 		id: 'HeatmapLayer',
// 		data: adjustedPh,
// 		colorRange: getColorRange(key),
// 		colorDomain: getColorDomain(key),
// 		aggregation: 'MEAN',
// 		weightsTextureSize: 512,
// 		visible: !!measurements.length,
// 		pickable: true,
// 		autoHighlight: true,
// 		getPosition: (measurement: MeasurementGetResponse) => [
// 			measurement.sensor.longitude,
// 			measurement.sensor.latitude,
// 		],
// 		getWeight: (measurement: MeasurementGetResponse) => Number(measurement[key]),
// 		radiusPixels: 20,
// 	})
// }
