import { useRouter } from 'next/navigation'
import { type ReactNode, useEffect, useState } from 'react'
import { Toast } from '$/components/ui/Toast'
import { useCounter } from '$/hooks/useCounter'
import { useFetchNotificationsData } from '$/hooks/useFetchNotificationsData'
import { useNotificationsStore } from '$/stores/notificationsStore'
import { getIcon } from '../constants'
import { tw } from './tw'

export function PopList(): ReactNode {
	const router = useRouter()
	const goToNotifications = () => {
		router.push('/historico-de-notificacoes')
	}
	const { lastNotifications } = useNotificationsStore()
	const { fetchLastNotifications } = useFetchNotificationsData()
	const [loading, setLoading] = useState(true)
	const [requestOk, setRequestOk] = useState<boolean | null>(null)
	const [requestConfirmation, setRequestConfirmation] = useState<string>('')
	const { count, setCount } = useCounter(0)

	useEffect(() => {
		setLoading(true)

		fetchLastNotifications(5)
			.then((response) => {
				if (!response.ok) {
					setCount(1800)
					setRequestOk(response.ok)
					setRequestConfirmation(
						'Falha ao comunicar com o servidor. Não foi possível buscar as notificações.',
					)
				}
			})
			.finally(() => {
				setLoading(false)
			})
	}, [fetchLastNotifications, setCount])

	return (
		<div className={tw.container}>
			<div className={tw.notificationList}>
				{loading && <p>Carregando...</p>}
				{lastNotifications.map((notification) => (
					<span key={notification.id} className={tw.notificationContainer}>
						{getIcon[notification.type.toLowerCase() as keyof typeof getIcon]}
						<p className='text-nowrap'>{notification.message}</p>
					</span>
				))}
				{!loading && lastNotifications.length === 0 && (
					<p className='text-gray-500 text-nowrap'>Nenhuma notificação recente.</p>
				)}
				<div className={tw.speechBubble} />
			</div>
			<button
				type='button'
				className={tw.allNotificationsContainer}
				onClick={() => {
					goToNotifications()
				}}
			>
				<p className='text-nowrap font-semibold'>Todas as notificações</p>
			</button>
			<Toast
				requestOk={requestOk}
				requestConfirmation={requestConfirmation}
				setRequestOk={setRequestOk}
				count={count}
				setCount={setCount}
				level={160}
			/>
		</div>
	)
}
