import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validatePromptPresetContractDocuments } from '../scripts/prompt-preset-contract.mjs';

const documents = new Map(await Promise.all(['PROMPT-PRESETS.md', 'FACTS.md'].map(async name =>
  [name, await readFile(new URL('../docs/' + name, import.meta.url), 'utf8')])));

test('Canvas references the shared owner without authoring presets', () => {
  assert.deepEqual(validatePromptPresetContractDocuments(documents), []);
  for (const changed of [documents.get('PROMPT-PRESETS.md') + '\nprompt_presets:\n  - id: "duplicate"\n',
    documents.get('PROMPT-PRESETS.md').replace('owner: "agentic-gateway"', 'owner: "agentic-canvas-os"')]) {
    assert.ok(validatePromptPresetContractDocuments(new Map(documents).set('PROMPT-PRESETS.md', changed)).length);
  }
});
