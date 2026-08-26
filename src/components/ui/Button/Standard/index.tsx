import { tw } from './tw'

export function ButtonStandard({
	children,
	onClick,
	disabled = false,
}: Readonly<{
	children?: React.ReactNode
	onClick?: () => void
	disabled?: boolean
}>): React.ReactNode {
	return (
		<button type='button' className={tw.button} onClick={onClick} disabled={disabled}>
			{children}
		</button>
	)
}
