import { describe, expect, it } from "vitest"
import type { LogContext } from "../logger"
import { timestamp } from "./timestamp"

describe("timestamp layer", () => {
	it("should add timestamp field", () => {
		const ctx: LogContext = {
			level: "info",
			message: "test",
			data: null,
			fields: {},
		}

		const result = timestamp(ctx)

		expect(result).toEqual(
			expect.objectContaining({
				fields: expect.objectContaining({
					timestamp: expect.any(Date),
				}),
			}),
		)
	})

	it("should add current timestamp", () => {
		const beforeTime = new Date()

		const ctx: LogContext = {
			level: "info",
			message: "test",
			data: null,
			fields: {},
		}

		const result = timestamp(ctx)

		const afterTime = new Date()

		const timestampField = result.fields.timestamp
		expect(timestampField).toBeInstanceOf(Date)
		expect(timestampField.getTime()).toBeGreaterThanOrEqual(
			beforeTime.getTime(),
		)
		expect(timestampField.getTime()).toBeLessThanOrEqual(afterTime.getTime())
	})
})
