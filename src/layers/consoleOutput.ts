import type { Layer } from "../logger"

type OptionalFields = {
	timestamp?: Date
	location?: { file: string; line: number }
}

export const consoleOutput: Layer<Record<string, never>, OptionalFields> = (
	ctx,
) => {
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

	// Output based on level
	if (ctx.level === "error") {
		console.error(output)
	} else if (ctx.level === "warning") {
		console.warn(output)
	} else {
		console.log(output)
	}

	// Output data if provided
	if (ctx.data != null) {
		console.dir(ctx.data, { depth: null })
	}

	return ctx
}
