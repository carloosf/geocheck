import 'winston-daily-rotate-file'
import * as winston from 'winston'
import type { LogMessage } from '$/interfaces/logger'

type LoggerApi = {
	log: (data: LogMessage) => void
	getLogger: () => winston.Logger
}

export const LoggerFactory: LoggerApi = (() => {
	const logFormat = winston.format.combine(
		winston.format.errors({ stack: true }),
		winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
		winston.format.printf(({ timestamp, level, message, stack, url }) => {
			const urlPart = url ? `\n[URL: ${url}]` : ''
			const stackPart = stack ? `\n${stack}` : ''
			return `\n${timestamp} [${level.toUpperCase()}]: ${message}${urlPart}${stackPart}\n`
		}),
	)

	const instance = winston.createLogger({
		level: 'info',
		format: logFormat,
		transports: [
			new winston.transports.Console(),
			new winston.transports.DailyRotateFile({
				dirname: 'logs',
				filename: 'FRONT-app-%DATE%.log',
				datePattern: 'YYYY-MM-DD',
				zippedArchive: true,
				maxSize: '20m',
				maxFiles: '14d',
			}),
			new winston.transports.DailyRotateFile({
				dirname: 'logs',
				filename: 'FRONT-warn-%DATE%.log',
				datePattern: 'YYYY-MM-DD',
				level: 'warn',
				zippedArchive: true,
				maxSize: '20m',
				maxFiles: '14d',
			}),
			new winston.transports.DailyRotateFile({
				dirname: 'logs',
				filename: 'FRONT-error-%DATE%.log',
				datePattern: 'YYYY-MM-DD',
				level: 'error',
				zippedArchive: true,
				maxSize: '20m',
				maxFiles: '14d',
			}),
			new winston.transports.DailyRotateFile({
				dirname: 'logs',
				filename: 'FRONT-debug-%DATE%.log',
				datePattern: 'YYYY-MM-DD',
				level: 'debug',
				zippedArchive: true,
				maxSize: '20m',
				maxFiles: '14d',
			}),
		],
		exceptionHandlers: [new winston.transports.File({ filename: 'logs/FRONT-exceptions.log' })],
		rejectionHandlers: [new winston.transports.File({ filename: 'logs/FRONT-rejections.log' })],
	})

	function getLogger(): winston.Logger {
		return instance
	}

	function log(data: LogMessage) {
		const prefix = `\n[${data.scope ?? 'APP'}] - [${data.resource ?? '>'}]`

		const meta = {
			url: data.url,
			error: data.error ? new Error(data.error) : undefined,
		}

		instance.log(data.level, `${prefix} : ${data.message}`, meta)
	}

	return {
		log,
		getLogger,
	}
})()
