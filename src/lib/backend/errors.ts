export async function readJson(response: Response): Promise<unknown> {
	return response.json().catch(() => null)
}

export async function readText(response: Response): Promise<string> {
	return response.text().catch(() => '')
}

export function extractBackendErrorMessage(payload: unknown, fallback: string): string {
	if (payload && typeof payload === 'object' && 'detail' in payload) {
		return String((payload as { detail: unknown }).detail)
	}
	if (payload && typeof payload === 'object' && 'error' in payload) {
		return String((payload as { error: unknown }).error)
	}
	return fallback
}
