import type { LogMessage } from '$/interfaces/logger'
import { LoggerFactory } from './factory'

export function logger(message: LogMessage) {
	LoggerFactory.log(message)
}
