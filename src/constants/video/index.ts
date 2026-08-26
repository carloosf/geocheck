import type { CountSensitivity, CountSensitivityOption } from '$/interfaces/types'

export const CLOSE_NODE_RADIUS_PX = 16
export const ROI_STROKE = '#43cccf'
export const ROI_STROKE_DARK = '#027072'
export const ROI_FILL = 'oklch(0.7383 0.1253 196.76 /0.12)'
export const ROI_FILL_SOFT = 'oklch(0.7383 0.1253 196.76 /0.08)'
export const ROI_LABEL_BG = '#43cccf'
export const ROI_LABEL_TEXT = '#FFFFFF'
export const COUNTED_BOX_STROKE = '#7C3AED'
export const COUNTED_BOX_LABEL_BG = '#7C3AED'

export const COUNT_SENSITIVITY_OPTIONS: CountSensitivityOption[] = [
	{
		value: 'sensivel',
		label: 'Sensível',
		description:
			'Conta cachos mesmo quando aparecem por pouco tempo ou ficam parcialmente escondidos. Ajuda a não perder cachos, mas pode contar algo que não seja cacho.',
	},
	{
		value: 'padrao',
		label: 'Padrão',
		description:
			'Conta o cacho depois que ele aparece com clareza em mais de um momento do vídeo. É a opção indicada para a maioria dos casos.',
	},
	{
		value: 'conservador',
		label: 'Conservador',
		description:
			'Só conta cachos que aparecem com mais clareza e por mais tempo. Diminui contagens erradas, mas pode deixar passar cachos pequenos, rápidos ou escondidos.',
	},
]

export function getCountSensitivityLabel(value: CountSensitivity | null): string {
	return COUNT_SENSITIVITY_OPTIONS.find((option) => option.value === value)?.label ?? 'Padrão'
}
