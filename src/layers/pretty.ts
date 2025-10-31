import type { Layer } from "../logger"

type OptionalFields = {
	timestamp?: Date
	location?: { file: string; line: number }
}

type NewFields = {
	output: string
}

export const pretty: Layer<NewFields, OptionalFields> = (ctx) => {
	const parts: string[] = []

	// Add timestamp if available
	if (ctx.fields.timestamp != null) {
		parts.push(`[${ctx.fields.timestamp.toISOString()}]`)
	}

	// Add log level
	const levelStr = ctx.level.toUpperCase().padEnd(7, " ")
	parts.push(`[${levelStr}]`)

	// Add location if available
	if (ctx.fields.location != null) {
		const loc = ctx.fields.location
		parts.push(`[${loc.file}:${loc.line}]`)
	}

	// Add message
	parts.push(ctx.message)

	const output = parts.join(" ")

	return {
		...ctx,
		fields: {
			...ctx.fields,
			output,
		},
	}
}
