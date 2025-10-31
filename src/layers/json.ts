import type { Layer } from "../logger"

type NewFields = {
	output: string
}

export const json: Layer<NewFields> = (ctx) => {
	const logObject = {
		level: ctx.level,
		message: ctx.message,
		...(ctx.data != null && { data: ctx.data }),
		...ctx.fields,
	}

	const output = JSON.stringify(logObject)

	return {
		...ctx,
		fields: {
			...ctx.fields,
			output,
		},
	}
}
