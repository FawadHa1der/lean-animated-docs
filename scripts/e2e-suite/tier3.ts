import assert from "node:assert/strict";
import { FEATURE_IDS } from "./contracts.js";
import { TIER3_PAIRWISE_TESTS } from "./tier3-pairwise.js";
import type { E2ETestCase, FeatureId } from "./types.js";

const EXPECTED_TIER3_COUNT = 18;
const VALID_FEATURES = new Set<FeatureId>(FEATURE_IDS);
const seenIds = new Set<string>();
const coveredFeatures = new Set<FeatureId>();

assert.equal(
  TIER3_PAIRWISE_TESTS.length,
  EXPECTED_TIER3_COUNT,
  `TIER3_TESTS must register exactly ${EXPECTED_TIER3_COUNT} pairwise tests (got ${TIER3_PAIRWISE_TESTS.length})`,
);

for (const test of TIER3_PAIRWISE_TESTS) {
  assert.ok(
    test.id.length > 0 && !seenIds.has(test.id),
    `Duplicate or empty Tier 3 test ID: "${test.id}"`,
  );
  seenIds.add(test.id);
  assert.equal(
    test.tier,
    3,
    `Tier 3 test "${test.id}" declared invalid tier=${test.tier}`,
  );
  const distinctFeatures = new Set<FeatureId>(test.features);
  assert.ok(
    distinctFeatures.size >= 2,
    `Tier 3 pairwise test "${test.id}" must cover >= 2 distinct FeatureIds (got ${JSON.stringify(test.features)})`,
  );
  for (const f of distinctFeatures) {
    assert.ok(
      VALID_FEATURES.has(f),
      `Tier 3 test "${test.id}" references invalid FeatureId "${f}"`,
    );
    coveredFeatures.add(f);
  }
}

const uncoveredFeatures = FEATURE_IDS.filter((f) => !coveredFeatures.has(f));
assert.equal(
  uncoveredFeatures.length,
  0,
  `TIER3_TESTS must cover all ${FEATURE_IDS.length} FeatureIds; missing: ${uncoveredFeatures.join(", ")}`,
);

export const TIER3_TESTS: readonly E2ETestCase[] = TIER3_PAIRWISE_TESTS;
export default TIER3_TESTS;
