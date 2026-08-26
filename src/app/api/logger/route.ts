import { NextResponse } from 'next/server'
import type { LogMessage } from '$/interfaces/logger'
import { logger } from '$/logger'

export async function POST(request: Request) {
	const body: LogMessage = await request.json()

	logger({ ...body, message: JSON.stringify(body.message), error: JSON.stringify(body.error) })

	return NextResponse.json({}, { status: 200 })
}
