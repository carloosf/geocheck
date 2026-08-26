type UserLevel = 'Dev' | 'Administrador' | 'Membro'

export function getUserLevel(roles?: string[]): UserLevel {
	if (!roles) return 'Membro'

	if (roles.includes('dev')) return 'Dev'
	if (roles.includes('admin')) return 'Administrador'
	return 'Membro'
}
