/**
 * Unit tests for resolveHeadless — the pure decision behind the "headless"
 * (translucent, no-terminal-to-focus) character render cue.
 *
 * Extracted from useExtensionMessages so it is testable without React,
 * mirroring existingAgents.test.ts / officeCanvasCursor.test.ts (the
 * deliberate e2e-over-unit policy forbids unit tests against the React
 * message handler itself).
 *
 * Run with: npm test
 */

import assert from 'node:assert/strict';

import { test } from 'vitest';

import { resolveHeadless } from '../src/office/engine/headlessAgent.js';

// ── no explicit override: falls back to the isExternal/runsTerminals heuristic ──

test('office runs terminals, external agent, no override: heuristic marks it headless', () => {
  assert.equal(resolveHeadless(true, undefined, true), true);
});

test('office runs terminals, internal agent, no override: heuristic leaves it alone', () => {
  assert.equal(resolveHeadless(false, undefined, true), false);
});

test('office runs no terminals, external agent, no override: heuristic is exempt (distinguishes nothing there)', () => {
  assert.equal(resolveHeadless(true, undefined, false), false);
});

test('office runs no terminals, internal agent, no override: stays false', () => {
  assert.equal(resolveHeadless(false, undefined, false), false);
});

// ── explicit override: a producer's stated value always wins ──────────────

test('office runs no terminals: an explicit true overrides the exempt heuristic', () => {
  assert.equal(resolveHeadless(false, true, false), true);
});

test('office runs terminals: an explicit false overrides a would-be-headless heuristic', () => {
  assert.equal(resolveHeadless(true, false, true), false);
});

test('explicit override does not need isExternal set at all', () => {
  assert.equal(resolveHeadless(undefined, true, false), true);
});
