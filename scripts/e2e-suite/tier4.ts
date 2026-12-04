import assert from "node:assert/strict";
import { FEATURE_IDS } from "./contracts.js";
import { TIER4_SCENARIO_TESTS } from "./tier4-scenarios.js";
import type { E2ETestCase, FeatureId } from "./types.js";

const EXPECTED_TIER4_COUNT = 9;
const VALID_FEATURES = new Set<FeatureId>(FEATURE_IDS);
const seenIds = new Set<string>();

assert.equal(
  TIER4_SCENARIO_TESTS.length,
  EXPECTED_TIER4_COUNT,
  `TIER4_TESTS must register exactly ${EXPECTED_TIER4_COUNT} scenario tests (got ${TIER4_SCENARIO_TESTS.length})`,
);

for (const test of TIER4_SCENARIO_TESTS) {
  assert.ok(
    test.id.length > 0 && !seenIds.has(test.id),
    `Duplicate or empty Tier 4 test ID: "${test.id}"`,
  );
  seenIds.add(test.id);
  assert.equal(
    test.tier,
    4,
    `Tier 4 test "${test.id}" declared invalid tier=${test.tier}`,
  );
  assert.ok(
    test.features.length >= 1,
    `Tier 4 test "${test.id}" must declare at least 1 FeatureId`,
  );
  for (const f of test.features) {
    assert.ok(
      VALID_FEATURES.has(f),
      `Tier 4 test "${test.id}" references invalid FeatureId "${f}"`,
    );
  }
}

export const TIER4_TESTS: readonly E2ETestCase[] = TIER4_SCENARIO_TESTS;
export default TIER4_TESTS;
