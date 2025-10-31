# justlog

A TypeScript logging library built on a composable layer architecture. Loggers are created with `createLogger()` and extended with layers using `.use()`, where each layer is a function that transforms the log context by adding fields or performing side effects like console output.

# General guidelines

- Prefer incremental changes over large sweeping changes.
- Keep code as simple as possible. Avoid abstractions unless absolutely necessary.
- Avoid giving long-winded summaries when your work is completed. Do not talk about best practices or patterns that you followed. Instead, give a succint list of changes made and point out non-obvious changes and decision.

# Bash commands

- pnpm fix: autofix and format code
- pnpm lint: lint and typecheck code
- pnpm test: run tests

# Workflow

- After a batch of changes is done, use `pnpm fix` first to autoformat and fix all code, and then `pnpm lint` to make sure everything is correct. Don't attempt to fix formatting issues manually. **You do not individually need to run tsc or biome, everything is included in `pnpm lint`.**
- Do not attempt to typecheck or lint individual files in isolation. Always use `pnpm lint` to check the entire project.

# Code style

- Prefer early returns for error conditions where possible.

## Typescript

- Avoid `any` and `unknown` types **at all costs**.
- Avoid destructuring in general.
- Avoid spreading in general, except when shallow cloning objects or arrays.
- Do not use default exports. Use named exports wherever possible.
- Use only arrow functions.
- Always explicitly check for nullish values with `value == null`. Avoid `if (value)` or `if (!value)` unless the value is a boolean.
- Error variables should always be named `err`
