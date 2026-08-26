import 'maplibre-gl/dist/maplibre-gl.css'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Map as MapGL, type MapRef, type ViewState } from 'react-map-gl/maplibre'
import { useComponentSize } from '$/hooks/useComponentSize'
import { useSensorData } from '$/hooks/useSensorData'
import { tw } from '../tw'
import { ListMapMarkers } from './Markers'

export function ListMap(): ReactNode {
	const { data: sensors = [], isLoading } = useSensorData()
	const { width, height, ref } = useComponentSize()
	const mapRef = useRef<MapRef>(null)

	const [viewState, setViewState] = useState<ViewState>({
		longitude: sensors[0]?.longitude ?? Number(process.env.NEXT_PUBLIC_INIT_LONGITUDE) ?? 0,
		latitude: sensors[0]?.latitude ?? Number(process.env.NEXT_PUBLIC_INIT_LATITUDE) ?? 0,
		zoom: 8,
		pitch: 0,
		bearing: 0,
		padding: { top: 0 },
	})

	useEffect(() => {
		if (!isLoading && mapRef.current) {
			mapRef.current.resize()
		}
	}, [isLoading])

	return (
		<div ref={ref} className={tw.mapContainer}>
			<MapGL
				ref={mapRef}
				initialViewState={{ ...viewState }}
				onMoveEnd={(e) => setViewState(e.viewState)}
				attributionControl={false}
				style={{ width: width - 16, height: height - 16, borderRadius: 8 }}
				mapStyle='/map-styles/osm-raster.json'
			>
				<ListMapMarkers />
			</MapGL>
		</div>
	)
}
