Amend the CLAUDE.md file with a *very* brief description of the project at the start of the file. It should describe in 2-3 sentences what the project does and how the architecture works.

---

/clear

We'll adjust how log formatting works. Right now, the consoleOutput layer formats and outputs the log message to the console.

Instead, this will be split into two layers, the formatter and the output. Formatters will (by convention) put the formatted message string into the context as a string variable called `output`. Output layers expect this variable to exist in the context, and then act on it.

For now, implement a pretty and a json formatter, and an stderr and stdout output layer, which can live in the same file (stdio).
