import type { CountSensitivity, InferenceResult, Point } from '$/interfaces/types'

const endpoint = process.env.NEXT_PUBLIC_INFERENCE_ENDPOINT || '/api/inference'
export const downloadEndpoint = '/api/inference/download'

export async function submitInference(
	file: File,
	points: Point[],
	countSensitivity: CountSensitivity,
): Promise<InferenceResult> {
	const formData = new FormData()
	formData.append('file', file)
	formData.append('roi', JSON.stringify(points.map((point) => [point.x, point.y])))
	formData.append('count_sensitivity', countSensitivity)

	const response = await fetch(endpoint, {
		method: 'POST',
		body: formData,
	})

	if (!response.ok) {
		const payload = await response.json().catch(() => null)
		const message =
			payload && typeof payload === 'object' && 'error' in payload
				? String(payload.error)
				: 'Erro ao processar a inferência'
		throw new Error(message)
	}

	return response.json()
}
