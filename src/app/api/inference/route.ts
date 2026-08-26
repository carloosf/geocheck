import { NextResponse } from 'next/server'
import { fetchBackend } from '$/lib/backend/client'
import { getBackendCountEndpoint } from '$/lib/backend/config'
import { buildCountVideoFormData } from '$/lib/backend/count'
import { extractBackendErrorMessage, readJson } from '$/lib/backend/errors'
import { normalizeCountResponse } from '$/lib/backend/responses'
import { getFormDataString } from '$/utils/formData'

const backendCountEndpoint = getBackendCountEndpoint()

export async function POST(request: Request) {
	try {
		const formData = await request.formData()
		const file = formData.get('file')
		const roi = getFormDataString(formData, 'roi')
		const countSensitivity = getFormDataString(formData, 'count_sensitivity')

		if (!file || !roi) {
			return NextResponse.json(
				{ error: 'Arquivo e área de contagem são obrigatórios' },
				{ status: 400 },
			)
		}

		if (!(file instanceof Blob)) {
			return NextResponse.json({ error: 'Arquivo inválido enviado ao servidor' }, { status: 400 })
		}

		const countResponse = await fetchBackend(backendCountEndpoint, {
			method: 'POST',
			body: buildCountVideoFormData(file, roi, countSensitivity || 'padrao'),
		})
		const countPayload = await readJson(countResponse)

		if (!countResponse.ok) {
			return NextResponse.json(
				{
					error: extractBackendErrorMessage(countPayload, 'Erro ao processar a contagem'),
				},
				{ status: countResponse.status },
			)
		}

		return NextResponse.json(normalizeCountResponse(countPayload), {
			headers: { 'cache-control': 'no-store' },
		})
	} catch {
		return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
	}
}
