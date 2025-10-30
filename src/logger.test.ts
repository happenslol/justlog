import { describe, expect, it, vi } from "vitest"
import { createLogger, type Layer } from "./logger"

describe("Logger", () => {
	it("should create a logger with no fields", () => {
		const log = createLogger()
		expect(log).toBeDefined()
		expect(log.info).toBeDefined()
		expect(log.error).toBeDefined()
		expect(log.warning).toBeDefined()
		expect(log.debug).toBeDefined()
		expect(log.trace).toBeDefined()
	})

	it("should call layers when logging", () => {
		const layerFn = vi.fn((ctx) => {
			return ctx
		})

		const layer: Layer = layerFn
		const log = createLogger().use(layer)

		log.info("test message")

		expect(layerFn).toHaveBeenCalledTimes(1)
		expect(layerFn).toHaveBeenCalledWith(
			expect.objectContaining({
				level: "info",
				message: "test message",
				data: null,
				fields: {},
			}),
		)
	})

	it("should pass data to layers", () => {
		const layerFn = vi.fn((ctx) => {
			return ctx
		})

		const layer: Layer = layerFn
		const log = createLogger().use(layer)

		const testData = { key: "value" }
		log.info("test message", testData)

		expect(layerFn).toHaveBeenCalledWith(
			expect.objectContaining({
				data: testData,
			}),
		)
	})

	it("should call multiple layers in order", () => {
		const calls: number[] = []

		const layer1: Layer = (ctx) => {
			calls.push(1)
			return ctx
		}

		const layer2: Layer = (ctx) => {
			calls.push(2)
			return ctx
		}

		const log = createLogger().use(layer1).use(layer2)

		log.info("test")

		expect(calls).toEqual([1, 2])
	})

	it("should accumulate fields through layers", () => {
		const layer1: Layer<{ field1: string }> = (ctx) => {
			return {
				...ctx,
				fields: {
					...ctx.fields,
					field1: "value1",
				},
			}
		}

		const layer2: Layer<{ field2: number }, { field1: string }> = (ctx) => {
			expect(ctx.fields.field1).toBe("value1")
			return {
				...ctx,
				fields: {
					...ctx.fields,
					field2: 42,
				},
			}
		}

		const log = createLogger().use(layer1).use(layer2)

		log.info("test")
	})

	it("should support all log levels", () => {
		const layerFn = vi.fn((ctx) => {
			return ctx
		})

		const layer: Layer = layerFn
		const log = createLogger().use(layer)

		log.error("error")
		log.warning("warning")
		log.info("info")
		log.debug("debug")
		log.trace("trace")

		expect(layerFn).toHaveBeenCalledTimes(5)
		expect(layerFn).toHaveBeenNthCalledWith(
			1,
			expect.objectContaining({ level: "error" }),
		)
		expect(layerFn).toHaveBeenNthCalledWith(
			2,
			expect.objectContaining({ level: "warning" }),
		)
		expect(layerFn).toHaveBeenNthCalledWith(
			3,
			expect.objectContaining({ level: "info" }),
		)
		expect(layerFn).toHaveBeenNthCalledWith(
			4,
			expect.objectContaining({ level: "debug" }),
		)
		expect(layerFn).toHaveBeenNthCalledWith(
			5,
			expect.objectContaining({ level: "trace" }),
		)
	})

	it("should append layers from another logger", () => {
		const calls: number[] = []

		const layer1: Layer = (ctx) => {
			calls.push(1)
			return ctx
		}

		const layer2: Layer = (ctx) => {
			calls.push(2)
			return ctx
		}

		const layer3: Layer = (ctx) => {
			calls.push(3)
			return ctx
		}

		const baseLogger = createLogger().use(layer1)
		const additionalLogger = createLogger().use(layer2).use(layer3)

		const combinedLogger = baseLogger.use(additionalLogger)

		combinedLogger.info("test")

		expect(calls).toEqual([1, 2, 3])
	})

	it("should accumulate fields when using a logger as a layer", () => {
		const layer1: Layer<{ field1: string }> = (ctx) => {
			return {
				...ctx,
				fields: {
					...ctx.fields,
					field1: "value1",
				},
			}
		}

		const layer2: Layer<{ field2: number }> = (ctx) => {
			return {
				...ctx,
				fields: {
					...ctx.fields,
					field2: 42,
				},
			}
		}

		const layer3: Layer<
			{ field3: boolean },
			{ field1: string; field2: number }
		> = (ctx) => {
			expect(ctx.fields.field1).toBe("value1")
			expect(ctx.fields.field2).toBe(42)
			return {
				...ctx,
				fields: {
					...ctx.fields,
					field3: true,
				},
			}
		}

		const baseLogger = createLogger().use(layer1)
		const additionalLogger = createLogger().use(layer2)

		const combinedLogger = baseLogger.use(additionalLogger).use(layer3)

		combinedLogger.info("test")
	})

	it("should expose internal layers via _layers property", () => {
		const layer1: Layer = (ctx) => ctx
		const layer2: Layer = (ctx) => ctx

		const log = createLogger().use(layer1).use(layer2)

		expect(log._layers).toBeDefined()
		expect(log._layers).toHaveLength(2)
	})
})
