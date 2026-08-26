export function getRuntimeArtifactUrl(artifactRef: string): string {
	return `/api/runtime/${artifactRef
		.split('/')
		.map((part) => encodeURIComponent(part))
		.join('/')}`
}
