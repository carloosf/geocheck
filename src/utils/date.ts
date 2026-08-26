import { DateTime } from 'luxon'

export function formatDate(dateString: string) {
	const dayDateTime = DateTime.fromFormat(dateString ?? '-', 'yyyy-MM-dd', {
		locale: 'pt-BR',
		zone: 'America/Sao_Paulo',
	})

	if (!dayDateTime.isValid) {
		return ''
	}

	return dayDateTime.toFormat('dd/MM/yyyy')
}

export function getDate(dateTime: string | null) {
	if (dateTime) {
		return DateTime.fromISO(dateTime ?? '').toISO({ includeOffset: false, precision: 'day' })
	}
	const today = DateTime.now().toISO({ includeOffset: false, precision: 'day' })

	return today
}

export function formatFromIso(timestamp: Date, format: string) {
	const formatedDate = DateTime.fromISO(timestamp.toString()).toFormat(format)

	return formatedDate
}

export function formatLocalDay(value: number) {
	return new Intl.DateTimeFormat('pt-BR', {
		day: '2-digit',
		month: '2-digit',
		year: 'numeric',
	}).format(new Date(value))
}
