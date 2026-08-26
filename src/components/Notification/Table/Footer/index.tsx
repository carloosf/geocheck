import { LucideChevronLeft, LucideChevronRight } from 'lucide-react'
import { type Dispatch, type ReactNode, type SetStateAction, useEffect, useState } from 'react'
import { Toast } from '$/components/ui/Toast'
import { useCounter } from '$/hooks/useCounter'
import { useFetchNotificationsData } from '$/hooks/useFetchNotificationsData'
import { useNotificationsStore } from '$/stores/notificationsStore'

export function TableFooter({
	setLoading,
}: {
	setLoading: Dispatch<SetStateAction<boolean>>
}): ReactNode {
	const { limit, filtredNotifications, offset, totalNotifications, setState } =
		useNotificationsStore()
	const { fetchNotifications } = useFetchNotificationsData()
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter(0)

	useEffect(() => {
		setLoading(true)
		fetchNotifications(limit, offset)
			.then((response) => {
				if (!response.ok) {
					setCount(1800)
					setRequestOk(response.ok)
					setRequestConfirmation('Falha ao comunicar com o servidor. Tente novamente mais tarde.')
				}
			})
			.finally(() => {
				setLoading(false)
			})
	}, [offset, limit, fetchNotifications, setCount, setLoading])
	return (
		<>
			<div className='sticky w-full bg-white flex flex-row justify-between items-center'>
				<p className='flex items-center justify-center p-4 text-sm text-gray-500'>
					{`Mostrando ${filtredNotifications.length ? offset + 1 : 0} a ${Math.min(offset + limit, Number(totalNotifications))} de ${totalNotifications} notificações`}
				</p>
				<div className={'flex flex-row justify-center items-center gap-2 p-4'}>
					<button
						type='button'
						className={
							'disabled:text-gray-400 flex items-center gap-1 cursor-pointer disabled:cursor-default'
						}
						onClick={() => setState('offset', Math.max(0, offset - limit))}
						disabled={offset <= 0}
					>
						<LucideChevronLeft className='size-4' />
						Anterior
					</button>
					<button
						type='button'
						className={
							'disabled:text-gray-400 flex items-center gap-1 cursor-pointer disabled:cursor-default'
						}
						onClick={() => setState('offset', offset + limit)}
						disabled={offset + limit >= Number(totalNotifications)}
					>
						Próximo
						<LucideChevronRight className='size-4' />
					</button>
				</div>
			</div>
			<Toast
				requestOk={requestOk}
				requestConfirmation={requestConfirmation}
				setRequestOk={setRequestOk}
				count={count}
				setCount={setCount}
			/>
		</>
	)
}
