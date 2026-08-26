'use server'

import { DateTime } from 'luxon'

export async function submitSoilAnalysis(_prevState: unknown, formData: FormData) {
	const url = `${process.env.API_URL}/analysis/soil`

	const analysisDate = DateTime.fromFormat(
		formData.get('analysisDate') as string,
		'yyyy-MM-dd',
	).toFormat('dd/MM/yyyy')
	const density = formData.get('density')
	const file = formData.get('file')

	formData.delete('analysisDate')

	if (!density) {
		formData.delete('density')
	}

	if (!(file instanceof File) || file.size === 0) {
		formData.delete('file')
	}

	const cleanEntries = [...formData.entries()].filter(
		([key, value]) => !key.startsWith('$ACTION_') && value !== '',
	)

	const cleanedFormData = new FormData()
	cleanedFormData.append('analysisDate', analysisDate)

	for (const [k, v] of cleanEntries) {
		cleanedFormData.append(k, v)
	}

	try {
		const response = await fetch(url, {
			method: 'POST',
			body: cleanedFormData,
		})

		if (!response.ok) {
			return {
				success: false,
				status: response.status,
				message: 'Erro ao cadastrar análise. Revise seus dados e tente novamente.',
			}
		}
		return { success: true, message: 'Análise cadastrada com sucesso!', status: 201 }
	} catch {
		return { success: false, message: 'Ocorreu um erro inesperado.', status: 500 }
	}
}
