import assert from "node:assert/strict";
import { FEATURE_IDS } from "./contracts.js";
import { TIER2_NAV_DEPLOY_CLI_TESTS } from "./tier2-nav-deploy-cli.js";
import { TIER2_READER_COVERAGE_TESTS } from "./tier2-reader-coverage.js";
import { TIER2_TEMPLATES_PLAYER_TESTS } from "./tier2-templates-player.js";
import type { E2ETestCase, FeatureId } from "./types.js";

export const TIER2_TESTS: readonly E2ETestCase[] = Object.freeze([
  ...TIER2_READER_COVERAGE_TESTS,
  ...TIER2_TEMPLATES_PLAYER_TESTS,
  ...TIER2_NAV_DEPLOY_CLI_TESTS,
]);

const TIER2_ID_PATTERN = /^T2-F(0[1-9]|1[0-4])-0[1-5]$/;

function assertTier2RegistryInvariants(tests: readonly E2ETestCase[]): void {
  assert.equal(
    tests.length,
    70,
    `Expected exact 70 Tier 2 tests, got ${tests.length}`,
  );

  const seenIds = new Set<string>();
  const featureCounts = new Map<FeatureId, number>(
    FEATURE_IDS.map((f) => [f, 0]),
  );

  for (const test of tests) {
    assert.ok(
      TIER2_ID_PATTERN.test(test.id),
      `Tier 2 test ID "${test.id}" does not match /^T2-F(0[1-9]|1[0-4])-0[1-5]$/`,
    );
    assert.equal(
      seenIds.has(test.id),
      false,
      `Duplicate Tier 2 test ID: "${test.id}"`,
    );
    seenIds.add(test.id);

    assert.equal(
      test.tier,
      2,
      `Tier 2 test "${test.id}" must declare tier === 2 (got ${String(test.tier)})`,
    );
    assert.equal(
      test.features.length,
      1,
      `Tier 2 test "${test.id}" should target exactly 1 primary FeatureId`,
    );

    const primaryFeature = test.features[0]!;
    assert.ok(
      featureCounts.has(primaryFeature),
      `Tier 2 test "${test.id}" references unknown FeatureId "${String(primaryFeature)}"`,
    );
    assert.ok(
      test.id.startsWith(`T2-${primaryFeature}-`),
      `Tier 2 test "${test.id}" prefix must match primary FeatureId "${primaryFeature}"`,
    );
    featureCounts.set(primaryFeature, (featureCounts.get(primaryFeature) ?? 0) + 1);
  }

  for (const featureId of FEATURE_IDS) {
    const count = featureCounts.get(featureId) ?? 0;
    assert.equal(
      count,
      5,
      `Expected exact 5 Tier 2 tests for feature ${featureId}, got ${count}`,
    );
  }
}

assertTier2RegistryInvariants(TIER2_TESTS);

export default TIER2_TESTS;
