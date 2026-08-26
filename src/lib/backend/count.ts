export function buildCountVideoFormData(
	file: Blob,
	roi: string,
	countSensitivity: string,
	options: { saveAnnotated?: boolean } = {},
): FormData {
	const formData = new FormData()
	formData.append('video', file, 'uploaded-video.mp4')
	formData.append('roi', roi)
	formData.append('count_sensitivity', countSensitivity)
	if (options.saveAnnotated) {
		formData.append('save_annotated', 'true')
	}
	return formData
}
