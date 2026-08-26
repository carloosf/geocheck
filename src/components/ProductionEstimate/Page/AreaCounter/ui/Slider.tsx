import * as SliderPrimitive from '@radix-ui/react-slider'
import type { ComponentProps } from 'react'
import { tw } from './tw'

function Slider({
	defaultValue,
	value,
	min = 0,
	max = 100,
	...props
}: Readonly<ComponentProps<typeof SliderPrimitive.Root>>) {
	return (
		<SliderPrimitive.Root
			data-slot='slider'
			defaultValue={defaultValue}
			value={value}
			min={min}
			max={max}
			className={tw.slider}
			{...props}
		>
			<SliderPrimitive.Track data-slot='slider-track' className={tw.sliderTrack}>
				<SliderPrimitive.Range data-slot='slider-range' className={tw.sliderRange} />
			</SliderPrimitive.Track>
			<SliderPrimitive.Thumb data-slot='slider-thumb' className={tw.sliderThumb} />
		</SliderPrimitive.Root>
	)
}

export { Slider }
