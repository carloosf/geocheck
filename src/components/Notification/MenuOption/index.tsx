'use client'

import type { ReactNode } from 'react'
import { useNotificationFilter } from '$/hooks/useNotificationFIlter'
import { useActivationStore } from '$/stores/activationStore'
import { useNotificationsFilterStore } from '$/stores/notificationsFilterStore'
import { getText } from '../constants'
import { tw } from './tw'

export function NotificationsMenuOption(): ReactNode {
	const { NotificationsOptionsOpen, setState: setNotificationsOptionsOpen } = useActivationStore()
	const {
		endDay,
		endHour,
		startDay,
		startHour,
		notificationType,
		setState: setFilter,
	} = useNotificationsFilterStore()
	const { filterNotifications } = useNotificationFilter()

	const selectFilters: () => Promise<void> = async () => {
		filterNotifications()
		setNotificationsOptionsOpen('NotificationsOptionsOpen', false)
	}

	return (
		<div dir='rtl' className={`${NotificationsOptionsOpen ? '' : 'invisible'} ${tw.container}`}>
			<div
				dir='ltr'
				className={`${NotificationsOptionsOpen ? 'w-3/10 min-w-78' : 'w-0'} ${tw.sidemenu}`}
			>
				<div
					className={`${NotificationsOptionsOpen ? '' : 'hidden'} flex flex-col justify-start gap-2.5`}
				>
					<div className={tw.inputSection}>
						<p className={tw.inputLabel}>Sensor</p>
						<div className={tw.selector}>
							<select
								className='w-full outline-none'
								name='notificationType'
								id='notificationType'
								onChange={(e) => {
									setFilter('notificationType', e.target.value)
								}}
								value={notificationType}
							>
								<option value=''>Todos os tipos de notificação</option>
								{Object.entries(getText).map((keyValue) => (
									<option key={keyValue[0]} value={keyValue[0]}>
										{keyValue[1]}
									</option>
								))}
							</select>
						</div>
					</div>
					<div className={tw.inputSection}>
						<p className={tw.inputLabel}>Depois de:</p>
						<div className='w-full flex flex-row justify-between items-center'>
							<input
								className={tw.input}
								type='date'
								name='day'
								id='day'
								value={startDay}
								onChange={(e) => {
									setFilter('startDay', e.target.value)
								}}
							/>
							<input
								className={tw.input}
								type='time'
								step={3600}
								name='hour'
								id='hour'
								value={startHour}
								onChange={(e) => {
									setFilter('startHour', e.target.value)
								}}
							/>
						</div>
					</div>
					<div className={tw.inputSection}>
						<p className={tw.inputLabel}>Antes de:</p>
						<div className='w-full flex flex-row justify-between items-center'>
							<input
								className={tw.input}
								type='date'
								name='day'
								id='day'
								value={endDay}
								onChange={(e) => {
									setFilter('endDay', e.target.value)
								}}
							/>
							<input
								className={tw.input}
								type='time'
								step={3600}
								name='hour'
								id='hour'
								value={endHour}
								onChange={(e) => {
									setFilter('endHour', e.target.value)
								}}
							/>
						</div>
					</div>
				</div>
				<div className={`${NotificationsOptionsOpen ? '' : 'hidden'} ${tw.buttonContainer}`}>
					<button type='button' className={tw.button} onClick={selectFilters}>
						Selecionar
					</button>
				</div>
			</div>
			<button
				aria-label='close out'
				type='button'
				className={`${NotificationsOptionsOpen ? 'w-full' : 'w-0'} ${tw.menuBackground}`}
				onClick={() => {
					setNotificationsOptionsOpen('NotificationsOptionsOpen', false)
				}}
				onKeyUp={(e) => {
					if (e.key === 'Enter') {
						setNotificationsOptionsOpen('NotificationsOptionsOpen', false)
					}
				}}
			/>
		</div>
	)
}
