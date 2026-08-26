import type { ReactNode } from 'react'
import { Layout } from '$/components/Layout'
import { MapPicker } from '$/components/MeteorologicStation/MacroWeather/MapPicker'

export default function MeteorologicStationMacroWeatherLayout({
	children,
}: Readonly<{
	children: ReactNode
}>): ReactNode {
	return (
		<div className={'w-full h-dvh flex flex-row justify-start overflow-auto'}>
			<Layout title='Estação meteorológica'>{children}</Layout>
			<MapPicker />
		</div>
	)
}
