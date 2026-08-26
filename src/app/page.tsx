import { redirect } from 'next/navigation'

export default function InitialPage() {
	if (process.env.NODE_ENV !== 'production') {
		redirect('/sensoriamento-de-solo/mapa-de-calor')
	}
	redirect('/api/auth/login')
}
