export interface LogMessage {
	level: 'info' | 'warn' | 'error'
	message: string
	scope?: string
	resource?: string
	url?: string
	error?: string
}
