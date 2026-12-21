import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const lock = JSON.parse(readFileSync(new URL('../../package-lock.json', import.meta.url), 'utf8'));
const installed = lock.packages['node_modules/agentic-os'];
export const AGENTIC_OS_PIN = installed.resolved;
export const AGENTIC_OS_INTEGRITY = installed.integrity;
assert.match(AGENTIC_OS_PIN, /^https:\/\/codeload[.]github[.]com\/huijoohwee\/agentic-os\/tar[.]gz\/[0-9a-f]{40}$/u);
assert.match(AGENTIC_OS_INTEGRITY, /^sha512-[A-Za-z0-9+/]{86}==$/u);
