'use client'

import { DateTime } from 'luxon'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { GrapeLoader } from '$/components/ui/GrapeLoading'
import { useNotificationFilter } from '$/hooks/useNotificationFIlter'
import { useNotificationsFilterStore } from '$/stores/notificationsFilterStore'
import { useNotificationsStore } from '$/stores/notificationsStore'
import { highlightText, removeHighlights } from '$/utils/highlightText'
import { getIcon, getText } from '../constants'
import { TableFooter } from './Footer'
import { tw } from './tw'

export function NotificationTable(): ReactNode {
	const { filtredNotifications } = useNotificationsStore()
	const { filterNotifications } = useNotificationFilter()
	const { byText } = useNotificationsFilterStore()
	const [loading, setLoading] = useState(true)
	const tableRef = useRef<HTMLTableElement>(null)
	const bodyRef = useRef<HTMLTableSectionElement>(null)

	useEffect(() => {
		filterNotifications()
	}, [filterNotifications])

	useEffect(() => {
		if (!bodyRef.current) return
		removeHighlights(bodyRef.current)
		if (!byText.trim()) return
		const regex = new RegExp(`(${byText})`, 'gi')
		highlightText(bodyRef.current, regex)

		return () => {
			if (!bodyRef.current) return
			removeHighlights(bodyRef.current)
		}
	}, [byText])

	if (!loading && filtredNotifications.length === 0) {
		return (
			<>
				<div className='w-full h-48 flex justify-center items-center'>
					<p className='text-gray-500'>Nenhuma notificação encontrada.</p>
				</div>
				<TableFooter setLoading={setLoading} />
			</>
		)
	}

	return (
		<div className='size-full relative'>
			{loading && (
				<div
					className={
						'absolute top-0 left-0 inset-0 bg-white opacity-75 flex justify-center items-center z-10'
					}
					style={{ height: tableRef.current?.offsetHeight }}
				>
					<GrapeLoader />
				</div>
			)}
			<div id='table' ref={tableRef} className={`${tw.table}`}>
				<div id='headerRow' className={`${tw.headerRow}`}>
					<div id='headerCellDate' className={`${tw.headerCell}`}>
						<p id='headerTextDate' className={`${tw.headerText}`}>
							Data/Hora
						</p>
					</div>
					<div id='headerCellType' className={`${tw.headerCell}`}>
						<p id='headerTextType' className={`${tw.headerText}`}>
							Tipo
						</p>
					</div>
					<div id='headerCellMessage' className={`${tw.headerCell}`}>
						<p id='headerTextMessage' className={`${tw.headerText}`}>
							Mensagem
						</p>
					</div>
				</div>
				<div id='body' ref={bodyRef} className={`${tw.body}`}>
					{filtredNotifications.map((notification) => {
						return (
							<div id='bodyRow' className={`${tw.bodyRow}`} key={notification.id}>
								<div id={`bodyCell-1-${notification.id}`} className={`${tw.bodyCell}`}>
									<p id={`bodyText-1-${notification.id}`} className={`${tw.bodyText}`}>
										{DateTime.fromISO(notification.timestamp.toString(), {
											zone: 'America/Sao_Paulo',
										}).toFormat("dd/MM/yyyy' 'HH:mm")}
									</p>
								</div>
								<div id={`bodyCell-2-${notification.id}`} className={`${tw.bodyCell}`}>
									<p id={`bodyText-2-${notification.id}`} className={`${tw.bodyText}`}>
										{getIcon[notification.type.toLowerCase() as keyof typeof getIcon]}&nbsp;
										{getText[notification.type.toLowerCase() as keyof typeof getText]}
									</p>
								</div>
								<div id={`bodyCell-3-${notification.id}`} className={`${tw.bodyCell}`}>
									<p id={`bodyText-3-${notification.id}`} className={`${tw.bodyText}`}>
										{notification.message}
									</p>
								</div>
							</div>
						)
					})}
				</div>
			</div>
			<TableFooter setLoading={setLoading} />
		</div>
	)
}
