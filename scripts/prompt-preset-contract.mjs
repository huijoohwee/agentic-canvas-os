// Canvas references the Gateway catalog without authoring a second copy.
export function validatePromptPresetContractDocuments(documents) {
  const reference = documents.get('PROMPT-PRESETS.md') ?? '';
  const facts = documents.get('FACTS.md') ?? '';
  const failures = [];
  if (!/^owner: "agentic-gateway"$/m.test(reference)
    || !/^source: "github\.com\/huijoohwee\/agentic-gateway\/catalog\/PROMPT-PRESETS\.md"$/m.test(reference)
    || !reference.includes('https://github.com/huijoohwee/agentic-gateway/blob/main/catalog/PROMPT-PRESETS.md')) {
    failures.push('PROMPT-PRESETS.md must reference the Gateway owner');
  }
  if (/^prompt_presets:/m.test(reference) || /^\s+- id:/m.test(reference)) {
    failures.push('PROMPT-PRESETS.md must not author or override shared presets');
  }
  if (!facts.includes('prompt_preset_catalog: "PROMPT-PRESETS.md"')) {
    failures.push('FACTS.md must point to the shared preset reference');
  }
  return failures;
}
