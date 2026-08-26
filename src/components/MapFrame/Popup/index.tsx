/* import { type MapViewState, WebMercatorViewport } from '@deck.gl/core' */
import { debounce } from 'lodash'
import { type ReactNode, useEffect, useState } from 'react'
import { tw } from './tw'

export function PopupOverlay({
	coordinate,
	viewState,
	children,
}: Readonly<{
	coordinate: [number, number]
	viewState: {
		longitude: number
		latitude: number
		zoom: number
		pitch: number
		bearing: number
	} & { width?: number; height?: number }
	children: ReactNode
}>): ReactNode {
	const [position, setPosition] = useState<{ left: number; top: number }>({
		left: Math.random() * 4000,
		top: Math.random() * 1000,
	})

	useEffect(
		debounce(() => {
			// const viewport = new WebMercatorViewport({
			// 	longitude: viewState.longitude,
			// 	latitude: viewState.latitude,
			// 	zoom: viewState.zoom,
			// 	pitch: viewState.pitch,
			// 	bearing: viewState.bearing,
			// 	width: viewState.width,
			// 	height: viewState.height,
			// })
			const [x, y] = [Math.random() * 4000, Math.random() * 1000] /* viewport.project(coordinate) */
			setPosition({ left: x, top: y })
		}, 0.001),
		[],
	)

	return (
		<div className={tw.container} style={{ top: `${position.top}px`, left: `${position.left}px` }}>
			{children}
		</div>
	)
}
