'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import ReconnectingWebSocket, { type CloseEvent, type Event } from 'reconnecting-websocket'

type MessageData = string | ArrayBuffer | Blob | ArrayBufferView

interface UseWSOptions {
	protocols?: string | string[]
	reconnectInterval?: number
	maxReconnectInterval?: number
	reconnectDecay?: number
	onOpen?: (event: Event) => void
	onClose?: (event: CloseEvent) => void
	onError?: (event: Event) => void
	onMessage?: (msg: MessageData) => void
}

export function useReconnectingWebSocket(url: string, opts: UseWSOptions = {}) {
	const [isOpen, setIsOpen] = useState(false)
	const wsRef = useRef<ReconnectingWebSocket | null>(null)
	const [message, setMessage] = useState<{ data: MessageData } | null>(null)

	// Memoiza as opções para que ‘options’ não seja instância nova a cada render
	const options = useMemo(
		() => ({
			protocols: opts.protocols,
			reconnectInterval: opts.reconnectInterval ?? 1000,
			maxReconnectInterval: opts.maxReconnectInterval ?? 30000,
			reconnectDecay: opts.reconnectDecay ?? 1.5,
			onOpen: opts.onOpen,
			onClose: opts.onClose,
			onError: opts.onError,
			onMessage: opts.onMessage,
		}),
		[
			opts.protocols,
			opts.reconnectInterval,
			opts.maxReconnectInterval,
			opts.reconnectDecay,
			opts.onOpen,
			opts.onClose,
			opts.onError,
			opts.onMessage,
		],
	)

	const sendMessage = useCallback((data: string | ArrayBuffer | Blob | ArrayBufferView) => {
		const ws = wsRef.current
		if (ws && ws.readyState === WebSocket.OPEN) {
			ws.send(data)
		} else {
			console.warn('WebSocket is not open. Unable to send message.')
		}
	}, [])

	useEffect(() => {
		// Cria a instância do RWS
		const rws = new ReconnectingWebSocket(url, options.protocols, {
			minReconnectionDelay: options.reconnectInterval,
			maxReconnectionDelay: options.maxReconnectInterval,
			reconnectionDelayGrowFactor: options.reconnectDecay,
			maxRetries: 100,
			connectionTimeout: 4000,
			debug: true,
			// automaticOpen: true por padrão — já conecta automaticamente
		})

		wsRef.current = rws

		// Listeners
		rws.addEventListener('open', (event) => {
			fetch('/api/logger', {
				method: 'POST',
				body: JSON.stringify({
					level: 'info',
					message: 'WebSocket conectado',
					scope: 'WEBSOCKET',
					resource: 'ws /',
					url,
				}),
			})
			setIsOpen(true)
			if (options.onOpen) options.onOpen(event)
		})

		rws.addEventListener('message', (event) => {
			let data: MessageData
			const msg = event.data.toString().replaceAll('&quot;', '"')
			try {
				data = JSON.parse(msg)
			} catch {
				data = event.data
			}
			setMessage({ data })
			if (options.onMessage) options.onMessage(data)
		})

		rws.addEventListener('close', (event) => {
			fetch('/api/logger', {
				method: 'POST',
				body: JSON.stringify({
					level: 'warn',
					message: 'websocket desconectado',
					scope: 'WEBSOCKET',
					resource: 'ws /',
					url,
				}),
			})
			setIsOpen(false)
			if (options.onClose) options.onClose(event)
		})

		rws.addEventListener('error', (event) => {
			fetch('/api/logger', {
				method: 'POST',
				body: JSON.stringify({
					level: 'error',
					message: event,
					scope: 'WEBSOCKET',
					resource: 'ws /',
					url,
					error: 'websocket indisponível',
				}),
			})
			if (options.onError) options.onError(event)
		})

		return () => {
			rws.close()
		}
	}, [url, options])

	return {
		message,
		sendMessage,
		isOpen,
		readyState: wsRef.current?.readyState ?? WebSocket.CLOSED,
	}
}
