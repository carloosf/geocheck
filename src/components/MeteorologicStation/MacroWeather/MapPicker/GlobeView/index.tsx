// import { useEffect, useRef } from 'react'
// import 'maplibre-gl/dist/maplibre-gl.css'
// import { MapboxOverlay as DeckOverlay, type MapboxOverlayProps } from '@deck.gl/mapbox'
// import { LucideLocateFixed } from 'lucide-react'
// import type { MapInstance, ViewState } from 'react-map-gl/maplibre'
// import { Map as MapLibre, useControl, useMap } from 'react-map-gl/maplibre'
// import { useMeteorologicStore } from '$/stores/meteorologicStore'
// import { GenerateMarker } from '$/utils/generateMarker'

// function DeckGLOverlay(props: MapboxOverlayProps) {
// 	const overlay = useControl(() => new DeckOverlay(props))
// 	const { current: map } = useMap()

// 	useEffect(() => {
// 		if (map) {
// 			map.flyTo({ center: [-90, 20], curve: 0.1, speed: 0.002 })
// 		}
// 	}, [map])

// 	overlay.setProps(props)
// 	return null
// }

// export function GlobePicker() {
// 	const { coordinates, setState } = useMeteorologicStore()
// 	const mapRef = useRef<MapInstance | null>(null)

// 	const INITIAL_VIEW_STATE: ViewState = {
// 		longitude: coordinates.lng,
// 		latitude: coordinates.lat,
// 		zoom: 14,
// 		pitch: 0,
// 		bearing: 0,
// 		padding: { top: 0, bottom: 0, left: 0, right: 0 },
// 	}

// 	return (
// 		<div
// 			style={{
// 				position: 'absolute',
// 				height: '100%',
// 				width: '100%',
// 				top: 0,
// 				left: 0,
// 				background: 'linear-gradient(0, #000, #223)',
// 			}}
// 		>
// 			<MapLibre
// 				ref={(ref) => {
// 					if (ref) {
// 						mapRef.current = ref.getMap()
// 					}
// 				}}
// 				reuseMaps
// 				projection='globe'
// 				id='map'
// 				attributionControl={false}
// 				initialViewState={INITIAL_VIEW_STATE}
// 				mapStyle='/map-styles/osm-raster.json'
// 				dragRotate={false}
// 				maxPitch={0}
// 				onClick={(info) => {
// 					if (!info.lngLat) return
// 					const { lng, lat } = info.lngLat
// 					setState('coordinates', { lng, lat })
// 					const map = info.target
// 					map.flyTo({
// 						center: [lng, lat],
// 						zoom: 14,
// 						speed: 0.8,
// 						curve: 1.5,
// 						easing: (t) => t,
// 					})
// 				}}
// 				onLoad={(e) => {
// 					e.target.flyTo({
// 						center: [coordinates.lng, coordinates.lat],
// 					})
// 				}}
// 			>
// 				{coordinates && (
// 					<GenerateMarker latitude={coordinates.lat} longitude={coordinates.lng}>
// 						<LucideLocateFixed className='cursor-pointer rounded-full bg-white/80  text-red-500 z-20 size-10 traaanslate-y-1/2' />
// 					</GenerateMarker>
// 				)}
// 				<DeckGLOverlay interleaved />
// 			</MapLibre>
// 			{coordinates && (
// 				<div className='absolute bottom-4 left-4 bg-black/70 text-white p-2 rounded'>
// 					Lon: {coordinates.lng.toFixed(6)} <br />
// 					Lat: {coordinates.lat.toFixed(6)}
// 				</div>
// 			)}
// 		</div>
// 	)
// }
