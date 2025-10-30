import { beforeEach, describe, expect, it, vi } from "vitest"
import type { LogContext } from "../logger"
import { consoleOutput } from "./consoleOutput"

describe("consoleOutput layer", () => {
	beforeEach(() => {
		vi.restoreAllMocks()
	})

	it("should log to console.log for info level", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {})
		const dirSpy = vi.spyOn(console, "dir").mockImplementation(() => {})

		const ctx: LogContext = {
			level: "info",
			message: "test message",
			data: null,
			fields: {},
		}

		consoleOutput(ctx)

		expect(logSpy).toHaveBeenCalledTimes(1)
		expect(logSpy).toHaveBeenCalledWith("[INFO   ] test message")
		expect(dirSpy).not.toHaveBeenCalled()
	})

	it("should log to console.error for error level", () => {
		const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {})

		const ctx: LogContext = {
			level: "error",
			message: "error message",
			data: null,
			fields: {},
		}

		consoleOutput(ctx)

		expect(errorSpy).toHaveBeenCalledTimes(1)
		expect(errorSpy).toHaveBeenCalledWith("[ERROR  ] error message")
	})

	it("should log to console.warn for warning level", () => {
		const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {})

		const ctx: LogContext = {
			level: "warning",
			message: "warning message",
			data: null,
			fields: {},
		}

		consoleOutput(ctx)

		expect(warnSpy).toHaveBeenCalledTimes(1)
		expect(warnSpy).toHaveBeenCalledWith("[WARNING] warning message")
	})

	it("should include timestamp in output when available", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {})

		const testDate = new Date("2024-01-01T12:00:00.000Z")
		const ctx: LogContext<{ timestamp: Date }> = {
			level: "info",
			message: "test message",
			data: null,
			fields: {
				timestamp: testDate,
			},
		}

		consoleOutput(ctx)

		expect(logSpy).toHaveBeenCalledWith(
			"[2024-01-01T12:00:00.000Z] [INFO   ] test message",
		)
	})

	it("should include location in output when available", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {})

		const ctx: LogContext<{ location: { file: string; line: number } }> = {
			level: "info",
			message: "test message",
			data: null,
			fields: {
				location: { file: "/path/to/file.ts", line: 42 },
			},
		}

		consoleOutput(ctx)

		expect(logSpy).toHaveBeenCalledWith(
			"[INFO   ] [/path/to/file.ts:42] test message",
		)
	})

	it("should output data when provided", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => {})
		const dirSpy = vi.spyOn(console, "dir").mockImplementation(() => {})

		const testData = { user: "John", age: 30 }
		const ctx: LogContext = {
			level: "info",
			message: "test message",
			data: testData,
			fields: {},
		}

		consoleOutput(ctx)

		expect(logSpy).toHaveBeenCalledWith("[INFO   ] test message")
		expect(dirSpy).toHaveBeenCalledWith(testData, { depth: null })
	})

	it("should return context", () => {
		vi.spyOn(console, "log").mockImplementation(() => {})

		const ctx: LogContext = {
			level: "info",
			message: "test",
			data: null,
			fields: {},
		}

		const result = consoleOutput(ctx)

		expect(result).toEqual(ctx)
	})
})
