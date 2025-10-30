import type { Layer } from "../logger"

export const timestamp: Layer<{ timestamp: Date }> = (ctx) => {
	return {
		...ctx,
		fields: {
			...ctx.fields,
			timestamp: new Date(),
		},
	}
}
