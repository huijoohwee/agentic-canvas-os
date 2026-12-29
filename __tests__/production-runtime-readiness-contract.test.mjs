import assert from 'node:assert/strict'
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'

import {
  PRODUCTION_RUNTIME_READINESS_SCHEMA,
  readProductionRuntimeReadinessSchema,
  validateProductionRuntimeReadiness,
} from '../scripts/production-runtime-readiness-contract.mjs'
import { checkReadinessSchemaOwner } from '../scripts/check-readiness-schema-owner.mjs'

const revision = 'a'.repeat(40)
const docsRevision = 'b'.repeat(40)
const digest = 'c'.repeat(64)
const sample = {
  schema: PRODUCTION_RUNTIME_READINESS_SCHEMA,
  status: 'verified-build',
  source: { repository: 'huijoohwee/agentic-graph', revision, tree: 'd'.repeat(40) },
  agenticCanvasOs: { repository: 'huijoohwee/agentic-canvas-os', revision: docsRevision },
  catalogRevision: docsRevision,
  artifact: { algorithm: 'sha256', digest },
  immutableManifest: { algorithm: 'sha256', digest: 'e'.repeat(64) },
  mirror: { repository: 'huijoohwee/huijoohwee' },
  surfaces: ['/', '/agentic-graph'],
}

test('production runtime readiness binds app docs catalog artifact manifest mirror and surfaces', () => {
  assert.equal(validateProductionRuntimeReadiness(sample), sample)
  const schema = readProductionRuntimeReadinessSchema()
  assert.equal(schema.$id, 'https://agentic-canvas-os.dev/schemas/production-runtime-readiness/v2')
  assert.equal(schema.properties.schema.const, PRODUCTION_RUNTIME_READINESS_SCHEMA)
  assert.equal(schema.additionalProperties, false)
})

test('production runtime readiness rejects revision drift and unknown fields', () => {
  assert.throws(
    () => validateProductionRuntimeReadiness({ ...sample, catalogRevision: revision }),
    /catalog revision must equal/,
  )
  assert.throws(
    () => validateProductionRuntimeReadiness({ ...sample, deploymentId: 'mutable' }),
    /missing or unknown fields/,
  )
  assert.throws(
    () => validateProductionRuntimeReadiness({ ...sample, surfaces: ['/', '/agentic-os'] }),
    /apex and \/agentic-graph surfaces/,
  )
})

test('the readiness schema is a recorded copy of its Graph owner', t => {
  const { owner, source } = checkReadinessSchemaOwner()
  assert.equal(owner, 'github.com/huijoohwee/agentic-graph')
  assert.throws(() => checkReadinessSchemaOwner({ bytes: Buffer.from('{}') }), /differs from its owner record/)
  const graphRoot = mkdtempSync(join(tmpdir(), 'graph-schema-'))
  t.after(() => rmSync(graphRoot, { recursive: true, force: true }))
  mkdirSync(dirname(join(graphRoot, source)), { recursive: true })
  cpSync(new URL('../docs/schemas/production-runtime-readiness.v2.schema.json', import.meta.url), join(graphRoot, source))
  assert.equal(checkReadinessSchemaOwner({ graphRoot }).compared, true)
  writeFileSync(join(graphRoot, source), '{}')
  assert.throws(() => checkReadinessSchemaOwner({ graphRoot }), /Copy the owner's file/)
})
