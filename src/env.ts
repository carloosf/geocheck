import { z } from 'zod'

const envSchema = z.object({
	KEYCLOAK_CLIENT_ID: z.string().min(1),
	KEYCLOAK_CLIENT_SECRET: z.string().min(1),
	KEYCLOAK_ISSUER: z.url(),
	APP_URL: z.url(),
})

function validateEnv() {
	const parsed = envSchema.safeParse(process.env)

	if (!parsed.success) {
		console.error('❌ Invalid environment variables:')
		console.error(z.treeifyError(parsed.error))
		throw new Error('Invalid environment variables')
	}

	return parsed.data
}

const isCI = process.env.CI === 'true'

export const env = isCI ? validateEnv() : (process.env as unknown as z.infer<typeof envSchema>)
