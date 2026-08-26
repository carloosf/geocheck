const defaultCountEndpoint = 'http://127.0.0.1:8000/v1/count/video'

export function getBackendCountEndpoint(): string {
	const explicit = process.env.INFERENCE_BACKEND_URL?.trim()
	if (explicit) {
		return explicit
	}

	const publicEndpoint = process.env.NEXT_PUBLIC_INFERENCE_ENDPOINT?.trim()
	if (publicEndpoint?.startsWith('http')) {
		return publicEndpoint
	}

	return defaultCountEndpoint
}

export function getBackendBaseUrl(): string {
	const explicitBase = process.env.INFERENCE_BACKEND_BASE_URL?.trim()
	if (explicitBase) {
		return explicitBase.replace(/\/$/, '')
	}

	const endpoint = getBackendCountEndpoint()
	if (endpoint.endsWith('/v1/count/video')) {
		return endpoint.slice(0, -'/v1/count/video'.length)
	}

	const url = new URL(endpoint)
	return `${url.protocol}//${url.host}`
}

export function getBackendVideoFrameEndpoint(): string {
	return `${getBackendBaseUrl()}/v1/video/first-frame`
}

export function getBackendRuntimeArtifactUrl(artifactRef: string): string {
	const encodedRef = artifactRef
		.split('/')
		.map((segment) => encodeURIComponent(segment))
		.join('/')
	return `${getBackendBaseUrl()}/v1/runtime/${encodedRef}`
}
