import type { ReactNode } from 'react'
import type { SensorsGetResponse } from '$/interfaces/responses/sensors'
import Schema from './schema.json'
import { tw } from './tw'

export function Datasheet({
	sensor,
}: Readonly<{
	sensor: SensorsGetResponse
}>): ReactNode {
	const rowSchema = Schema as {
		field: string
		value: keyof SensorsGetResponse['type']
	}[]

	return (
		<table className='w-full h-full'>
			<tbody>
				<tr className='w-full'>
					<td className={`w-30/100 ${tw.td}`}>Sensibilidade do sensor</td>
					<td className={`w-70/100 ${tw.td}`}>Intervalo</td>
				</tr>
				{rowSchema.map((row) => {
					return (
						<tr key={row.field} className='w-full'>
							<td className={`w-30/100 ${tw.td}`}>{row.field}</td>
							<td className={`w-70/100 ${tw.td}`}>
								{sensor?.type[row.value] ?? (
									<a
										href={`/api/sensors/datasheet?sensorTypeId=${sensor?.id}`}
										target='_blank'
										rel='noreferrer'
										className='text-blue-600 underline'
									>
										link para download
									</a>
								)}
							</td>
						</tr>
					)
				})}
			</tbody>
		</table>
	)
}
