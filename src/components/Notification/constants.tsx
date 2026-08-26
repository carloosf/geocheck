import { LucideCircleX, LucideDatabase, LucideInfo, LucideTriangleAlert } from 'lucide-react'

export const getText = {
	alert: 'Alerta',
	error: 'Erro',
	info: 'Info',
	system: 'Sistema',
}

export const getIcon = {
	alert: <LucideTriangleAlert className='size-4 text-red-600' />,
	error: <LucideCircleX className='size-4 text-red-600' />,
	info: <LucideInfo className='size-4 text-blue-700' />,
	system: <LucideDatabase className='size-4 text-gray-600' />,
}
