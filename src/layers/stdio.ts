import type { Layer } from "../logger"

type RequiredFields = {
	output: string
}

export const stdout: Layer<Record<string, never>, RequiredFields> = (ctx) => {
	process.stdout.write(`${ctx.fields.output}\n`)
	return ctx
}

export const stderr: Layer<Record<string, never>, RequiredFields> = (ctx) => {
	process.stderr.write(`${ctx.fields.output}\n`)
	return ctx
}
