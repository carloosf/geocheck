import type { IControl, Map as MapLibreMap } from 'maplibre-gl'
import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import type { ControlPosition } from 'react-map-gl/maplibre'
import { useControl } from 'react-map-gl/maplibre'

interface CustomNavigationControlProps {
	onCompassClick?: () => void
	onZoomInClick?: () => void
	onZoomOutClick?: () => void
	position?: ControlPosition
	bearing?: number
}

const generateNavigationControllerElements = (
	onCompassClick?: () => void,
	onZoomInClick?: () => void,
	onZoomOutClick?: () => void,
	bearing?: number,
) => {
	return (
		<div className='maplibregl-ctrl-icon'>
			<button
				className='maplibregl-ctrl-zoom-in'
				type='button'
				title='Zoom in'
				aria-label='Zoom in'
				aria-disabled='false'
				onClick={onZoomInClick}
			>
				<span className='maplibregl-ctrl-icon' aria-hidden='true' />
			</button>
			<button
				className='maplibregl-ctrl-zoom-out'
				type='button'
				title='Zoom out'
				aria-label='Zoom out'
				aria-disabled='false'
				onClick={onZoomOutClick}
			>
				<span className='maplibregl-ctrl-icon' aria-hidden='true' />
			</button>
			<button
				className='maplibregl-ctrl-compass'
				type='button'
				title='Reset bearing to north'
				aria-label='Reset bearing to north'
				onClick={onCompassClick}
			>
				<span
					className='maplibregl-ctrl-icon'
					aria-hidden='true'
					style={{ transform: `rotate(${bearing ?? 0}deg)` }}
				/>
			</button>
		</div>
	)
}

class CustomNavigationControlImpl implements IControl {
	container: HTMLElement
	onCompassClick: () => void
	onZoomInClick: () => void
	onZoomOutClick: () => void
	bearing?: number
	_map?: MapLibreMap

	constructor(
		options: {
			onCompassClick?: () => void
			onZoomInClick?: () => void
			onZoomOutClick?: () => void
			bearing?: number
		} = {},
	) {
		this.onCompassClick = options.onCompassClick || (() => {})
		this.onZoomInClick = options.onZoomInClick || (() => {})
		this.onZoomOutClick = options.onZoomOutClick || (() => {})
		this.bearing = options.bearing
		// Cria o container do controle
		this.container = document.createElement('div')
		this.container.className = 'maplibregl-ctrl maplibregl-ctrl-group'
	}

	onAdd(map: MapLibreMap) {
		this._map = map
		return this.container
	}

	onRemove() {
		if (this.container.parentNode) {
			this.container.parentNode?.removeChild(this.container)
		}
		this._map = undefined
	}

	// Opcional: define a posição padrão (usado pelo hook useControl)
	getDefaultPosition(): ControlPosition {
		return 'top-right'
	}
}

export function CustomNavigationControl(props: CustomNavigationControlProps) {
	const rootRef = useRef<ReturnType<typeof createRoot> | null>(null)
	const controlRef = useRef<CustomNavigationControlImpl | null>(null)
	// Usa o hook useControl para adicionar nosso controle ao mapa
	const control = useControl(
		() => {
			const newControl = new CustomNavigationControlImpl({
				onCompassClick: props.onCompassClick,
				onZoomInClick: props.onZoomInClick,
				onZoomOutClick: props.onZoomOutClick,
				bearing: props.bearing,
			})
			controlRef.current = newControl
			return newControl
		},
		{
			position: props.position ?? 'top-right',
		},
	)

	useEffect(() => {
		if (control.container && controlRef.current) {
			controlRef.current.bearing = props.bearing
			rootRef.current ??= createRoot(control.container)
			rootRef.current.render(
				generateNavigationControllerElements(
					props.onCompassClick,
					props.onZoomInClick,
					props.onZoomOutClick,
					props.bearing,
				),
			)
		}
	}, [
		control.container,
		props.onCompassClick,
		props.onZoomOutClick,
		props.onZoomInClick,
		props.bearing,
	])

	// Esse componente não renderiza nada no DOM (é um side-effect)
	return null
}
