import type { ReactNode } from 'react'
import { NotificationSearch } from '$/components/Notification/Search'
import { NotificationTable } from '$/components/Notification/Table'

export default function NotificationHistoricPage(): ReactNode {
	return (
		<div className='size-full relative flex flex-col gap-4 p-6 pb-20 overflow-y-auto outline-none'>
			<NotificationSearch />
			<NotificationTable />
		</div>
	)
}
