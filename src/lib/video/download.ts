export function buildAnnotatedVideoFilename(extension = 'mp4') {
	const now = new Date()
	const year = now.getFullYear()
	const month = String(now.getMonth() + 1).padStart(2, '0')
	const day = String(now.getDate()).padStart(2, '0')
	const hours = String(now.getHours()).padStart(2, '0')
	const minutes = String(now.getMinutes()).padStart(2, '0')
	const seconds = String(now.getSeconds()).padStart(2, '0')

	return `${hours}-${minutes}-${seconds}-${year}-${month}-${day}-video.${extension}`
}

export function extractFilenameFromDisposition(header: string | null): string | null {
	if (!header) {
		return null
	}

	const utf8Match = /filename\*=UTF-8''([^;]+)/i.exec(header)
	if (utf8Match?.[1]) {
		return decodeURIComponent(utf8Match[1])
	}

	const fallbackMatch = /filename="?([^";]+)"?/i.exec(header)
	return fallbackMatch?.[1] ?? null
}
