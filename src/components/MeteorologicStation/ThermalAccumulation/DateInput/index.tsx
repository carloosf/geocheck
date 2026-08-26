'use client'

import { LucideCalendarRange } from 'lucide-react'
import { useRef } from 'react'

export function DateInput({
	value,
	onChange,
}: {
	value: string
	onChange: (date: string) => void
}) {
	const inputRef = useRef<HTMLInputElement>(null)
	return (
		<div className='flex flex-row px-4 py-2 gap-2'>
			<LucideCalendarRange
				className='cursor-pointer'
				onClick={() => {
					inputRef.current?.showPicker()
				}}
			/>
			<input
				ref={inputRef}
				type='date'
				className='outline-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none'
				value={value}
				onChange={(e) => onChange(e.target.value)}
			/>
		</div>
	)
}
