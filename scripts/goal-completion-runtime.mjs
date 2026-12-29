#!/usr/bin/env node
// Agentic OS owns this command. It runs only as the main module, so name it as one before loading it.
import { fileURLToPath } from "node:url";

const owner = import.meta.resolve("agentic-os/planning/goal-cli");
process.argv[1] = fileURLToPath(owner);
await import(owner);
