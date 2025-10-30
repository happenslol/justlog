export type LogLevel = "error" | "warning" | "info" | "debug" | "trace"

export type LogContext<
	TFields extends Record<string, unknown> = Record<string, never>,
> = {
	level: LogLevel
	message: string
	data: unknown
	fields: TFields
}

type MergeFields<
	T extends Record<string, unknown>,
	U extends Record<string, unknown>,
> = [T] extends [Record<string, never>]
	? U
	: [U] extends [Record<string, never>]
		? T
		: T & U

export type Layer<
	TNewFields extends Record<string, unknown> = Record<string, never>,
	TRequiredFields extends Record<string, unknown> = Record<string, never>,
> = (
	ctx: LogContext<TRequiredFields>,
) => LogContext<MergeFields<TRequiredFields, TNewFields>>

type LayerFn = (
	ctx: LogContext<Record<string, unknown>>,
) => LogContext<Record<string, unknown>>

export type Logger<
	TFields extends Record<string, unknown> = Record<string, never>,
> = {
	error: (message: string, data?: unknown) => void
	warning: (message: string, data?: unknown) => void
	info: (message: string, data?: unknown) => void
	debug: (message: string, data?: unknown) => void
	trace: (message: string, data?: unknown) => void
	use: <TNewFields extends Record<string, unknown>>(
		layerOrLogger: Layer<TNewFields, TFields> | Logger<TNewFields>,
	) => Logger<MergeFields<TFields, TNewFields>>
	_layers: LayerFn[]
}

const createLoggerWithLayers = <TFields extends Record<string, unknown>>(
	layers: LayerFn[],
): Logger<TFields> => {
	const log = (level: LogLevel, message: string, data?: unknown): void => {
		let ctx: LogContext<Record<string, unknown>> = {
			level,
			message,
			data: data ?? null,
			fields: {} as TFields,
		}

		for (const layer of layers) {
			ctx = layer(ctx)
		}
	}

	const use = <TNewFields extends Record<string, unknown>>(
		layerOrLogger: Layer<TNewFields, TFields> | Logger<TNewFields>,
	): Logger<MergeFields<TFields, TNewFields>> => {
		if ("_layers" in layerOrLogger) {
			return createLoggerWithLayers<MergeFields<TFields, TNewFields>>([
				...layers,
				...layerOrLogger._layers,
			])
		}
		return createLoggerWithLayers<MergeFields<TFields, TNewFields>>([
			...layers,
			layerOrLogger as LayerFn,
		])
	}

	return {
		error: (message: string, data?: unknown) => log("error", message, data),
		warning: (message: string, data?: unknown) => log("warning", message, data),
		info: (message: string, data?: unknown) => log("info", message, data),
		debug: (message: string, data?: unknown) => log("debug", message, data),
		trace: (message: string, data?: unknown) => log("trace", message, data),
		use,
		_layers: layers,
	}
}

export const createLogger = (): Logger => createLoggerWithLayers([])
