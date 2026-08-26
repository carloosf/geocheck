'use client'
import { LucideFilter, LucideSearch } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useActivationStore } from '$/stores/activationStore'
import { useNotificationsFilterStore } from '$/stores/notificationsFilterStore'
import { useNotificationsStore } from '$/stores/notificationsStore'

export function NotificationSearch() {
	const { setState } = useActivationStore()
	const { limit, notifications, setState: setNotificationsState } = useNotificationsStore()
	const { byText, setState: setNotificationsFilter, resetState } = useNotificationsFilterStore()
	const [limitState, setLimitState] = useState(limit)

	useEffect(() => {
		const delayInputTimerId = setTimeout(() => {
			setNotificationsState('limit', Math.min(limitState, 50))
		}, 500)

		return () => clearTimeout(delayInputTimerId)
	}, [limitState, setNotificationsState])

	return (
		<div
			id='searchArea'
			className='w-full sticky bg-white flex flex-row justify-between items-center gap-4'
		>
			<div className='relative flex flex-row-reverse justify-start items-center rounded-lg px-2 size-full border-2 border-gray-200'>
				<input
					type='text'
					id='searchItems'
					name='searchItems'
					placeholder='Buscar Notificações'
					className='size-full rounded-lg outline-none bg-white p-2 text-sm'
					value={byText}
					onChange={(e) => {
						setNotificationsFilter('byText', e.target.value)
					}}
					onKeyDown={(e) => {
						if (e.key === 'Tab') {
							if (e.currentTarget.value === '') return
							e.preventDefault()
							const marksNodeList = document.getElementsByTagName('mark')
							const marks = Array.from(marksNodeList)

							if (e.shiftKey) {
								marks[marks.length - 1].focus()
								return
							}
							marks[0].focus()
							return
						}
					}}
				/>
				<LucideSearch className='size-6 text-gray-400' />
			</div>
			<p>Itens:</p>
			<input
				className='h-full border-2 border-gray-200 rounded-lg px-2'
				type='number'
				name='items'
				id='items'
				min={5}
				max={50}
				step={5}
				value={limitState}
				onChange={(e) => setLimitState(Number(e.target.value.replace(/\D/, '')))}
			/>
			<div className='w-fit rounded-lg flex flex-row justify-center items-center gap-0.5 border-2 border-gray-200 bg-white p-1'>
				<LucideFilter
					className='size-4 mr-1 cursor-pointer hover:text-gray-600 hover:scale-125'
					onClick={() => setState('NotificationsOptionsOpen', true)}
				/>
				<button
					type='button'
					className='bg-white text-sm text-nowrap border-2 pl-1 border-l-gray-200 border-transparent cursor-pointer hover:underline'
					onClick={() => {
						setNotificationsState('filtredNotifications', notifications)
						resetState()
					}}
				>
					Limpar Filtros
				</button>
			</div>
		</div>
	)
}
