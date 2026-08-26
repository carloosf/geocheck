import type { IControl, Map as MapLibreMap } from 'maplibre-gl'
import { useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import type { ControlPosition } from 'react-map-gl/maplibre'
import { useControl } from 'react-map-gl/maplibre'
import { Filter } from '$/components/Svg/Filter'
import { Repeater } from '$/components/ui/Repeater/Repeater'
import type { ActivationStore, MeasurementStore } from '$/interfaces/stores'
import colorValue from '$/schemas/colorValue.json'
import { LegendBox } from '../LegendBox'

interface CustomNavigationControlProps {
	position?: ControlPosition
	storeKey: MeasurementStore['sensorMode']
	setState: ActivationStore['setState']
}

const generateNavigationControllerElements = (props: CustomNavigationControlProps) => {
	const repetitions = colorValue[props.storeKey].colorRange.length
	const colorDomain = colorValue[props.storeKey].realColorDomain

	return (
		<div className='flex flex-col-reverse justify-center items-center gap-2 px-3 py-2'>
			<Filter
				className='cursor-pointer'
				onClick={() => {
					props.setState('heatmapOptionsOpen', true)
				}}
			/>
			<p className='font-bold'>{colorDomain[0]}</p>
			<div className='flex flex-col-reverse border'>
				<Repeater times={repetitions}>
					{(key) => {
						const normalValues = colorValue[props.storeKey].colorRange[key].value
						const phValues = colorValue[props.storeKey].colorRange[key].value - 1
						return (
							<LegendBox
								key={key}
								color={colorValue[props.storeKey].colorRange[key].color}
								nextColor={colorValue[props.storeKey].colorRange[key + 1]?.color}
								value={props.storeKey === 'ph' ? phValues : normalValues}
							/>
						)
					}}
				</Repeater>
			</div>
			<p className='font-bold'>{colorDomain[1]}</p>
		</div>
	)
}

class CustomNavigationControlImpl implements IControl {
	container: HTMLElement
	_map?: MapLibreMap

	constructor() {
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
		return 'bottom-left'
	}
}

export function CustomLegendControl(props: CustomNavigationControlProps) {
	const rootRef = useRef<ReturnType<typeof createRoot> | null>(null)
	const controlRef = useRef<CustomNavigationControlImpl | null>(null)
	// Usa o hook useControl para adicionar nosso controle ao mapa
	const control = useControl(
		() => {
			const newControl = new CustomNavigationControlImpl()
			controlRef.current = newControl
			return newControl
		},
		{
			position: props.position ?? 'top-right',
		},
	)

	useEffect(() => {
		if (control.container && controlRef.current) {
			rootRef.current ??= createRoot(control.container)
			rootRef.current.render(generateNavigationControllerElements(props))
		}
	}, [control.container, props])

	// Esse componente não renderiza nada no DOM (é um side-effect)
	return null
}
