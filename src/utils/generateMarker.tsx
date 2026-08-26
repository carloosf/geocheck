import type { ReactNode } from 'react'
import { Marker } from 'react-map-gl/maplibre'

export function GenerateMarker({
	children,
	longitude,
	latitude,
	onClick,
	className,
}: {
	children: ReactNode
	latitude: number
	longitude: number
	className?: string
	onClick?: () => void
}) {
	return (
		<Marker
			latitude={latitude}
			longitude={longitude}
			onClick={onClick}
			anchor='bottom'
			className={className}
		>
			{children}
		</Marker>
	)
}
