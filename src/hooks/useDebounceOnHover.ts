// import type { PickingInfo } from 'deck.gl'
// import { debounce } from 'lodash'
// import { useEffect, useMemo, useRef } from 'react'

// import type { MeasurementGetResponse } from '$/interfaces/responses/measurements'
// import type { SensorMode } from '$/interfaces/stores'
// import { computeAverageAt } from '$/utils/scatterplot/computeAverageAt'

// interface HoverInfo {
// 	longitude: number
// 	latitude: number
// 	value: MeasurementGetResponse
// }

// interface UseDebouncedHoverParams {
// 	measurements: MeasurementGetResponse[]
// 	sensorMode: SensorMode
// 	delay?: number
// 	onHoverChange: (info: HoverInfo | null) => void
// }

// export function useDebouncedHover({
// 	measurements,
// 	sensorMode,
// 	delay = 200,
// 	onHoverChange,
// }: UseDebouncedHoverParams) {
// 	const measurementsRef = useRef(measurements)
// 	const sensorModeRef = useRef(sensorMode)
// 	const onHoverChangeRef = useRef(onHoverChange)

// 	useEffect(() => {
// 		measurementsRef.current = measurements
// 	}, [measurements])

// 	useEffect(() => {
// 		sensorModeRef.current = sensorMode
// 	}, [sensorMode])

// 	useEffect(() => {
// 		onHoverChangeRef.current = onHoverChange
// 	}, [onHoverChange])

// 	const debouncedOnHover = useMemo(
// 		() =>
// 			debounce((info: PickingInfo, getRadius: number) => {
// 				if (!info.coordinate) {
// 					onHoverChangeRef.current(null)
// 					return
// 				}

// 				const avg = computeAverageAt(
// 					info.coordinate,
// 					measurementsRef.current,
// 					sensorModeRef.current,
// 					getRadius,
// 				)

// 				onHoverChangeRef.current(
// 					avg
// 						? {
// 								longitude: info.coordinate[0],
// 								latitude: info.coordinate[1],
// 								value: {
// 									...info.object,
// 									[sensorModeRef.current]: avg,
// 								},
// 							}
// 						: null,
// 				)
// 			}, delay),
// 		[delay],
// 	)

// 	useEffect(() => {
// 		return () => {
// 			debouncedOnHover.cancel()
// 		}
// 	}, [debouncedOnHover])

// 	return debouncedOnHover
// }
