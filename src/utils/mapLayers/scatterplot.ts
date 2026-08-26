// import { ScatterplotLayer } from '@deck.gl/layers'
// import type { PickingInfo } from 'deck.gl'
import type { DebouncedFunc } from 'lodash'
import type { MeasurementGetResponse } from '$/interfaces/responses/measurements'

const resizeScatterPlots = (zoom: number) => {
	const limitZoom = zoom > 20 ? 20 : zoom

	const compensationTable = {
		20: 1,
		19: 2,
		18: 4,
		17: 8,
		16: 16,
		15: 32,
		14: 64,
		13: 128,
		12: 256,
		11: 512,
		10: 1024,
		9: 2048,
		8: 4096,
		7: 8192,
		6: 16384,
		5: 32768,
		4: 65536,
		3: 131072,
		2: 262144,
		1: 524288,
	}

	return compensationTable[limitZoom as keyof typeof compensationTable]
}

// export const scatterplotLayer = (
// 	measurements: Array<MeasurementGetResponse>,
// 	viewState: {
// 		longitude: number
// 		latitude: number
// 		zoom: number
// 	},
// 	debouncedOnHover: DebouncedFunc<(info: PickingInfo, getRadius: number) => Promise<void>>,
// ) => {
// 	const getRadius = resizeScatterPlots(viewState.zoom)
// 	return new ScatterplotLayer<MeasurementGetResponse>({
// 		id: 'ScatterplotLayer',
// 		data: measurements,
// 		visible: !!measurements.length,
// 		getPosition: (measurement: MeasurementGetResponse) => [
// 			measurement.sensor.longitude,
// 			measurement.sensor.latitude,
// 		],
// 		getRadius: getRadius,
// 		pickable: true,
// 		onHover: (info) => {
// 			debouncedOnHover(info, getRadius)
// 			return true
// 		},
// 		getFillColor: [255, 140, 0, 0],
// 		getLineColor: [0, 0, 0, 0],
// 		getLineWidth: 10,
// 		updateTriggers: {
// 			getRadius: viewState.zoom,
// 		},
// 	})
// }
