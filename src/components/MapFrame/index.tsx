'use client'

import 'maplibre-gl/dist/maplibre-gl.css'
// import { DeckGL } from '@deck.gl/react'
// import type { DeckGLRef, MapViewState } from 'deck.gl'
import { debounce } from 'lodash'
import { DateTime } from 'luxon'
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
	AttributionControl,
	FullscreenControl,
	Map as MapGL,
	ScaleControl,
} from 'react-map-gl/maplibre'
import { useCounter } from '$/hooks/useCounter'
// import { useDebouncedHover } from '$/hooks/useDebounceOnHover'
import { useMeasurementData } from '$/hooks/useMeasurementData'
import type { MeasurementGetResponse } from '$/interfaces/responses/measurements'
import { useActivationStore } from '$/stores/activationStore'
import { useMeasurementsStore } from '$/stores/measurementStore'
// import { heatmapLayer } from '$/utils/mapLayers/heatmap'
// import { scatterplotLayer } from '$/utils/mapLayers/scatterplot'
import { Toast } from '../ui/Toast'
import { CustomLegendControl } from './Controls/LegendControl'
import { CustomNavigationControl } from './Controls/NavigationControl'
import { PopupOverlay } from './Popup'

export function MapFrame(): ReactNode {
	const { setState } = useActivationStore()
	const { sensorMode, day, hour } = useMeasurementsStore()
	let formattedDay = day
	if (day) {
		const dayTime = DateTime.fromFormat(day, 'yyyy-MM-dd')
		formattedDay = `${dayTime.day.toString().padStart(2, '0')}/${dayTime.month.toString().padStart(2, '0')}/${dayTime.year}`
	}
	const formattedHour = hour ? hour.split(':')[0].padStart(2, '0') : ''
	const { data: measurements = [], isError } = useMeasurementData({
		day: formattedDay,
		hour: formattedHour,
	})
	const mapContainerRef = useRef<HTMLDivElement | null>(null)
	const measurementsRef = useRef(measurements)
	const sensorModeRef = useRef(sensorMode)
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter(0)
	// const mapRef = useRef<DeckGLRef | null>(null)
	const [mapSize, setMapSize] = useState({ width: 0, height: 0 })
	const [viewState, setViewState] = useState(
		/* <MapVwState> */ {
			longitude: Number(process.env.NEXT_PUBLIC_INIT_LONGITUDE) || 0,
			latitude: Number(process.env.NEXT_PUBLIC_INIT_LATITUDE) || 0,
			zoom: 14,
			pitch: 0,
			bearing: 0,
		},
	)
	const [hoverInfo, setHoverInfo] = useState<{
		longitude: number
		latitude: number
		value: MeasurementGetResponse
	} | null>(null)

	// const debouncedOnHover = useDebouncedHover({
	// 	measurements,
	// 	sensorMode,
	// 	onHoverChange: setHoverInfo,
	// })

	// const layers = useMemo(
	// 	() => [
	// 		heatmapLayer(measurements, sensorMode),
	// 		scatterplotLayer(measurements, viewState, debouncedOnHover),
	// 	],
	// 	[measurements, sensorMode, viewState, debouncedOnHover],
	// )

	const renderPopup = useCallback(() => {
		if (!hoverInfo || !mapContainerRef.current) {
			return null
		}

		const getUnit = () => {
			const tableOfUnits = {
				temperature: ' °C',
				ph: '',
				moisture: '%',
				nitrogen: ' mg/kg',
				phosphorus: ' mg/kg',
				potassium: ' mg/kg',
			}
			return tableOfUnits[sensorMode]
		}

		const getEntity = () => {
			const tableOfEntities = {
				temperature: 'Temperatura',
				ph: 'pH',
				moisture: 'Umidade',
				phosphorus: 'Fósforo',
				nitrogen: 'Nitrogênio',
				potassium: 'Potássio',
			}
			return tableOfEntities[sensorMode]
		}

		return (
			<PopupOverlay
				coordinate={[hoverInfo.longitude, hoverInfo.latitude]}
				viewState={{
					...viewState,
					width: mapSize.width,
					height: mapSize.height,
				}}
			>
				<div>
					<div className='flex flex-row '>
						<p className='font-bold mr-1'>Latitude:</p>
						{Number(hoverInfo.latitude).toFixed(4)},
					</div>
					<div className='flex flex-row '>
						<p className='font-bold mr-1'>Longitude:</p>
						{Number(hoverInfo.longitude).toFixed(4)},
					</div>
					<div className='flex flex-row '>
						<p className='font-bold mr-1'>{getEntity()}:</p>
						{Number(hoverInfo.value[sensorMode]).toFixed(2)}
						{getUnit()}
					</div>
				</div>
			</PopupOverlay>
		)
	}, [viewState, hoverInfo, mapSize, sensorMode])

	const debounceOnViewSatetChange = useCallback(
		debounce(
			({ viewState: newViewState }: { viewState: typeof viewState }) =>
				setViewState({ ...newViewState, zoom: Math.round(newViewState.zoom) }),
			0.001,
		),
		[],
	)

	useEffect(() => {
		setViewState((prevState) => ({
			...prevState,
			longitude: measurements[0]?.sensor.longitude ?? prevState.longitude,
			latitude: measurements[0]?.sensor.latitude ?? prevState.latitude,
		}))
	}, [measurements])

	useEffect(() => {
		measurementsRef.current = measurements
		sensorModeRef.current = sensorMode
	}, [measurements, sensorMode])

	useEffect(() => {
		if (!mapContainerRef.current) return

		const resizeObserver = new ResizeObserver(([entry]) => {
			const { width, height } = entry.contentRect
			setMapSize({ width, height })
		})

		resizeObserver.observe(mapContainerRef.current)

		return () => resizeObserver.disconnect()
	}, [])

	useEffect(() => {
		if (isError) {
			setCount(1800)
			setRequestOk(false)
			setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
		}
	}, [isError, setCount])

	return (
		<div
			ref={mapContainerRef}
			onContextMenu={(e) => e.preventDefault()}
			className='w-full h-full relative'
			role='application'
		>
			<Toast
				requestOk={requestOk}
				requestConfirmation={requestConfirmation}
				setRequestOk={setRequestOk}
				count={count}
				setCount={setCount}
			/>
			<MapGL
				viewState={{
					...viewState,
					width: mapSize?.width ?? 1200,
					height: mapSize?.height ?? 600,
					padding: { bottom: 0, top: 0, left: 0, right: 0 },
					bearing: Number(viewState.bearing),
					pitch: Number(viewState.pitch),
				}}
				attributionControl={false}
				mapStyle='/map-styles/osm-raster.json'
			>
				{/* <DeckGL
					viewState={viewState}
					onViewStateChange={debounceOnViewSatetChange}
					controller={{
						keyboard: false,
					}}
					layers={layers}
					ref={mapRef}
				> */}
				<AttributionControl compact />
				<FullscreenControl />
				<CustomLegendControl storeKey={sensorMode} setState={setState} position='top-left' />
				<CustomNavigationControl
					onCompassClick={() => {
						setViewState((prev) => ({
							...prev,
							bearing: 0,
						}))
					}}
					onZoomOutClick={() => {
						setViewState((prev) => ({ ...prev, zoom: prev.zoom - 1 }))
					}}
					onZoomInClick={() => {
						setViewState((prev) => ({ ...prev, zoom: prev.zoom + 1 }))
					}}
					bearing={viewState.bearing}
				/>
				<ScaleControl style={{ backgroundColor: '#0000' }} />
				{renderPopup()}
				{/* </DeckGL> */}
			</MapGL>
		</div>
	)
}
