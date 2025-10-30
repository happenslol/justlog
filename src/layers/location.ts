import type { Layer } from "../logger"

type Location = {
	file: string
	line: number
}

const parseStackTrace = (): Location | null => {
	const stack = new Error().stack
	if (stack == null) {
		return null
	}

	const lines = stack.split("\n")
	// Skip first 3 lines: "Error", layer function, log function
	// The 4th line should be the actual caller
	const callerLine = lines[3]
	if (callerLine == null) {
		return null
	}

	// Extract file and line from stack trace
	// Format: "    at Object.<anonymous> (/path/to/file.ts:10:15)"
	const match = callerLine.match(/\((.+):(\d+):\d+\)/)
	if (match == null) {
		return null
	}

	const file = match[1]
	const line = match[2]

	if (file == null || line == null) {
		return null
	}

	return {
		file,
		line: parseInt(line, 10),
	}
}

export const location: Layer<{ location: Location }> = (ctx) => {
	const loc = parseStackTrace()

	return {
		...ctx,
		fields: {
			...ctx.fields,
			location: loc ?? { file: "unknown", line: 0 },
		},
	}
}
