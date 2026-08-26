import { createHash, randomBytes } from 'node:crypto'

function base64URLEncode(buffer: Buffer) {
	const base64 = buffer.toString('base64').replace(/\+/g, '-').replace(/\//g, '_')

	const paddingIndex = base64.indexOf('=')

	return paddingIndex >= 0 ? base64.slice(0, paddingIndex) : base64
}

export function generatePKCE() {
	const codeVerifier = base64URLEncode(randomBytes(32))

	const codeChallenge = base64URLEncode(createHash('sha256').update(codeVerifier).digest())

	return { codeVerifier, codeChallenge }
}
