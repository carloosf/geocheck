export async function fetchBackend(input: string, init: RequestInit = {}): Promise<Response> {
	return fetch(input, {
		cache: 'no-store',
		...init,
		headers: init.headers,
	})
}

export function copyResponseHeaders(
	source: Response,
	names: string[],
	target = new Headers(),
): Headers {
	for (const headerName of names) {
		const headerValue = source.headers.get(headerName)
		if (headerValue) {
			target.set(headerName, headerValue)
		}
	}
	return target
}
