import assert from "node:assert/strict";
import type { Locator, Page } from "playwright-core";
import {
  applyStudioJson,
  findShippedTemplateStep,
  openStudio,
  pauseStagePlayerIfPlaying,
  stepStagePlayerToIndex,
  waitForVersoProseReady,
} from "./browser.js";
import {
  ANALOGY_WORLD_TEMPLATES,
  CORE_ADVANCED_TEMPLATES,
  MOBILE_MAX_OVERFLOW_PX,
  MOBILE_VIEWPORT,
  PERSONA_IDS,
  PLAYFUL_DEEP_TEMPLATES,
  TEMPLATE_TEST_IDS,
  buildStudioExplanationFixture,
} from "./contracts.js";
import type {
  CoreAdvancedTemplateId,
  E2ETestCase,
  PersonaId,
  StudioStepSpec,
  TemplateId,
} from "./types.js";

function isTemplateId(value: string): value is TemplateId {
  return value in TEMPLATE_TEST_IDS;
}

function stripInlineMarkdownAndNormalize(value: string): string {
  return value
    .replace(/\*\*`([^`]+)`\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function makeTypedBoxesStep(id: string, caption: string, stepBadge?: string): StudioStepSpec {
  return {
    id,
    caption,
    durationMs: 2200,
    highlightCode: "#check (42 : Nat)",
    leanCheck: "#check (42 : Nat)",
    ...(stepBadge !== undefined ? { stepBadge } : {}),
    visual: {
      template: "typed-boxes",
      boxes: [
        { id: "b1", label: "42", typeBadge: "Nat", role: "value", highlight: true },
        { id: "b2", label: "true", typeBadge: "Bool", role: "value", highlight: false },
      ],
    },
  };
}

async function applyValidFixtureAndStep0(
  page: Page,
  fixture: Record<string, unknown>,
  label: string,
): Promise<void> {
  const status = await applyStudioJson(page, JSON.stringify(fixture, null, 2));
  assert.ok(
    status.includes("Valid Scene Schema"),
    `[${label}] Expected "Valid Scene Schema" status banner, got: "${status}"`,
  );
  await stepStagePlayerToIndex(page, 0);
}

async function assertInlineSvgZeroExternalImgs(
  root: Locator,
  stage: Locator,
  label: string,
): Promise<void> {
  const svgCount = await root.locator("svg").count();
  assert.ok(
    svgCount >= 1,
    `[${label}] Expected >= 1 inline <svg>, found ${svgCount}`,
  );
  const svgBox = await root.locator("svg").first().boundingBox();
  assert.ok(
    svgBox && svgBox.width >= 20 && svgBox.height >= 20,
    `[${label}] Expected visible non-empty inline <svg>, got box=${JSON.stringify(svgBox)}`,
  );
  assert.equal(
    await stage.locator("img").count(),
    0,
    `[${label}] Expected 0 <img> assets in StagePlayer`,
  );
  assert.equal(
    await stage.locator("img[src^='http']").count(),
    0,
    `[${label}] Expected 0 external http(s) <img> assets in StagePlayer`,
  );
}

export const TIER2_TEMPLATES_PLAYER_TESTS: readonly E2ETestCase[] = [
  // ── F06: Real-Life AnalogyFrame Banner, Micro-Bridge & Step Badges (5) ──
  {
    id: "T2-F06-01",
    tier: 2,
    features: ["F06"],
    title:
      "AnalogyFrame with maximum 4 bridge items renders cleanly without vertical clipping or horizontal overflow",
    async run(ctx) {
      const bridgeItems = [
        { realLife: "Ticket Booth", inLean: "pure x", familiar: "Promise.resolve" },
        { realLife: "Track Switch", inLean: ">>= f", familiar: "flatMap" },
        { realLife: "Safety Siding", inLean: "Option.none" },
        { realLife: "Arrival Stamp", inLean: "Option.some v", familiar: "Just v" },
      ];
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f06-01",
        title: "Four-Chip Analogy Bridge Boundary",
        analogy: {
          world: "Express Railway Dispatch",
          setting:
            "Each value rides on a checked track with automatic derailment protection.",
          icon: "train",
          bridge: bridgeItems,
        },
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F06-01");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        const frame = stage
          .locator("[data-testid='lad-analogy-frame']")
          .first();
        await frame.waitFor({ state: "visible", timeout: 5_000 });

        const chips = frame.locator(".lad-analogy-bridge .lad-analogy-chip");
        assert.equal(
          await chips.count(),
          4,
          "Expected exact 4 rendered .lad-analogy-chip items",
        );

        const layout = await frame.evaluate((frameEl) => {
          const stageEl = frameEl.closest("[data-testid='lad-stage-player']");
          const fRect = frameEl.getBoundingClientRect();
          const chipRects = Array.from(
            frameEl.querySelectorAll(".lad-analogy-bridge .lad-analogy-chip"),
          ).map((chip) => {
            const r = chip.getBoundingClientRect();
            return {
              text: (chip.textContent ?? "").replace(/\s+/g, " ").trim(),
              width: r.width,
              height: r.height,
              top: r.top,
              bottom: r.bottom,
              left: r.left,
              right: r.right,
            };
          });
          return {
            frameScrollH: frameEl.scrollHeight,
            frameClientH: frameEl.clientHeight,
            frameScrollW: frameEl.scrollWidth,
            frameClientW: frameEl.clientWidth,
            stageScrollW: stageEl ? stageEl.scrollWidth : 0,
            stageClientW: stageEl ? stageEl.clientWidth : 0,
            fRect: {
              top: fRect.top,
              bottom: fRect.bottom,
              left: fRect.left,
              right: fRect.right,
            },
            chipRects,
          };
        });

        assert.ok(
          layout.frameScrollH <= layout.frameClientH + 2,
          `AnalogyFrame clipped vertically (scrollHeight=${layout.frameScrollH} > clientHeight=${layout.frameClientH})`,
        );
        assert.ok(
          layout.frameScrollW <= layout.frameClientW + 2,
          `AnalogyFrame overflowed horizontally (scrollWidth=${layout.frameScrollW} > clientWidth=${layout.frameClientW})`,
        );
        assert.ok(
          layout.stageScrollW <= layout.stageClientW + 2,
          `StagePlayer overflowed horizontally (scrollWidth=${layout.stageScrollW} > clientWidth=${layout.stageClientW})`,
        );

        for (let i = 0; i < bridgeItems.length; i++) {
          const expected = bridgeItems[i]!;
          const chip = layout.chipRects[i]!;
          assert.ok(
            chip.width > 0 && chip.height > 0,
            `Chip #${i} has degenerate bounding box: ${JSON.stringify(chip)}`,
          );
          assert.ok(
            chip.top >= layout.fRect.top - 1 &&
              chip.bottom <= layout.fRect.bottom + 1 &&
              chip.left >= layout.fRect.left - 1 &&
              chip.right <= layout.fRect.right + 1,
            `Chip #${i} overflowed AnalogyFrame bounds: chip=${JSON.stringify(chip)}, frame=${JSON.stringify(layout.fRect)}`,
          );
          assert.ok(
            chip.text.includes(expected.realLife) &&
              chip.text.includes(expected.inLean) &&
              chip.text.includes("↔"),
            `Chip #${i} missing expected mapping "${expected.realLife} ↔ ${expected.inLean}", got: "${chip.text}"`,
          );
          if (expected.familiar) {
            assert.ok(
              chip.text.includes(expected.familiar),
              `Chip #${i} missing expected familiar label "${expected.familiar}", got: "${chip.text}"`,
            );
          }
        }
        session.assertZeroErrors("T2-F06-01");
      });
    },
  },
  {
    id: "T2-F06-02",
    tier: 2,
    features: ["F06"],
    title:
      "AnalogyFrame with omitted icon & bridge renders world + setting + default inline SVG without empty bridge stubs (and omitted analogy renders 0 frames)",
    async run(ctx) {
      const world = "Neighborhood Lending Library";
      const setting = "Color stickers on every spine show which shelf a book belongs to.";
      const minimalAnalogyFixture = buildStudioExplanationFixture({
        id: "e2e-t2-f06-02-min",
        title: "Minimal AnalogyFrame",
        analogy: { world, setting },
      });
      const noAnalogyFixture = buildStudioExplanationFixture({
        id: "e2e-t2-f06-02-none",
        title: "No AnalogyFrame",
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(
          session.page,
          minimalAnalogyFixture,
          "T2-F06-02:minimal",
        );

        const frame = session.page
          .locator("[data-testid='lad-analogy-frame']")
          .first();
        await frame.waitFor({ state: "visible", timeout: 5_000 });

        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await frame.locator(".lad-analogy-world").textContent()) ?? "",
          ),
          world,
        );
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await frame.locator(".lad-analogy-setting").textContent()) ?? "",
          ),
          setting,
        );
        assert.equal(
          await frame.locator("img").count(),
          0,
          "AnalogyFrame must never render <img> placeholders when icon is omitted",
        );

        const defaultIcon = frame.locator(
          ".lad-analogy-icon svg[data-analogy-icon='default']",
        );
        await defaultIcon.waitFor({ state: "visible", timeout: 5_000 });
        const iconBox = await defaultIcon.boundingBox();
        assert.ok(
          iconBox && iconBox.width > 0 && iconBox.height > 0,
          `Expected non-zero default inline SVG emblem, got box=${JSON.stringify(iconBox)}`,
        );
        const vectorCount = await defaultIcon
          .locator("path, circle, rect, line, polygon")
          .count();
        assert.ok(
          vectorCount >= 1,
          `Expected >= 1 vector primitive inside default emblem SVG, got ${vectorCount}`,
        );

        assert.equal(
          await frame.locator(".lad-analogy-bridge").count(),
          0,
          "Expected 0 .lad-analogy-bridge containers when analogy.bridge is omitted",
        );
        assert.equal(
          await frame.locator(".lad-analogy-chip").count(),
          0,
          "Expected 0 .lad-analogy-chip items when analogy.bridge is omitted",
        );

        // When analogy itself is omitted, the entire frame must not render.
        await applyValidFixtureAndStep0(
          session.page,
          noAnalogyFixture,
          "T2-F06-02:none",
        );
        assert.equal(
          await session.page
            .locator("[data-testid='lad-analogy-frame']")
            .count(),
          0,
          "Expected 0 lad-analogy-frame elements when analogy is omitted",
        );
        session.assertZeroErrors("T2-F06-02");
      });
    },
  },
  {
    id: "T2-F06-03",
    tier: 2,
    features: ["F06"],
    title:
      "Studio JSON schema validation rejects 5 bridge items (max 4), empty world='', and empty bridge=[] while keeping previous valid preview intact",
    async run(ctx) {
      const baseline = buildStudioExplanationFixture({
        id: "e2e-t2-f06-03-valid",
        title: "Baseline Valid Analogy",
        analogy: {
          world: "Baseline Valid World",
          setting: "A single checked label proves the baseline preview mounted.",
          icon: "parcel",
          bridge: [{ realLife: "Parcel Label", inLean: "x : Nat" }],
        },
      });

      const fiveBridge = buildStudioExplanationFixture({
        id: "e2e-t2-f06-03-five",
        title: "Too Many Bridge Items",
        analogy: {
          world: "Should Be Rejected Five",
          setting: "Five bridge chips violate AnalogyFrameSchema max(4).",
          bridge: [
            { realLife: "A", inLean: "a" },
            { realLife: "B", inLean: "b" },
            { realLife: "C", inLean: "c" },
            { realLife: "D", inLean: "d" },
            { realLife: "E", inLean: "e" },
          ],
        },
      });

      const emptyWorld = buildStudioExplanationFixture({
        id: "e2e-t2-f06-03-empty-world",
        title: "Empty World",
        analogy: {
          world: "",
          setting: "Empty world violates AnalogyFrameSchema min(1).",
          bridge: [{ realLife: "A", inLean: "a" }],
        },
      });

      const emptyBridge = buildStudioExplanationFixture({
        id: "e2e-t2-f06-03-empty-bridge",
        title: "Empty Bridge",
        analogy: {
          world: "Should Be Rejected Empty Bridge",
          setting: "Empty bridge array violates AnalogyFrameSchema min(1).",
          bridge: [],
        },
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, baseline, "T2-F06-03:base");

        const frame = session.page
          .locator("[data-testid='lad-analogy-frame']")
          .first();
        await frame.waitFor({ state: "visible", timeout: 5_000 });
        assert.ok(
          ((await frame.textContent()) ?? "").includes("Baseline Valid World"),
          "Baseline valid AnalogyFrame did not render before negative checks",
        );

        const assertPreservesBaseline = async (label: string): Promise<void> => {
          assert.equal(
            await frame.count(),
            1,
            `[${label}] Previous valid AnalogyFrame disappeared on invalid schema`,
          );
          const text = stripInlineMarkdownAndNormalize(
            (await frame.textContent()) ?? "",
          );
          assert.ok(
            text.includes("Baseline Valid World"),
            `[${label}] Preview mutated instead of retaining "Baseline Valid World"; got: "${text}"`,
          );
          assert.equal(
            await frame.locator(".lad-analogy-chip").count(),
            1,
            `[${label}] Preview bridge chip count mutated from baseline 1`,
          );
        };

        // 1. 5 bridge items -> rejected
        const statusFive = await applyStudioJson(
          session.page,
          JSON.stringify(fiveBridge, null, 2),
        );
        assert.ok(
          !statusFive.includes("Valid Scene Schema") && /bridge/i.test(statusFive),
          `Expected schema error citing "bridge" for 5 bridge items, got: "${statusFive}"`,
        );
        await assertPreservesBaseline("5-bridge-items");

        // 2. Empty world: "" -> rejected
        const statusEmptyWorld = await applyStudioJson(
          session.page,
          JSON.stringify(emptyWorld, null, 2),
        );
        assert.ok(
          !statusEmptyWorld.includes("Valid Scene Schema") &&
            /world/i.test(statusEmptyWorld),
          `Expected schema error citing "world" for empty world, got: "${statusEmptyWorld}"`,
        );
        await assertPreservesBaseline("empty-world");

        // 3. Empty bridge: [] -> rejected
        const statusEmptyBridge = await applyStudioJson(
          session.page,
          JSON.stringify(emptyBridge, null, 2),
        );
        assert.ok(
          !statusEmptyBridge.includes("Valid Scene Schema") &&
            /bridge/i.test(statusEmptyBridge),
          `Expected schema error citing "bridge" for empty bridge array, got: "${statusEmptyBridge}"`,
        );
        await assertPreservesBaseline("empty-bridge");

        session.assertZeroErrors("T2-F06-03");
      });
    },
  },
  {
    id: "T2-F06-04",
    tier: 2,
    features: ["F06"],
    title:
      "Omitted and whitespace-only stepBadge render zero empty ribbon/badge stubs while defined stepBadge renders cleanly",
    async run(ctx) {
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f06-04",
        title: "StepBadge Presence & Omission",
        steps: [
          makeTypedBoxesStep("step_with_badge", "First step has a badge.", "Step 1 · Setup"),
          makeTypedBoxesStep("step_without_badge", "Second step omits stepBadge."),
          makeTypedBoxesStep("step_blank_badge", "Third step has whitespace-only stepBadge.", "   "),
        ],
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F06-04");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        const badge = stage.locator("[data-testid='lad-step-badge']");
        const ribbon = stage.locator(".lad-step-ribbon");

        // Step 0: defined stepBadge
        assert.equal(await badge.count(), 1, "Step 1 should render lad-step-badge");
        assert.equal(await ribbon.count(), 1, "Step 1 should render .lad-step-ribbon");
        assert.equal(
          stripInlineMarkdownAndNormalize((await badge.first().textContent()) ?? ""),
          "Step 1 · Setup",
        );

        // Step 1: omitted stepBadge -> 0 stubs
        await stage.locator("[data-testid='lad-next-step']").click();
        assert.equal(
          await badge.count(),
          0,
          "Step 2 (omitted stepBadge) must render 0 lad-step-badge nodes",
        );
        assert.equal(
          await ribbon.count(),
          0,
          "Step 2 (omitted stepBadge) must render 0 .lad-step-ribbon stubs",
        );
        assert.equal(
          await stage.locator(".lad-step-ribbon-badge").count(),
          0,
          "Step 2 (omitted stepBadge) must render 0 .lad-step-ribbon-badge stubs",
        );

        // Step 2: whitespace-only stepBadge -> 0 stubs
        await stage.locator("[data-testid='lad-next-step']").click();
        assert.equal(
          await badge.count(),
          0,
          "Step 3 (whitespace stepBadge) must render 0 lad-step-badge stubs",
        );
        assert.equal(
          await ribbon.count(),
          0,
          "Step 3 (whitespace stepBadge) must render 0 .lad-step-ribbon stubs",
        );

        // Return to Step 0 -> badge cleanly reappears
        await stepStagePlayerToIndex(session.page, 0, stage);
        assert.equal(await badge.count(), 1, "Returning to Step 1 should restore lad-step-badge");
        assert.equal(
          stripInlineMarkdownAndNormalize((await badge.first().textContent()) ?? ""),
          "Step 1 · Setup",
        );
        session.assertZeroErrors("T2-F06-04");
      });
    },
  },
  {
    id: "T2-F06-05",
    tier: 2,
    features: ["F06"],
    title:
      "Long world & setting strings with unbroken tokens wrap cleanly at 390×844 mobile width with <= 4px horizontal overflow",
    async run(ctx) {
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f06-05",
        title: "Mobile Long Analogy Wrapping",
        analogy: {
          world:
            "International Automated Parcel Sorting & DependentTypeDispatchWarehouse_SuperLongIdentifierToken Station",
          setting:
            "Every single incoming package carries a machine-verified destination barcode checked before entering the sorting conveyor so impossible routes can never leave the warehouse floor under any circumstance.",
          icon: "parcel",
          bridge: [
            { realLife: "Barcode Scanner", inLean: "typecheck : Expr → Type" },
            { realLife: "Shipping Label", inLean: "(x : α)" },
            { realLife: "Checked Bin", inLean: "Vector α n" },
            { realLife: "Dispatch Manifest", inLean: "Sigma (fun n => Vector α n)" },
          ],
        },
      });

      await ctx.withPage(
        { site: "hub", viewport: MOBILE_VIEWPORT, deviceScaleFactor: 2 },
        async (session) => {
          await openStudio(session.page, session.baseUrl, { persona: "beginner" });
          await applyValidFixtureAndStep0(session.page, fixture, "T2-F06-05");

          const stage = session.page
            .locator("[data-testid='lad-stage-player']")
            .first();
          const frame = stage
            .locator("[data-testid='lad-analogy-frame']")
            .first();
          await frame.waitFor({ state: "visible", timeout: 5_000 });

          const metrics = await frame.evaluate((frameEl) => {
            const stageEl = frameEl.closest("[data-testid='lad-stage-player']");
            const worldEl = frameEl.querySelector(".lad-analogy-world");
            const settingEl = frameEl.querySelector(".lad-analogy-setting");
            const fRect = frameEl.getBoundingClientRect();
            const chipRights = Array.from(
              frameEl.querySelectorAll(".lad-analogy-chip"),
            ).map((c) => c.getBoundingClientRect().right);

            return {
              docOverflow:
                document.documentElement.scrollWidth - window.innerWidth,
              stageOverflow: stageEl
                ? stageEl.scrollWidth - stageEl.clientWidth
                : 0,
              frameOverflowX: frameEl.scrollWidth - frameEl.clientWidth,
              frameOverflowY: frameEl.scrollHeight - frameEl.clientHeight,
              frameRight: fRect.right,
              worldHeight: worldEl ? worldEl.getBoundingClientRect().height : 0,
              settingHeight: settingEl
                ? settingEl.getBoundingClientRect().height
                : 0,
              maxChipRight: chipRights.length > 0 ? Math.max(...chipRights) : 0,
            };
          });

          assert.ok(
            metrics.docOverflow <= MOBILE_MAX_OVERFLOW_PX,
            `Mobile 390px document horizontal overflow=${metrics.docOverflow}px > ${MOBILE_MAX_OVERFLOW_PX}px`,
          );
          assert.ok(
            metrics.stageOverflow <= 2,
            `Mobile 390px StagePlayer horizontal overflow=${metrics.stageOverflow}px`,
          );
          assert.ok(
            metrics.frameOverflowX <= 2,
            `Mobile 390px AnalogyFrame horizontal overflow=${metrics.frameOverflowX}px`,
          );
          assert.ok(
            metrics.frameOverflowY <= 2,
            `Mobile 390px AnalogyFrame vertical clipping=${metrics.frameOverflowY}px`,
          );
          assert.ok(
            metrics.frameRight <= MOBILE_VIEWPORT.width + 2,
            `AnalogyFrame right edge (${metrics.frameRight}px) exceeded ${MOBILE_VIEWPORT.width}px viewport`,
          );
          assert.ok(
            metrics.worldHeight > 24,
            `Expected long .lad-analogy-world to wrap onto >= 2 lines (height > 24px), got ${metrics.worldHeight}px`,
          );
          assert.ok(
            metrics.settingHeight > 30,
            `Expected long .lad-analogy-setting to wrap onto multiple lines (height > 30px), got ${metrics.settingHeight}px`,
          );
          assert.ok(
            metrics.maxChipRight <= metrics.frameRight + 1,
            `Bridge chip extended beyond AnalogyFrame right edge (${metrics.maxChipRight} > ${metrics.frameRight})`,
          );
          session.assertZeroErrors("T2-F06-05");
        },
      );
    },
  },

  // ── F07: 6 New Illustrated Interactive SVG Worlds — All Modes & Corners (5)
  {
    id: "T2-F07-01",
    tier: 2,
    features: ["F07"],
    title:
      "balance-scale handles all 3 tilts (left, right, balanced) and multi-step toggling back and forth with zero stale stamp",
    async run(ctx) {
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f07-01",
        title: "Balance Scale Three-Tilt Boundary",
        steps: [
          {
            id: "scale_three_tilts",
            caption: "Toggle across left, right, and balanced tilts cleanly.",
            visual: {
              template: "balance-scale",
              title: "Definitional Equality Scale",
              leftPan: { label: "LHS", expr: "(2 + 3) + 1", badge: "unreduced" },
              rightPan: { label: "RHS", expr: "6", badge: "target" },
              initialTilt: "left",
              stamp: "≡ rfl",
              steps: [
                {
                  id: "tilt_right",
                  buttonLabel: "Tip Right",
                  leftExpr: "5",
                  rightExpr: "6 + 1",
                  tilt: "right",
                  rule: "imbalance-right",
                  note: "Right pan is now heavier.",
                },
                {
                  id: "tilt_balanced",
                  buttonLabel: "Reduce Both",
                  leftExpr: "6",
                  rightExpr: "6",
                  tilt: "balanced",
                  rule: "rfl",
                  note: "Both pans reduce to the identical normal form 6.",
                },
                {
                  id: "tilt_left",
                  buttonLabel: "Tip Left Again",
                  leftExpr: "7",
                  rightExpr: "6",
                  tilt: "left",
                  rule: "imbalance-left",
                  note: "Left pan outweighs right pan again.",
                },
              ],
            },
          },
          makeTypedBoxesStep("scale_pad", "Padding step for min(2) schema."),
        ],
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F07-01");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        const scale = stage.locator("[data-testid='lad-balance-scale']").first();
        await scale.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(scale, stage, "T2-F07-01");

        const beam = scale.locator("svg .lad-bs-beam-g").first();
        const statusPill = scale.locator("[data-testid='lad-bs-status']").first();

        const assertScaleReadout = async (expected: {
          label: string;
          leftExpr: string;
          rightExpr: string;
          eqOp: ">" | "<" | "=";
          rule: string | null;
        }): Promise<void> => {
          const panExprs = scale.locator(".lad-world-pan-expr");
          assert.equal(
            await panExprs.count(),
            2,
            `[${expected.label}] Expected 2 .lad-world-pan-expr nodes`,
          );
          const leftText = stripInlineMarkdownAndNormalize(
            (await panExprs.nth(0).textContent()) ?? "",
          );
          const rightText = stripInlineMarkdownAndNormalize(
            (await panExprs.nth(1).textContent()) ?? "",
          );
          assert.equal(
            leftText,
            expected.leftExpr,
            `[${expected.label}] Left pan expression mismatch`,
          );
          assert.equal(
            rightText,
            expected.rightExpr,
            `[${expected.label}] Right pan expression mismatch`,
          );
          const eqText = stripInlineMarkdownAndNormalize(
            (await scale.locator(".lad-world-pan-eq").first().textContent()) ??
              "",
          );
          assert.equal(
            eqText,
            expected.eqOp,
            `[${expected.label}] Pan comparison operator mismatch`,
          );
          const ruleChip = scale.locator(".lad-world-rule-chip");
          if (expected.rule !== null) {
            assert.equal(
              await ruleChip.count(),
              1,
              `[${expected.label}] Expected 1 .lad-world-rule-chip node`,
            );
            const ruleText = stripInlineMarkdownAndNormalize(
              (await ruleChip.first().textContent()) ?? "",
            );
            assert.ok(
              ruleText.includes(expected.rule),
              `[${expected.label}] Expected .lad-world-rule-chip to include "${expected.rule}", got "${ruleText}"`,
            );
          } else {
            assert.equal(
              await ruleChip.count(),
              0,
              `[${expected.label}] Expected 0 .lad-world-rule-chip nodes in initial state`,
            );
          }
        };

        // Initial: left tilt, zero stamp/celebration
        assert.equal(await scale.getAttribute("data-tilt"), "left");
        assert.ok(
          ((await beam.getAttribute("style")) ?? "").includes("rotate(-10deg)"),
          `Expected initial left beam rotate(-10deg), got: ${String(await beam.getAttribute("style"))}`,
        );
        assert.equal(await scale.locator("svg .lad-bs-celebrate").count(), 0);
        assert.equal(await scale.locator(".lad-world-stamp-chip").count(), 0);
        await assertScaleReadout({
          label: "initial",
          leftExpr: "(2 + 3) + 1",
          rightExpr: "6",
          eqOp: ">",
          rule: null,
        });

        // Step 0 -> right tilt
        const btnRight = scale.locator(".lad-world-btn-row button.lad-world-btn", {
          hasText: "Tip Right",
        });
        assert.ok((await btnRight.isVisible()) && (await btnRight.isEnabled()));
        await btnRight.click();
        assert.equal(await scale.getAttribute("data-tilt"), "right");
        assert.ok(
          ((await beam.getAttribute("style")) ?? "").includes("rotate(10deg)"),
        );
        assert.equal(await scale.locator("svg .lad-bs-celebrate").count(), 0);
        assert.equal(await scale.locator(".lad-world-stamp-chip").count(), 0);
        assert.ok(
          ((await scale.textContent()) ?? "").includes("Right pan is now heavier."),
        );
        await assertScaleReadout({
          label: "tip-right",
          leftExpr: "5",
          rightExpr: "6 + 1",
          eqOp: "<",
          rule: "imbalance-right",
        });

        // Step 1 -> balanced with stamp
        const btnBalanced = scale.locator(
          ".lad-world-btn-row button.lad-world-btn",
          { hasText: "Reduce Both" },
        );
        await btnBalanced.click();
        assert.equal(await scale.getAttribute("data-tilt"), "balanced");
        assert.ok(
          ((await beam.getAttribute("style")) ?? "").includes("rotate(0deg)"),
        );
        assert.equal(await scale.locator("svg .lad-bs-celebrate").count(), 1);
        assert.equal(await scale.locator(".lad-world-stamp-chip").count(), 1);
        assert.ok(
          ((await scale.locator(".lad-world-stamp-chip").textContent()) ?? "").includes(
            "≡ rfl",
          ),
        );
        assert.ok(((await statusPill.getAttribute("class")) ?? "").includes("is-ok"));
        await assertScaleReadout({
          label: "reduce-both",
          leftExpr: "6",
          rightExpr: "6",
          eqOp: "=",
          rule: "rfl",
        });

        // Step 2 -> back to left tilt -> stamp MUST clear (zero stale stamp)
        const btnLeft = scale.locator(".lad-world-btn-row button.lad-world-btn", {
          hasText: "Tip Left Again",
        });
        await btnLeft.click();
        assert.equal(await scale.getAttribute("data-tilt"), "left");
        assert.ok(
          ((await beam.getAttribute("style")) ?? "").includes("rotate(-10deg)"),
        );
        assert.equal(
          await scale.locator("svg .lad-bs-celebrate").count(),
          0,
          "Stale SVG .lad-bs-celebrate persisted after tilting away from balanced",
        );
        assert.equal(
          await scale.locator(".lad-world-stamp-chip").count(),
          0,
          "Stale .lad-world-stamp-chip persisted after tilting away from balanced",
        );
        assert.ok(
          ((await statusPill.getAttribute("class")) ?? "").includes("is-warn"),
        );
        await assertScaleReadout({
          label: "tip-left-again",
          leftExpr: "7",
          rightExpr: "6",
          eqOp: ">",
          rule: "imbalance-left",
        });

        // Balanced again -> Reset to Initial -> cleanly restores initial left tilt with zero stamp
        await btnBalanced.click();
        assert.equal(await scale.locator("svg .lad-bs-celebrate").count(), 1);
        await assertScaleReadout({
          label: "re-balanced",
          leftExpr: "6",
          rightExpr: "6",
          eqOp: "=",
          rule: "rfl",
        });
        const resetBtn = scale.locator(
          ".lad-world-btn-row button.lad-world-btn.is-subtle",
          { hasText: /Initial/i },
        );
        assert.ok((await resetBtn.isVisible()) && (await resetBtn.isEnabled()));
        await resetBtn.click();
        assert.equal(await scale.getAttribute("data-tilt"), "left");
        assert.ok(
          ((await beam.getAttribute("style")) ?? "").includes("rotate(-10deg)"),
        );
        assert.equal(await scale.locator("svg .lad-bs-celebrate").count(), 0);
        assert.equal(await scale.locator(".lad-world-stamp-chip").count(), 0);
        await assertScaleReadout({
          label: "reset-initial",
          leftExpr: "(2 + 3) + 1",
          rightExpr: "6",
          eqOp: ">",
          rule: null,
        });

        session.assertZeroErrors("T2-F07-01");
      });
    },
  },
  {
    id: "T2-F07-02",
    tier: 2,
    features: ["F07"],
    title:
      "vending-machine supports all 3 modes (function, curry, dependent) with live chute-shape morphing",
    async run(ctx) {
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f07-02",
        title: "Vending Machine All 3 Modes",
        steps: [
          {
            id: "vm_function",
            caption: "Standard function dispenser mode.",
            visual: {
              template: "vending-machine",
              mode: "function",
              title: "Double Dispenser",
              machineLabel: "Nat → Nat",
              slots: [
                {
                  id: "s1",
                  coinLabel: "Coin 3",
                  coinType: "Nat",
                  outputLabel: "6",
                  outputType: "Nat",
                  chuteShape: "box",
                  note: "3 doubled yields 6.",
                },
                {
                  id: "s2",
                  coinLabel: "Coin 7",
                  coinType: "Nat",
                  outputLabel: "14",
                  outputType: "Nat",
                  chuteShape: "capsule",
                  note: "7 doubled yields 14.",
                },
              ],
            },
          },
          {
            id: "vm_curry",
            caption: "Curried vending machine returns a mini-machine.",
            visual: {
              template: "vending-machine",
              mode: "curry",
              title: "Curried Adder",
              machineLabel: "Nat → (Nat → Nat)",
              slots: [
                {
                  id: "c1",
                  coinLabel: "Insert 5",
                  outputLabel: "(+ 5)",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Dispenses an add-5 mini-machine.",
                },
                {
                  id: "c2",
                  coinLabel: "Insert 10",
                  outputLabel: "(+ 10)",
                  outputType: "Nat → Nat",
                  chuteShape: "mini-machine",
                  note: "Dispenses an add-10 mini-machine.",
                },
              ],
            },
          },
          {
            id: "vm_dependent",
            caption: "Dependent vending machine morphs output chute shape and type.",
            visual: {
              template: "vending-machine",
              mode: "dependent",
              title: "Dependent Morphing Chute",
              machineLabel: "(b : Bool) → Pick b",
              slots: [
                {
                  id: "d1",
                  coinLabel: "true",
                  coinType: "Bool",
                  outputLabel: "42",
                  outputType: "Nat",
                  chuteShape: "gem",
                  note: "true morphs the chute to dispense a Nat gem.",
                },
                {
                  id: "d2",
                  coinLabel: "false",
                  coinType: "Bool",
                  outputLabel: '"hello"',
                  outputType: "String",
                  chuteShape: "ticket",
                  note: "false morphs the chute to dispense a String ticket.",
                },
              ],
            },
          },
        ],
      });

      const modeExpectations = [
        {
          mode: "function",
          pillText: "Function Dispenser",
          slot0: { output: "6", type: "Nat", note: "3 doubled yields 6.", shape: "box" },
          slot1: { output: "14", type: "Nat", note: "7 doubled yields 14.", shape: "capsule" },
        },
        {
          mode: "curry",
          pillText: "Curried · Returns Mini-Machine",
          slot0: { output: "(+ 5)", type: "Nat → Nat", note: "Dispenses an add-5 mini-machine.", shape: "mini-machine" },
          slot1: { output: "(+ 10)", type: "Nat → Nat", note: "Dispenses an add-10 mini-machine.", shape: "mini-machine" },
        },
        {
          mode: "dependent",
          pillText: "Dependent · Coin Morphs Chute",
          slot0: { output: "42", type: "Nat", note: "true morphs the chute to dispense a Nat gem.", shape: "gem" },
          slot1: { output: '"hello"', type: "String", note: "false morphs the chute to dispense a String ticket.", shape: "ticket" },
        },
      ] as const;

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F07-02");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();

        for (let stepIdx = 0; stepIdx < modeExpectations.length; stepIdx++) {
          const exp = modeExpectations[stepIdx]!;
          await stepStagePlayerToIndex(session.page, stepIdx, stage);

          const vm = stage.locator("[data-testid='lad-vending-machine']").first();
          await vm.waitFor({ state: "visible", timeout: 5_000 });
          await assertInlineSvgZeroExternalImgs(vm, stage, `T2-F07-02:${exp.mode}`);

          assert.equal(await vm.getAttribute("data-mode"), exp.mode);
          const pillText = stripInlineMarkdownAndNormalize(
            (await vm.locator(".lad-world-pill.is-type").first().textContent()) ?? "",
          );
          assert.ok(
            pillText.includes(exp.pillText),
            `Expected mode pill "${exp.pillText}" in ${exp.mode}, got "${pillText}"`,
          );

          const slotBtns = vm.locator(".lad-world-btn-row button.lad-world-btn");
          assert.equal(await slotBtns.count(), 2);

          // Click slot 0 then slot 1
          for (const [sIdx, sExp] of [
            [0, exp.slot0],
            [1, exp.slot1],
          ] as const) {
            const btn = slotBtns.nth(sIdx);
            const otherBtn = slotBtns.nth(1 - sIdx);
            assert.ok((await btn.isVisible()) && (await btn.isEnabled()));
            await btn.click();
            assert.equal(
              await btn.getAttribute("aria-pressed"),
              "true",
              `[${exp.mode} slot ${sIdx}] Expected clicked slot aria-pressed="true"`,
            );
            assert.equal(
              await otherBtn.getAttribute("aria-pressed"),
              "false",
              `[${exp.mode} slot ${sIdx}] Expected sibling slot #${1 - sIdx} aria-pressed="false" (mutual exclusion)`,
            );
            const bannerText = stripInlineMarkdownAndNormalize(
              (await vm.locator(".lad-world-banner").textContent()) ?? "",
            );
            assert.ok(
              bannerText.includes(sExp.output) &&
                bannerText.includes(sExp.type) &&
                bannerText.includes(sExp.note),
              `[${exp.mode} slot ${sIdx}] Banner missing expected output/type/note: "${bannerText}"`,
            );
            assert.equal(
              await vm.locator(`svg [data-chute-shape='${sExp.shape}']`).count(),
              2,
              `[${exp.mode} slot ${sIdx}] Expected 2 SVG silhouettes (pickup tray + output plaque) with data-chute-shape="${sExp.shape}"`,
            );
            const otherShape = sIdx === 0 ? exp.slot1.shape : exp.slot0.shape;
            if (otherShape !== sExp.shape) {
              assert.equal(
                await vm.locator(`svg [data-chute-shape='${otherShape}']`).count(),
                0,
                `[${exp.mode} slot ${sIdx}] Expected 0 stale SVG silhouettes for non-selected shape "${otherShape}"`,
              );
            }
          }
        }
        session.assertZeroErrors("T2-F07-02");
      });
    },
  },
  {
    id: "T2-F07-03",
    tier: 2,
    features: ["F07"],
    title:
      "bouncer-gate handles 0-pass all-reject visitors AND mixed pass+reject visitors with distinct visual pass/bounce states",
    async run(ctx) {
      const zeroPassVisitors = [
        {
          id: "v_neg",
          name: "Alpha Negative",
          badge: "-3",
          pass: false,
          verdict: "REJECTED_NEG",
          reason: "Negative numbers cannot enter Nat club.",
        },
        {
          id: "v_str",
          name: "Beta Text",
          badge: '"oops"',
          pass: false,
          verdict: "REJECTED_STR",
          reason: "Strings fail numeric badge check.",
        },
        {
          id: "v_bool",
          name: "Gamma Flag",
          badge: "false",
          pass: false,
          verdict: "REJECTED_BOOL",
          reason: "Booleans are not natural numbers.",
        },
      ];

      const mixedVisitors = [
        {
          id: "m_ok_1",
          name: "Delta Valid",
          badge: "7 : Nat",
          pass: true,
          verdict: "ADMITTED_SEVEN",
          reason: "7 carries a valid Nat badge.",
        },
        {
          id: "m_bad_1",
          name: "Epsilon Intruder",
          badge: "true : Bool",
          pass: false,
          verdict: "BOUNCED_BOOL",
          reason: "Bool badge fails Nat scanner.",
        },
        {
          id: "m_ok_2",
          name: "Zeta Zero",
          badge: "0 : Nat",
          pass: true,
          verdict: "ADMITTED_ZERO",
          reason: "0 is a valid base Nat.",
        },
        {
          id: "m_bad_2",
          name: "Eta String",
          badge: '"hi" : String',
          pass: false,
          verdict: "BOUNCED_STRING",
          reason: "String badge bounced at gate.",
        },
      ];

      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f07-03",
        title: "Bouncer Gate 0-Pass & Mixed Boundary",
        steps: [
          {
            id: "bg_zero_pass",
            caption: "All visitors fail the gate rule.",
            visual: {
              template: "bouncer-gate",
              title: "Strict Positivity Scanner (0 Pass)",
              gateRule: "Requires valid Nat witness",
              scannerLabel: "TYPE SCANNER",
              visitors: zeroPassVisitors,
            },
          },
          {
            id: "bg_mixed",
            caption: "Mixed passing and rejected visitors flip the gate arm.",
            visual: {
              template: "bouncer-gate",
              title: "Mixed Visitor Gate",
              gateRule: "Requires valid Nat witness",
              scannerLabel: "TYPE SCANNER",
              visitors: mixedVisitors,
            },
          },
        ],
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F07-03");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();

        // Step 0: 0-pass visitors (all reject)
        const gate0 = stage.locator("[data-testid='lad-bouncer-gate']").first();
        await gate0.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(gate0, stage, "T2-F07-03:zero-pass");

        const btns0 = gate0.locator(".lad-world-btn-row button.lad-world-btn");
        assert.equal(await btns0.count(), zeroPassVisitors.length);
        for (let i = 0; i < zeroPassVisitors.length; i++) {
          const visitor = zeroPassVisitors[i]!;
          const btn = btns0.nth(i);
          assert.ok(
            ((await btn.textContent()) ?? "").includes(visitor.name),
            `Positional button #${i} did not match visitor "${visitor.name}"`,
          );
          await btn.click();
          assert.equal(await gate0.getAttribute("data-verdict"), "reject");
          assert.equal(await gate0.locator(".lad-bg-visitor-bonk").count(), 1);
          assert.equal(await gate0.locator(".lad-bg-visitor-pass").count(), 0);
          assert.equal(
            await gate0.locator(".lad-world-banner.is-fail.lad-bg-card-bonk").count(),
            1,
          );
          assert.ok(
            ((await gate0.locator(".lad-bg-arm-g").getAttribute("style")) ?? "").includes(
              "rotate(0deg)",
            ),
          );
          assert.ok(((await gate0.locator("svg").textContent()) ?? "").includes("BLOCKED"));
          const bannerText = stripInlineMarkdownAndNormalize(
            (await gate0.locator(".lad-world-banner").textContent()) ?? "",
          );
          assert.ok(
            bannerText.includes(visitor.verdict) &&
              bannerText.includes(visitor.reason),
            `0-pass visitor #${i} missing verdict/reason in banner: "${bannerText}"`,
          );
        }

        // Step 1: mixed pass + reject visitors
        await stepStagePlayerToIndex(session.page, 1, stage);
        const gate1 = stage.locator("[data-testid='lad-bouncer-gate']").first();
        await gate1.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(gate1, stage, "T2-F07-03:mixed");

        const btns1 = gate1.locator(".lad-world-btn-row button.lad-world-btn");
        assert.equal(await btns1.count(), mixedVisitors.length);
        for (let i = 0; i < mixedVisitors.length; i++) {
          const visitor = mixedVisitors[i]!;
          const btn = btns1.nth(i);
          assert.ok(
            ((await btn.textContent()) ?? "").includes(visitor.name),
            `Mixed positional button #${i} did not match visitor "${visitor.name}"`,
          );
          await btn.click();

          const expectedVerdictAttr = visitor.pass ? "pass" : "reject";
          assert.equal(await gate1.getAttribute("data-verdict"), expectedVerdictAttr);
          const armStyle =
            (await gate1.locator(".lad-bg-arm-g").getAttribute("style")) ?? "";
          const svgText = (await gate1.locator("svg").textContent()) ?? "";
          const btnCls = (await btn.getAttribute("class")) ?? "";

          if (visitor.pass) {
            assert.ok(armStyle.includes("rotate(66deg)"), `Pass arm did not open: ${armStyle}`);
            assert.ok(svgText.includes("PASSED"), "Pass SVG missing PASSED plaque");
            assert.ok(btnCls.includes("is-active") && btnCls.includes("is-pass"));
            assert.equal(
              await gate1.locator(".lad-world-banner.is-ok.lad-bg-card-pass").count(),
              1,
            );
            assert.equal(await gate1.locator(".lad-bg-visitor-pass").count(), 1);
            assert.equal(await gate1.locator(".lad-bg-visitor-bonk").count(), 0);
          } else {
            assert.ok(armStyle.includes("rotate(0deg)"), `Reject arm not closed: ${armStyle}`);
            assert.ok(svgText.includes("BLOCKED"), "Reject SVG missing BLOCKED plaque");
            assert.ok(btnCls.includes("is-active") && btnCls.includes("is-reject"));
            assert.equal(
              await gate1.locator(".lad-world-banner.is-fail.lad-bg-card-bonk").count(),
              1,
            );
            assert.equal(await gate1.locator(".lad-bg-visitor-bonk").count(), 1);
            assert.equal(await gate1.locator(".lad-bg-visitor-pass").count(), 0);
          }

          const bannerText = stripInlineMarkdownAndNormalize(
            (await gate1.locator(".lad-world-banner").textContent()) ?? "",
          );
          assert.ok(
            bannerText.includes(visitor.verdict) &&
              bannerText.includes(visitor.reason),
            `Mixed visitor #${i} missing verdict/reason in banner: "${bannerText}"`,
          );
        }
        session.assertZeroErrors("T2-F07-03");
      });
    },
  },
  {
    id: "T2-F07-04",
    tier: 2,
    features: ["F07"],
    title:
      "kitchen-assembly supports all 3 modes (recipe, parallel-belts, stack-vs-bowl with Depth #4 comparison)",
    async run(ctx) {
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f07-04",
        title: "Kitchen Assembly All 3 Modes",
        steps: [
          {
            id: "ka_recipe",
            caption: "Sequential recipe belt halts downstream after failure.",
            visual: {
              template: "kitchen-assembly",
              mode: "recipe",
              title: "Sequential Monad Belt",
              stations: [
                { id: "st1", label: "Wash", item: "Fresh Veg", status: "ok", note: "Station 1 washed cleanly." },
                { id: "st2", label: "Chop", item: "Missing Knife", status: "fail", note: "Station 2 halted the belt." },
                { id: "st3", label: "Simmer", item: "Soup Pot", status: "ok", note: "Station 3 never reached after halt." },
              ],
            },
          },
          {
            id: "ka_parallel",
            caption: "Parallel belts run every lane independently and combine results.",
            visual: {
              template: "kitchen-assembly",
              mode: "parallel-belts",
              title: "Applicative Parallel Belts",
              stations: [
                { id: "p1", label: "Name Check", item: "Ada", status: "ok", note: "Name lane passed." },
                { id: "p2", label: "Email Check", item: "Warn", status: "warn", note: "Email lane flagged warning." },
                { id: "p3", label: "Age Check", item: "-5", status: "fail", note: "Age lane collected error." },
              ],
            },
          },
          {
            id: "ka_stack",
            caption: "Compare linear call-stack growth against constant tail-recursive bowl reuse.",
            visual: {
              template: "kitchen-assembly",
              mode: "stack-vs-bowl",
              title: "Plate Stack vs Mixing Bowl",
              stations: [
                { id: "sb1", label: "Naive", item: "Stack", status: "fail", note: "Plates stack up per call." },
                { id: "sb2", label: "TailRec", item: "Bowl", status: "ok", note: "Single mixing bowl reused." },
              ],
              comparison: {
                leftLabel: "Naive Plate Stack",
                leftDepths: [1, 3, 5, 10],
                leftNote: "Grows O(n) with input depth.",
                rightLabel: "Tail-Rec Mixing Bowl",
                rightDepths: [1, 1, 1, 1],
                rightNote: "Stays O(1) constant frames.",
              },
            },
          },
        ],
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F07-04");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();

        // Step 0: recipe mode
        const ka0 = stage.locator("[data-testid='lad-kitchen-assembly']").first();
        await ka0.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(ka0, stage, "T2-F07-04:recipe");
        assert.equal(await ka0.getAttribute("data-mode"), "recipe");
        assert.ok(((await ka0.locator("svg").textContent()) ?? "").includes("HALTED"));

        const recipeBtns = ka0.locator(
          ".lad-world-btn-row[aria-label='Kitchen stations'] button.lad-world-btn",
        );
        await recipeBtns.nth(0).click();
        assert.ok(
          ((await ka0.locator(".lad-world-banner").getAttribute("class")) ?? "").includes(
            "is-ok",
          ),
        );
        assert.ok(
          ((await ka0.locator(".lad-world-banner").textContent()) ?? "").includes(
            "Station 1 washed cleanly.",
          ),
        );
        await recipeBtns.nth(1).click();
        assert.ok(
          ((await ka0.locator(".lad-world-banner").getAttribute("class")) ?? "").includes(
            "is-fail",
          ),
        );
        assert.ok(
          ((await ka0.locator(".lad-world-banner").textContent()) ?? "").includes(
            "Station 2 halted the belt.",
          ),
        );
        const stepArrow = ka0.locator("button.lad-world-btn.is-subtle", {
          hasText: /Step/i,
        });
        assert.ok((await stepArrow.isVisible()) && (await stepArrow.isEnabled()));
        await stepArrow.click();
        assert.ok(
          ((await ka0.locator(".lad-world-banner").textContent()) ?? "").includes(
            "Station 3 never reached after halt.",
          ),
        );

        // Step 1: parallel-belts mode
        await stepStagePlayerToIndex(session.page, 1, stage);
        const ka1 = stage.locator("[data-testid='lad-kitchen-assembly']").first();
        await ka1.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(ka1, stage, "T2-F07-04:parallel");
        assert.equal(await ka1.getAttribute("data-mode"), "parallel-belts");
        const parallelSvgText = (await ka1.locator("svg").textContent()) ?? "";
        assert.ok(
          parallelSvgText.includes("COMBINE TRAY") &&
            parallelSvgText.includes("All lanes ran!"),
          `parallel-belts SVG missing combine-tray labels: "${parallelSvgText}"`,
        );

        const parallelBtns = ka1.locator(
          ".lad-world-btn-row[aria-label='Kitchen stations'] button.lad-world-btn",
        );
        await parallelBtns.nth(2).click();
        assert.ok(
          ((await parallelBtns.nth(2).getAttribute("class")) ?? "").includes(
            "is-active",
          ),
        );
        assert.ok(
          ((await ka1.locator(".lad-world-banner").textContent()) ?? "").includes(
            "Age lane collected error.",
          ),
        );

        // Step 2: stack-vs-bowl mode with Depth #4
        await stepStagePlayerToIndex(session.page, 2, stage);
        const ka2 = stage.locator("[data-testid='lad-kitchen-assembly']").first();
        await ka2.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(ka2, stage, "T2-F07-04:stack-vs-bowl");
        assert.equal(await ka2.getAttribute("data-mode"), "stack-vs-bowl");

        const stackSvgTextBefore = (await ka2.locator("svg").textContent()) ?? "";
        assert.ok(
          stackSvgTextBefore.includes("1 Bowl Reused!") &&
            stackSvgTextBefore.includes("VS"),
          `stack-vs-bowl SVG missing expected comparison text: "${stackSvgTextBefore}"`,
        );
        assert.equal(
          await ka2.locator(".lad-world-compare-grid .lad-world-compare-card.is-fail").count(),
          1,
        );
        assert.equal(
          await ka2.locator(".lad-world-compare-grid .lad-world-compare-card.is-ok").count(),
          1,
        );

        const depth4Btn = ka2.locator(
          "[aria-label='Stack growth steps'] button.lad-world-btn",
          { hasText: "Depth #4" },
        );
        await depth4Btn.waitFor({ state: "visible", timeout: 5_000 });
        await depth4Btn.click();

        const leftTag = stripInlineMarkdownAndNormalize(
          (await ka2
            .locator(".lad-world-compare-card.is-fail .lad-world-tag")
            .textContent()) ?? "",
        );
        const rightTag = stripInlineMarkdownAndNormalize(
          (await ka2
            .locator(".lad-world-compare-card.is-ok .lad-world-tag")
            .textContent()) ?? "",
        );
        assert.equal(leftTag, "10", `Expected stack Depth #4 left tag "10", got "${leftTag}"`);
        assert.equal(rightTag, "1", `Expected bowl Depth #4 right tag "1", got "${rightTag}"`);
        assert.ok(
          ((await ka2.locator("svg").textContent()) ?? "").includes("×10"),
          "Expected SVG stack depth label ×10 after clicking Depth #4",
        );

        session.assertZeroErrors("T2-F07-04");
      });
    },
  },
  {
    id: "T2-F07-05",
    tier: 2,
    features: ["F07"],
    title:
      "real-world-ledger (all 4 modes incl. slice-window disabled boundaries) AND scope-curtain (all 3 modes) render inline SVG with zero external images",
    async run(ctx) {
      const ledgerFixture = buildStudioExplanationFixture({
        id: "e2e-t2-f07-05-ledger",
        title: "Real-World Ledger All 4 Modes",
        steps: [
          {
            id: "rwl_notebook",
            caption: "Sole bookmark edits in place; two bookmarks photocopy.",
            visual: {
              template: "real-world-ledger",
              mode: "notebook-rc",
              title: "Notebook Reference Count",
              toggleA: "1 Reader (In-Place)",
              toggleB: "2 Readers (Photocopy)",
              items: [
                { id: "n1", label: "Sole Owner", detail: "Edits page in place with 0 copies.", badge: "RC=1", active: true },
                { id: "n2", label: "Shared Copy", detail: "Photocopies notebook to protect other reader.", badge: "RC=2" },
              ],
            },
          },
          {
            id: "rwl_receipt",
            caption: "Compare rollback receipt against persistent whiteboard.",
            visual: {
              template: "real-world-ledger",
              mode: "receipt-vs-board",
              title: "Receipt vs Whiteboard",
              toggleA: "Receipt (Undo)",
              toggleB: "Whiteboard (Keep Log)",
              items: [
                { id: "r1", label: "Receipt", detail: "Error tears up the whole receipt.", active: true },
                { id: "r2", label: "Whiteboard", detail: "Error keeps earlier notes on the board." },
              ],
            },
          },
          {
            id: "rwl_layers",
            caption: "Click effect layers to inspect stacked capabilities.",
            visual: {
              template: "real-world-ledger",
              mode: "effect-layers",
              title: "Effect Stack Layers",
              items: [
                { id: "l1", label: "Config Layer", detail: "Reads immutable settings.", badge: "Reader", active: true },
                { id: "l2", label: "Counter Layer", detail: "Tracks mutable step count.", badge: "State" },
                { id: "l3", label: "Error Layer", detail: "Short-circuits on failure.", badge: "Except" },
              ],
            },
          },
          {
            id: "rwl_slice",
            caption: "Move slice window bounds without copying underlying string.",
            visual: {
              template: "real-world-ledger",
              mode: "slice-window",
              title: "Zero-Copy String Slice Window",
              items: [
                { id: "sw1", label: "Window", detail: "Adjust start and end pointers directly.", active: true },
              ],
              sliceData: {
                fullText: "Lean 4!",
                start: 0,
                end: 7,
                unitLabel: "chars",
              },
            },
          },
        ],
      });

      const curtainFixture = buildStudioExplanationFixture({
        id: "e2e-t2-f07-05-curtain",
        title: "Scope Curtain All 3 Modes",
        steps: [
          {
            id: "sc_curtain",
            caption: "Opening a namespace draws back the curtain.",
            visual: {
              template: "scope-curtain",
              mode: "curtain",
              title: "Namespace Curtain",
              scenes: [
                {
                  id: "c_closed",
                  triggerLabel: "Before open",
                  contextItems: [
                    { name: "Nat.add", value: "global", visible: true },
                    { name: "secretHelper", value: "private", visible: false },
                  ],
                  goalOrResult: "Only public names visible",
                  note: "Hidden helper stays behind the curtain.",
                },
                {
                  id: "c_open",
                  triggerLabel: "After open",
                  contextItems: [
                    { name: "Nat.add", value: "global", visible: true },
                    { name: "secretHelper", value: "opened", visible: true, highlight: true },
                  ],
                  goalOrResult: "All helpers visible in scope",
                  note: "Curtain opens to reveal scoped helper.",
                },
              ],
            },
          },
          {
            id: "sc_quest",
            caption: "Tactic quest updates goal and inventory.",
            visual: {
              template: "scope-curtain",
              mode: "tactic-quest",
              title: "Tactic Quest Board",
              scenes: [
                {
                  id: "q1",
                  triggerLabel: "Start Quest",
                  contextItems: [{ name: "hp", value: "P", visible: true }],
                  goalOrResult: "⊢ P ∧ Q",
                  note: "Need both P and Q.",
                },
                {
                  id: "q2",
                  triggerLabel: "Apply constructor",
                  contextItems: [
                    { name: "hp", value: "P", visible: true },
                    { name: "hq", value: "Q", visible: true, highlight: true },
                  ],
                  goalOrResult: "Goals accomplished!",
                  note: "Both subgoals discharged.",
                },
              ],
            },
          },
          {
            id: "sc_ast",
            caption: "conv zoom focuses directly on an inner sub-expression.",
            visual: {
              template: "scope-curtain",
              mode: "ast-zoom",
              title: "AST Sub-Expression Zoom",
              scenes: [
                {
                  id: "a1",
                  triggerLabel: "Whole Expr",
                  focusedExpr: "(a + b) + c = c + (a + b)",
                  contextItems: [{ name: "path", value: "root", visible: true }],
                  goalOrResult: "Zoomed out at root",
                  note: "Inspecting full equation.",
                },
                {
                  id: "a2",
                  triggerLabel: "Zoom LHS inner",
                  focusedExpr: "a + b",
                  contextItems: [
                    { name: "path", value: "lhs → arg 1", visible: true, highlight: true },
                  ],
                  goalOrResult: "Focused strictly on a + b",
                  note: "Rewrites touch only the focused subterm.",
                },
              ],
            },
          },
        ],
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();

        // ── Part A: All 4 real-world-ledger modes ──
        await applyValidFixtureAndStep0(
          session.page,
          ledgerFixture,
          "T2-F07-05:ledger",
        );

        // Mode 1: notebook-rc
        const rwl0 = stage
          .locator("[data-testid='lad-real-world-ledger']")
          .first();
        await rwl0.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(rwl0, stage, "T2-F07-05:notebook-rc");
        assert.equal(await rwl0.getAttribute("data-mode"), "notebook-rc");
        assert.ok(((await rwl0.locator("svg").textContent()) ?? "").includes("1 BOOKMARK"));
        assert.equal(
          await rwl0.locator(".lad-rwl-photocopy").evaluate((el) =>
            window.getComputedStyle(el).opacity,
          ),
          "0",
        );
        await rwl0.locator(".lad-world-toggle-btn").nth(1).click();
        assert.ok(((await rwl0.locator("svg").textContent()) ?? "").includes("2 BOOKMARKS"));
        await session.page.waitForFunction(
          () => {
            const el = document.querySelector(".lad-rwl-photocopy");
            return el !== null && Number(window.getComputedStyle(el).opacity) > 0.5;
          },
          undefined,
          { timeout: 5_000 },
        );

        // Mode 2: receipt-vs-board
        await stepStagePlayerToIndex(session.page, 1, stage);
        const rwl1 = stage
          .locator("[data-testid='lad-real-world-ledger']")
          .first();
        await assertInlineSvgZeroExternalImgs(
          rwl1,
          stage,
          "T2-F07-05:receipt-vs-board",
        );
        assert.equal(await rwl1.getAttribute("data-mode"), "receipt-vs-board");
        const readPanelOpacities = async (): Promise<[number, number]> =>
          await rwl1.locator(".lad-rwl-panel").evaluateAll((els) => [
            Number(window.getComputedStyle(els[0]!).opacity),
            Number(window.getComputedStyle(els[1]!).opacity),
          ]);
        const opA = await readPanelOpacities();
        await rwl1.locator(".lad-world-toggle-btn").nth(1).click();
        await session.page.waitForFunction(
          () => {
            const panels = document.querySelectorAll(".lad-rwl-panel");
            if (panels.length < 2) return false;
            return (
              Number(window.getComputedStyle(panels[1]!).opacity) >
              Number(window.getComputedStyle(panels[0]!).opacity)
            );
          },
          undefined,
          { timeout: 5_000 },
        );
        const opB = await readPanelOpacities();
        assert.ok(
          opA[0] > opA[1] && opB[1] > opB[0],
          `Expected receipt-vs-board panel opacities to swap: before=${JSON.stringify(opA)}, after=${JSON.stringify(opB)}`,
        );

        // Mode 3: effect-layers
        await stepStagePlayerToIndex(session.page, 2, stage);
        const rwl2 = stage
          .locator("[data-testid='lad-real-world-ledger']")
          .first();
        await assertInlineSvgZeroExternalImgs(
          rwl2,
          stage,
          "T2-F07-05:effect-layers",
        );
        assert.equal(await rwl2.getAttribute("data-mode"), "effect-layers");
        const layerBtns = rwl2.locator(".lad-world-btn-row button.lad-world-btn");
        await layerBtns.nth(0).click();
        const detail0 = stripInlineMarkdownAndNormalize(
          (await rwl2.locator(".lad-world-banner").textContent()) ?? "",
        );
        await layerBtns.nth(1).click();
        const detail1 = stripInlineMarkdownAndNormalize(
          (await rwl2.locator(".lad-world-banner").textContent()) ?? "",
        );
        assert.ok(detail0.includes("Reads immutable settings."));
        assert.ok(detail1.includes("Tracks mutable step count."));
        assert.notEqual(detail0, detail1);

        // Mode 4: slice-window with disabled boundary verification
        await stepStagePlayerToIndex(session.page, 3, stage);
        const rwl3 = stage
          .locator("[data-testid='lad-real-world-ledger']")
          .first();
        await assertInlineSvgZeroExternalImgs(
          rwl3,
          stage,
          "T2-F07-05:slice-window",
        );
        assert.equal(await rwl3.getAttribute("data-mode"), "slice-window");
        await rwl3
          .locator("[data-testid='lad-rwl-slice-controls']")
          .waitFor({ state: "visible", timeout: 5_000 });

        const startLeft = rwl3.locator("button[aria-label='Move slice start left']");
        const startRight = rwl3.locator("button[aria-label='Move slice start right']");
        const endLeft = rwl3.locator("button[aria-label='Move slice end left']");
        const endRight = rwl3.locator("button[aria-label='Move slice end right']");
        const readout = rwl3.locator(".lad-world-slice-readout");

        // Boundary check: start=0 disables startLeft; end=7 disables endRight
        assert.equal(await startLeft.isDisabled(), true, "startLeft must be disabled at start=0");
        assert.equal(await endRight.isDisabled(), true, "endRight must be disabled at end=fullText.length");
        assert.equal(await startRight.isEnabled(), true);
        assert.equal(await endLeft.isEnabled(), true);
        assert.ok(((await readout.textContent()) ?? "").includes("[0, 7)"));

        await startRight.click();
        assert.equal(await startLeft.isEnabled(), true, "startLeft should enable after moving start to 1");
        const readout1 = stripInlineMarkdownAndNormalize(
          (await readout.textContent()) ?? "",
        );
        assert.ok(
          readout1.includes("[1, 7)") && readout1.includes("ean 4!"),
          `Expected slice readout [1, 7) "ean 4!", got: "${readout1}"`,
        );

        await endLeft.click();
        assert.equal(await endRight.isEnabled(), true, "endRight should enable after moving end to 6");
        const readout2 = stripInlineMarkdownAndNormalize(
          (await readout.textContent()) ?? "",
        );
        assert.ok(
          readout2.includes("[1, 6)") && readout2.includes("ean 4"),
          `Expected slice readout [1, 6) "ean 4", got: "${readout2}"`,
        );

        // ── Part B: All 3 scope-curtain modes ──
        await applyValidFixtureAndStep0(
          session.page,
          curtainFixture,
          "T2-F07-05:curtain",
        );

        // Mode 1: curtain
        const sc0 = stage.locator("[data-testid='lad-scope-curtain']").first();
        await sc0.waitFor({ state: "visible", timeout: 5_000 });
        await assertInlineSvgZeroExternalImgs(sc0, stage, "T2-F07-05:curtain");
        assert.equal(await sc0.getAttribute("data-mode"), "curtain");
        assert.equal(await sc0.locator("[data-testid='lad-sc-hidden-group']").count(), 1);
        const drapeBefore =
          (await sc0.locator(".lad-sc-drape").first().getAttribute("style")) ?? "";
        await sc0
          .locator(".lad-world-btn-row button.lad-world-btn", { hasText: "After open" })
          .click();
        assert.equal(
          await sc0.locator("[data-testid='lad-sc-hidden-group']").count(),
          0,
          "Opening curtain should reveal all hidden items (0 hidden groups)",
        );
        const drapeAfter =
          (await sc0.locator(".lad-sc-drape").first().getAttribute("style")) ?? "";
        assert.notEqual(
          drapeAfter,
          drapeBefore,
          "Expected curtain drape transform style to move when opening scope",
        );

        // Mode 2: tactic-quest
        await stepStagePlayerToIndex(session.page, 1, stage);
        const sc1 = stage.locator("[data-testid='lad-scope-curtain']").first();
        await assertInlineSvgZeroExternalImgs(sc1, stage, "T2-F07-05:tactic-quest");
        assert.equal(await sc1.getAttribute("data-mode"), "tactic-quest");
        const questSvg0 = (await sc1.locator("svg").textContent()) ?? "";
        assert.ok(
          questSvg0.includes("CURRENT QUEST GOAL") &&
            questSvg0.includes("ACTIVE INVENTORY"),
          `tactic-quest SVG missing expected headers: "${questSvg0}"`,
        );
        await sc1
          .locator(".lad-world-btn-row button.lad-world-btn", {
            hasText: "Apply constructor",
          })
          .click();
        const questText1 = stripInlineMarkdownAndNormalize(
          (await sc1.textContent()) ?? "",
        );
        assert.ok(
          questText1.includes("Goals accomplished!") && questText1.includes("hq"),
          `tactic-quest did not update goal & inventory: "${questText1}"`,
        );

        // Mode 3: ast-zoom
        await stepStagePlayerToIndex(session.page, 2, stage);
        const sc2 = stage.locator("[data-testid='lad-scope-curtain']").first();
        await assertInlineSvgZeroExternalImgs(sc2, stage, "T2-F07-05:ast-zoom");
        assert.equal(await sc2.getAttribute("data-mode"), "ast-zoom");
        const focusedExpr = sc2.locator("[data-testid='lad-sc-focused-expr']");
        await focusedExpr.waitFor({ state: "visible", timeout: 5_000 });
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await focusedExpr.locator("code").textContent()) ?? "",
          ),
          "(a + b) + c = c + (a + b)",
        );
        await sc2
          .locator(".lad-world-btn-row button.lad-world-btn", {
            hasText: "Zoom LHS inner",
          })
          .click();
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await focusedExpr.locator("code").textContent()) ?? "",
          ),
          "a + b",
        );

        session.assertZeroErrors("T2-F07-05");
      });
    },
  },

  // ── F08: Upgraded 7 Playful & Deep Interactive Templates (5) ────────────
  {
    id: "T2-F08-01",
    tier: 2,
    features: ["F08"],
    title:
      "dependent-dial long signature text is NOT truncated to 120px (Studio long-signature fixture & live shipped concept)",
    async run(ctx) {
      const longSig =
        "def pickDependentBox : (flag : Bool) → (n : Nat) → PickReturnType flag n";
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f08-01",
        title: "Dependent Dial Long Signature Check",
        steps: [
          {
            id: "dial_long_sig",
            caption: "Full dependent function signature stays legible without 120px ellipsis clipping.",
            visual: {
              template: "dependent-dial",
              title: "Dependent Box Selector",
              signature: longSig,
              inputParam: "flag : Bool",
              cases: [
                {
                  id: "case_true",
                  inputValue: "true",
                  resultingType: "Nat",
                  sampleOutput: "42",
                  note: "true selects a Nat box.",
                  role: "value",
                },
                {
                  id: "case_false",
                  inputValue: "false",
                  resultingType: "String",
                  sampleOutput: '"hello"',
                  note: "false selects a String box.",
                  role: "type",
                },
              ],
            },
          },
          makeTypedBoxesStep("dial_pad", "Padding step for min(2) schema."),
        ],
      });

      const catalog = await ctx.getStudioCatalog("hub");
      const liveMatch = findShippedTemplateStep(catalog, "dependent-dial", {
        preferredIds: ["tpil4-dense-dependent-arrow"],
      });
      assert.ok(liveMatch, "No shipped dependent-dial concept found in catalog");

      await ctx.withPage({ site: "hub" }, async (session) => {
        // Part 1: Explicit 72-char long signature fixture via Studio JSON
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F08-01");

        const dial = session.page
          .locator("[data-testid='lad-dependent-dial']")
          .first();
        await dial.waitFor({ state: "visible", timeout: 5_000 });

        const metrics = await dial.locator(".lad-dial-sig").evaluate((el) => {
          const cs = window.getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return {
            maxWidth: cs.maxWidth,
            textOverflow: cs.textOverflow,
            width: rect.width,
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
            text: (el.textContent ?? "").replace(/\s+/g, " ").trim(),
          };
        });

        assert.notEqual(
          metrics.maxWidth,
          "120px",
          `dependent-dial .lad-dial-sig still capped at max-width: 120px (${JSON.stringify(metrics)})`,
        );
        assert.notEqual(
          metrics.textOverflow,
          "ellipsis",
          `dependent-dial .lad-dial-sig still applies text-overflow: ellipsis (${JSON.stringify(metrics)})`,
        );
        assert.ok(
          metrics.width > 200,
          `Expected 72-char signature rendered width > 200px, got ${metrics.width}px`,
        );
        assert.ok(
          metrics.scrollWidth <= metrics.clientWidth + 2,
          `dependent-dial .lad-dial-sig clipped horizontally: scrollWidth=${metrics.scrollWidth} > clientWidth=${metrics.clientWidth}`,
        );
        assert.equal(metrics.text, longSig);

        await dial.locator(".lad-dial-pill").nth(1).click();
        assert.ok(
          ((await dial.locator(".lad-dial-type-val").textContent()) ?? "").includes(
            "String",
          ),
        );

        // Part 2: Live shipped dependent-dial concept
        await openStudio(session.page, session.baseUrl, {
          id: liveMatch.entry.id,
          persona: liveMatch.persona,
        });
        await stepStagePlayerToIndex(session.page, liveMatch.stepIndex);
        const liveDial = session.page
          .locator("[data-testid='lad-dependent-dial']")
          .first();
        await liveDial.waitFor({ state: "visible", timeout: 5_000 });
        const liveMetrics = await liveDial.locator(".lad-dial-sig").evaluate((el) => {
          const cs = window.getComputedStyle(el);
          return {
            maxWidth: cs.maxWidth,
            textOverflow: cs.textOverflow,
            scrollWidth: el.scrollWidth,
            clientWidth: el.clientWidth,
          };
        });
        assert.notEqual(liveMetrics.maxWidth, "120px");
        assert.notEqual(liveMetrics.textOverflow, "ellipsis");
        assert.ok(liveMetrics.scrollWidth <= liveMetrics.clientWidth + 2);

        session.assertZeroErrors("T2-F08-01");
      });
    },
  },
  {
    id: "T2-F08-02",
    tier: 2,
    features: ["F08"],
    title:
      "lock-and-key or-door rapid toggling has zero sticky-lit bug AND forge mode responds interactively (ready ↔ forged)",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const orMatch = findShippedTemplateStep(catalog, "lock-and-key", {
        preferredIds: ["tpil4-dense-disjunction"],
        predicate: (step) =>
          step.visual.mode === "or-door" &&
          Array.isArray(step.visual.keys) &&
          step.visual.keys.length >= 2,
      });
      assert.ok(orMatch, "No shipped lock-and-key or-door concept found in catalog");

      const forgeFixture = buildStudioExplanationFixture({
        id: "e2e-t2-f08-02-forge",
        title: "Lock-and-Key Forge Mode Interactive",
        steps: [
          {
            id: "lk_forge",
            caption: "Strike the anvil to forge the conclusion key from the hypothesis.",
            visual: {
              template: "lock-and-key",
              mode: "forge",
              lockTitle: "Modus Ponens Forge",
              lockExpr: "p → q",
              keys: [
                {
                  id: "k_hp",
                  label: "hp : p",
                  fitsLabel: "Feed into f : p → q",
                  inserted: false,
                  role: "proof",
                },
              ],
              unlocked: false,
              forgeOutput: "hq : q",
              stampText: "FORGED q ✓",
            },
          },
          makeTypedBoxesStep("lk_pad", "Padding step for min(2) schema."),
        ],
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        // Part 1: Live shipped or-door rapid toggle 0 -> 1 -> 0 -> 1
        await openStudio(session.page, session.baseUrl, {
          id: orMatch.entry.id,
          persona: orMatch.persona,
        });
        await stepStagePlayerToIndex(session.page, orMatch.stepIndex);
        const orRoot = session.page
          .locator("[data-testid='lad-lock-and-key']")
          .first();
        await orRoot.waitFor({ state: "visible", timeout: 5_000 });

        const keys = orRoot.locator(".lad-key-chip");
        assert.ok((await keys.count()) >= 2, "or-door requires >= 2 key chips");

        for (const targetIdx of [0, 1, 0, 1]) {
          await keys.nth(targetIdx).click();
          const insertedCount = await orRoot
            .locator(".lad-key-chip.is-inserted")
            .count();
          assert.equal(
            insertedCount,
            1,
            `or-door sticky-lit bug on toggle idx=${targetIdx}: expected strictly 1 .is-inserted key, got ${insertedCount}`,
          );
          assert.equal(
            await keys.nth(targetIdx).getAttribute("aria-pressed"),
            "true",
            `Expected key #${targetIdx} aria-pressed="true"`,
          );
          assert.equal(
            await keys.nth(1 - targetIdx).getAttribute("aria-pressed"),
            "false",
            `Expected unselected key #${1 - targetIdx} aria-pressed="false"`,
          );
          assert.equal(
            await orRoot.locator(`svg [data-state='door-${targetIdx}']`).count(),
            1,
            `Expected SVG data-state="door-${targetIdx}" after toggling or-door`,
          );
        }

        // Part 2: Studio fixture forge mode
        await applyValidFixtureAndStep0(
          session.page,
          forgeFixture,
          "T2-F08-02:forge",
        );
        const forgeRoot = session.page
          .locator("[data-testid='lad-lock-and-key']")
          .first();
        await forgeRoot.waitFor({ state: "visible", timeout: 5_000 });

        const forgeCtrl = forgeRoot.locator(".lad-lock-controls button.lad-mini-chip").first();
        assert.equal(await forgeRoot.locator("svg [data-state='ready']").count(), 1);
        assert.equal(await forgeRoot.locator(".lad-padlock-card.is-unlocked").count(), 0);
        assert.ok(((await forgeCtrl.textContent()) ?? "").includes("Strike Anvil"));

        // Click key chip -> forged
        await forgeRoot.locator(".lad-key-chip").first().click();
        assert.equal(await forgeRoot.locator("svg [data-state='forged']").count(), 1);
        assert.equal(await forgeRoot.locator(".lad-padlock-card.is-unlocked").count(), 1);
        assert.ok(
          ((await forgeRoot.locator(".lad-padlock-stamp.is-unlocked").textContent()) ?? "").includes(
            "FORGED q ✓",
          ),
        );
        assert.ok(((await forgeCtrl.textContent()) ?? "").includes("Reset Forge"));

        // Click Reset Forge -> ready
        await forgeCtrl.click();
        assert.equal(await forgeRoot.locator("svg [data-state='ready']").count(), 1);
        assert.equal(await forgeRoot.locator(".lad-padlock-card.is-unlocked").count(), 0);
        assert.ok(((await forgeCtrl.textContent()) ?? "").includes("Strike Anvil"));

        // Click Strike Anvil -> forged again
        await forgeCtrl.click();
        assert.equal(await forgeRoot.locator("svg [data-state='forged']").count(), 1);
        assert.equal(await forgeRoot.locator(".lad-padlock-card.is-unlocked").count(), 1);

        session.assertZeroErrors("T2-F08-02");
      });
    },
  },
  {
    id: "T2-F08-03",
    tier: 2,
    features: ["F08"],
    title:
      "shape-sorter rapid alternating mismatch → fit → mismatch clicks maintain strict .is-bonk / .is-fit mutual exclusion",
    async run(ctx) {
      interface ShapeSorterPegSpec {
        label?: unknown;
        fits?: unknown;
      }

      const extractPegBuckets = (
        pegs: unknown,
      ): {
        fit: Array<{ idx: number; label: string }>;
        bonk: Array<{ idx: number; label: string }>;
      } => {
        if (!Array.isArray(pegs)) return { fit: [], bonk: [] };
        const fit: Array<{ idx: number; label: string }> = [];
        const bonk: Array<{ idx: number; label: string }> = [];
        for (let i = 0; i < pegs.length; i++) {
          const peg = pegs[i] as ShapeSorterPegSpec | null | undefined;
          if (
            !peg ||
            typeof peg.label !== "string" ||
            peg.label.trim().length === 0
          ) {
            continue;
          }
          const normalizedLabel = stripInlineMarkdownAndNormalize(peg.label);
          if (peg.fits === true) {
            fit.push({ idx: i, label: normalizedLabel });
          } else if (peg.fits === false) {
            bonk.push({ idx: i, label: normalizedLabel });
          }
        }
        return { fit, bonk };
      };

      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "shape-sorter", {
        preferredIds: ["tpil4-dtt-every-expr-has-type"],
        predicate: (step) => {
          const buckets = extractPegBuckets(step.visual.pegs);
          return buckets.fit.length >= 1 && buckets.bonk.length >= 1;
        },
      });
      assert.ok(
        match,
        "No shipped shape-sorter step with >= 1 fit peg and >= 1 bonk peg found in catalog",
      );

      const { fit: fitPegs, bonk: bonkPegs } = extractPegBuckets(
        match.step.visual.pegs,
      );
      assert.ok(
        fitPegs.length >= 1 && bonkPegs.length >= 1,
        "Matched shape-sorter step missing fit or bonk pegs",
      );

      const clicks: ReadonlyArray<{
        pegIdx: number;
        label: string;
        expected: "bonk" | "fit";
      }> = [
        { pegIdx: bonkPegs[0]!.idx, label: bonkPegs[0]!.label, expected: "bonk" },
        { pegIdx: fitPegs[0]!.idx, label: fitPegs[0]!.label, expected: "fit" },
        {
          pegIdx: bonkPegs[1 % bonkPegs.length]!.idx,
          label: bonkPegs[1 % bonkPegs.length]!.label,
          expected: "bonk",
        },
        {
          pegIdx: fitPegs[1 % fitPegs.length]!.idx,
          label: fitPegs[1 % fitPegs.length]!.label,
          expected: "fit",
        },
        { pegIdx: bonkPegs[0]!.idx, label: bonkPegs[0]!.label, expected: "bonk" },
        { pegIdx: fitPegs[0]!.idx, label: fitPegs[0]!.label, expected: "fit" },
      ];

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: match.entry.id,
          persona: match.persona,
        });
        await stepStagePlayerToIndex(session.page, match.stepIndex);

        const sorter = session.page
          .locator("[data-testid='lad-shape-sorter']")
          .first();
        await sorter.waitFor({ state: "visible", timeout: 5_000 });

        const pegBtns = sorter.locator(".lad-peg-btn");
        const expectedPegCount = Array.isArray(match.step.visual.pegs)
          ? match.step.visual.pegs.length
          : 0;
        assert.equal(
          await pegBtns.count(),
          expectedPegCount,
          `Expected ${expectedPegCount} .lad-peg-btn buttons for ${match.entry.id}`,
        );

        for (let i = 0; i < clicks.length; i++) {
          const step = clicks[i]!;
          const btn = pegBtns.nth(step.pegIdx);
          assert.ok(
            (await btn.isVisible()) && (await btn.isEnabled()),
            `Click #${i} peg #${step.pegIdx} ("${step.label}") not visible/enabled`,
          );
          const btnText = stripInlineMarkdownAndNormalize(
            (await btn.textContent()) ?? "",
          );
          assert.ok(
            btnText.includes(step.label),
            `Click #${i} peg #${step.pegIdx} text mismatch: expected "${step.label}", got "${btnText}"`,
          );
          await btn.click();

          assert.equal(
            await sorter.locator(".lad-peg-btn.is-selected").count(),
            1,
            `Click #${i}: expected strictly 1 selected peg button`,
          );
          assert.equal(await btn.getAttribute("aria-pressed"), "true");

          const wantFit = step.expected === "fit" ? 1 : 0;
          const wantBonk = step.expected === "bonk" ? 1 : 0;

          assert.equal(
            await sorter.locator(".lad-sorter-reaction.is-fit").count(),
            wantFit,
            `Click #${i} (${step.expected}): .lad-sorter-reaction.is-fit count mismatch`,
          );
          assert.equal(
            await sorter.locator(".lad-sorter-reaction.is-bonk").count(),
            wantBonk,
            `Click #${i} (${step.expected}): .lad-sorter-reaction.is-bonk count mismatch`,
          );
          assert.equal(
            await sorter.locator(".lad-sorter-slot.is-fit").count(),
            wantFit,
            `Click #${i} (${step.expected}): .lad-sorter-slot.is-fit count mismatch`,
          );
          assert.equal(
            await sorter.locator(".lad-sorter-slot.is-bonk").count(),
            wantBonk,
            `Click #${i} (${step.expected}): .lad-sorter-slot.is-bonk count mismatch`,
          );
          assert.equal(
            await sorter
              .locator(`svg .lad-ss-peg-motion[data-state='${step.expected}']`)
              .count(),
            1,
            `Click #${i}: expected svg .lad-ss-peg-motion[data-state='${step.expected}']`,
          );
        }
        session.assertZeroErrors("T2-F08-03");
      });
    },
  },
  {
    id: "T2-F08-04",
    tier: 2,
    features: ["F08"],
    title:
      "domino-chain WITH customStatus renders exact custom footers (zero 'k → k+1') AND WITHOUT customStatus renders exact defaults + fallen/gap counts",
    async run(ctx) {
      const customStatus = {
        pushed: "Countdown reaches 0 — guaranteed termination!",
        brokenBase: "Start fuel missing — countdown never begins!",
        brokenStep: "Shrink step broken — infinite loop possible!",
      };
      const baseDominoes = [
        { label: "n = 3", note: "fuel 3" },
        { label: "n = 2", note: "fuel 2" },
        { label: "n = 1", note: "fuel 1" },
        { label: "n = 0", note: "done" },
      ];

      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f08-04",
        title: "Domino Chain customStatus vs Default Boundary",
        steps: [
          {
            id: "dc_custom",
            caption: "Well-founded countdown dominoes with customStatus.",
            visual: {
              template: "domino-chain",
              title: "Well-Founded Fuel Countdown",
              baseLabel: "Start Fuel",
              stepRule: "n - 1 < n",
              dominoes: baseDominoes,
              interactive: true,
              customStatus,
            },
          },
          {
            id: "dc_default",
            caption: "Standard natural-number induction dominoes without customStatus.",
            visual: {
              template: "domino-chain",
              title: "Standard Induction Chain",
              baseLabel: "P(0)",
              stepRule: "P(k) → P(k+1)",
              dominoes: [
                { label: "0", note: "base" },
                { label: "1", note: "step" },
                { label: "2", note: "step" },
                { label: "3", note: "step" },
              ],
              interactive: true,
            },
          },
        ],
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F08-04");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();

        // Step 0: WITH customStatus
        const dc0 = stage.locator("[data-testid='lad-domino-chain']").first();
        await dc0.waitFor({ state: "visible", timeout: 5_000 });
        const status0 = dc0.locator(".lad-domino-footer .lad-domino-status");

        await dc0.locator(".lad-domino-btns button", { hasText: /Push Base/i }).click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await status0.textContent()) ?? ""),
          customStatus.pushed,
        );
        assert.ok(!((await status0.textContent()) ?? "").includes("k → k+1"));
        assert.equal(await dc0.locator(".lad-domino-tile.is-fallen").count(), 4);
        assert.equal(await dc0.locator(".lad-domino-gap").count(), 0);

        await dc0.locator(".lad-domino-btns button", { hasText: /Break Base/i }).click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await status0.textContent()) ?? ""),
          customStatus.brokenBase,
        );
        assert.ok(!((await status0.textContent()) ?? "").includes("k → k+1"));
        assert.equal(await dc0.locator(".lad-domino-tile.is-fallen").count(), 0);
        assert.equal(await dc0.locator(".lad-domino-gap").count(), 0);

        await dc0.locator(".lad-domino-btns button", { hasText: /Break Step/i }).click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await status0.textContent()) ?? ""),
          customStatus.brokenStep,
        );
        assert.ok(!((await status0.textContent()) ?? "").includes("k → k+1"));
        assert.equal(await dc0.locator(".lad-domino-tile.is-fallen").count(), 1);
        assert.equal(await dc0.locator(".lad-domino-gap").count(), 1);

        // Step 1: WITHOUT customStatus (exact defaults + fallen/gap counts)
        await stepStagePlayerToIndex(session.page, 1, stage);
        const dc1 = stage.locator("[data-testid='lad-domino-chain']").first();
        await dc1.waitFor({ state: "visible", timeout: 5_000 });
        const status1 = dc1.locator(".lad-domino-footer .lad-domino-status");

        await dc1.locator(".lad-domino-btns button", { hasText: /Push Base/i }).click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await status1.textContent()) ?? ""),
          "Base (0) tips + Step (k → k+1) holds → ALL dominoes fall forever!",
        );
        assert.equal(await dc1.locator(".lad-domino-tile.is-fallen").count(), 4);
        assert.equal(await dc1.locator(".lad-domino-gap").count(), 0);

        await dc1.locator(".lad-domino-btns button", { hasText: /Break Base/i }).click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await status1.textContent()) ?? ""),
          "Base case (0) not pushed → every domino stays standing!",
        );
        assert.equal(await dc1.locator(".lad-domino-tile.is-fallen").count(), 0);
        assert.equal(await dc1.locator(".lad-domino-gap").count(), 0);

        await dc1.locator(".lad-domino-btns button", { hasText: /Break Step/i }).click();
        assert.equal(
          stripInlineMarkdownAndNormalize((await status1.textContent()) ?? ""),
          "Step rule (k → k+1) missing → chain stops right after 0!",
        );
        assert.equal(await dc1.locator(".lad-domino-tile.is-fallen").count(), 1);
        assert.equal(await dc1.locator(".lad-domino-gap").count(), 1);

        session.assertZeroErrors("T2-F08-04");
      });
    },
  },
  {
    id: "T2-F08-05",
    tier: 2,
    features: ["F08"],
    title:
      "rewrite-lens stepping to final proved step activates .is-proved and stepping back removes .is-proved",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const rwMatch = findShippedTemplateStep(catalog, "rewrite-lens", {
        preferredIds: ["tpil4-dense-local-let"],
        predicate: (step) => {
          const steps = step.visual.steps;
          if (!Array.isArray(steps) || steps.length < 2) return false;
          const first = steps[0] as { status?: string } | undefined;
          const last = steps[steps.length - 1] as { status?: string } | undefined;
          return first?.status !== "proved" && last?.status === "proved";
        },
      });
      assert.ok(
        rwMatch,
        "No shipped rewrite-lens concept starting unproved and ending proved found in catalog",
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: rwMatch.entry.id,
          persona: rwMatch.persona,
        });
        await stepStagePlayerToIndex(session.page, rwMatch.stepIndex);

        const rw = session.page
          .locator("[data-testid='lad-rewrite-lens']")
          .first();
        await rw.waitFor({ state: "visible", timeout: 5_000 });

        const pills = rw.locator(".lad-rw-rail button.lad-rw-pill");
        const pillCount = await pills.count();
        assert.ok(pillCount >= 2, `Expected >= 2 rewrite-lens pills, got ${pillCount}`);

        // Step 0 -> unproved
        await pills.nth(0).click();
        assert.equal(await rw.locator(".lad-rw-lens.is-proved").count(), 0);
        assert.equal(await rw.locator("mark.lad-rw-focus.is-proved").count(), 0);
        assert.ok(
          !((await rw.locator(".lad-rw-status-pill").textContent()) ?? "").includes(
            "QED",
          ),
        );

        // Final step -> proved
        await pills.nth(pillCount - 1).click();
        assert.equal(await rw.locator(".lad-rw-lens.is-proved").count(), 1);
        assert.equal(await rw.locator("mark.lad-rw-focus.is-proved").count(), 1);
        assert.ok(
          ((await rw.locator(".lad-rw-status-pill").textContent()) ?? "").includes(
            "QED",
          ),
        );

        // Step back to 0 -> .is-proved cleanly removed
        await pills.nth(0).click();
        assert.equal(
          await rw.locator(".lad-rw-lens.is-proved").count(),
          0,
          "Stepping back from final rewrite-lens step left stale .lad-rw-lens.is-proved",
        );
        assert.equal(
          await rw.locator("mark.lad-rw-focus.is-proved").count(),
          0,
          "Stepping back from final rewrite-lens step left stale mark.lad-rw-focus.is-proved",
        );
        assert.ok(
          !((await rw.locator(".lad-rw-status-pill").textContent()) ?? "").includes(
            "QED",
          ),
        );

        session.assertZeroErrors("T2-F08-05");
      });
    },
  },

  // ── F09: 8 Core & Advanced Templates Boundary/Corner Cases (5) ──────────
  {
    id: "T2-F09-01",
    tier: 2,
    features: ["F09"],
    title:
      "function-pipe without interactiveInputs (shipped & Studio omitted/empty) renders cleanly with zero empty visitor tray",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const shippedMatch = findShippedTemplateStep(catalog, "function-pipe", {
        predicate: (step) =>
          !Array.isArray(step.visual.interactiveInputs) ||
          step.visual.interactiveInputs.length === 0,
      });

      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f09-01",
        title: "Function Pipe Without Interactive Inputs",
        steps: [
          {
            id: "fp_omitted",
            caption: "interactiveInputs omitted.",
            visual: {
              template: "function-pipe",
              machineName: "double",
              machineSignature: "Nat → Nat",
              input: { label: "3", type: "Nat", stage: "consumed" },
              stages: [{ label: "x * 2", role: "type" }],
              output: { label: "6", type: "Nat", visible: true, role: "value" },
            },
          },
          {
            id: "fp_empty",
            caption: "interactiveInputs explicitly empty array.",
            visual: {
              template: "function-pipe",
              machineName: "inc",
              machineSignature: "Nat → Nat",
              input: { label: "4", type: "Nat", stage: "consumed" },
              stages: [{ label: "x + 1", role: "type" }],
              output: { label: "5", type: "Nat", visible: true, role: "value" },
              interactiveInputs: [],
            },
          },
        ],
      });

      const assertNoVisitorTray = async (
        pipe: Locator,
        label: string,
      ): Promise<void> => {
        await pipe.waitFor({ state: "visible", timeout: 5_000 });
        await pipe.locator(".lad-pipe-diagram").waitFor({ state: "visible", timeout: 5_000 });
        await pipe.locator(".lad-pipe-machine").waitFor({ state: "visible", timeout: 5_000 });
        assert.equal(
          await pipe.locator(".lad-visitor-bar").count(),
          0,
          `[${label}] Unexpected empty .lad-visitor-bar rendered`,
        );
        assert.equal(
          await pipe.locator(".lad-visitor-pills").count(),
          0,
          `[${label}] Unexpected .lad-visitor-pills rendered`,
        );
        assert.equal(
          await pipe.locator("button.lad-mini-chip").count(),
          0,
          `[${label}] Unexpected button.lad-mini-chip rendered`,
        );
        assert.ok(
          !((await pipe.textContent()) ?? "").includes("Feed the machine"),
          `[${label}] Unexpected "Feed the machine" prompt rendered without interactiveInputs`,
        );
      };

      await ctx.withPage({ site: "hub" }, async (session) => {
        // Part 1 (conditional): Shipped non-interactive function-pipe if present in catalog
        if (shippedMatch) {
          await openStudio(session.page, session.baseUrl, {
            id: shippedMatch.entry.id,
            persona: shippedMatch.persona,
          });
          await stepStagePlayerToIndex(session.page, shippedMatch.stepIndex);
          await assertNoVisitorTray(
            session.page.locator("[data-testid='lad-tpl-function-pipe']").first(),
            `shipped:${shippedMatch.entry.id}`,
          );
        } else {
          await openStudio(session.page, session.baseUrl, {
            persona: "beginner",
          });
        }

        // Part 2 (unconditional): Studio JSON fixture verifying omitted + explicit []
        await applyValidFixtureAndStep0(
          session.page,
          fixture,
          "T2-F09-01:fixture",
        );
        await assertNoVisitorTray(
          session.page.locator("[data-testid='lad-tpl-function-pipe']").first(),
          "fixture:omitted",
        );

        await stepStagePlayerToIndex(session.page, 1);
        await assertNoVisitorTray(
          session.page.locator("[data-testid='lad-tpl-function-pipe']").first(),
          "fixture:empty-array",
        );

        session.assertZeroErrors("T2-F09-01");
      });
    },
  },
  {
    id: "T2-F09-02",
    tier: 2,
    features: ["F09"],
    title:
      "monad-railway clicking failure at first station vs last station updates bypass summary & skipped stops accurately",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "monad-railway", {
        preferredIds: ["fpil-monad-typeclass", "fpil-io-step-by-step"],
        predicate: (step) => {
          const token = step.visual.token as { track?: string } | undefined;
          return (
            Array.isArray(step.visual.stations) &&
            step.visual.stations.length >= 3 &&
            token?.track === "happy"
          );
        },
      });
      assert.ok(
        match,
        'No shipped monad-railway step with >= 3 stations and token.track === "happy" found in catalog',
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: match.entry.id,
          persona: match.persona,
        });
        await stepStagePlayerToIndex(session.page, match.stepIndex);

        const rail = session.page
          .locator("[data-testid='lad-tpl-monad-railway']")
          .first();
        await rail.waitFor({ state: "visible", timeout: 5_000 });

        const chips = rail.locator(".lad-rail-station-bar button.lad-mini-chip");
        const n = await chips.count();
        assert.ok(n >= 3, `Expected >= 3 station chips, got ${n}`);

        const countSkippedLabels = async (): Promise<number> =>
          await rail.locator("svg").evaluate((svg) => {
            const matches = (svg.textContent ?? "").match(/zzz skipped/g);
            return matches ? matches.length : 0;
          });

        // Guard: ensure clean initial happy track before first-station failure click
        if ((await chips.nth(0).getAttribute("aria-pressed")) === "true") {
          await chips.nth(0).click();
        }
        assert.equal(
          await rail.locator(".lad-rail-pill.is-happy").count(),
          1,
          "Expected monad-railway to start on happy track before first-station click",
        );

        // 1. Click FIRST station (index 0) -> skips n - 1 downstream stops
        await chips.nth(0).click();
        assert.equal(await rail.locator(".lad-rail-pill.is-bypass").count(), 1);
        assert.equal(await chips.nth(0).getAttribute("aria-pressed"), "true");
        assert.equal(await chips.nth(n - 1).getAttribute("aria-pressed"), "false");
        const summaryFirst = stripInlineMarkdownAndNormalize(
          (await rail.locator(".lad-rail-summary").textContent()) ?? "",
        );
        assert.ok(
          summaryFirst.includes(`skipping ${n - 1} downstream`),
          `Expected first-station summary to mention skipping ${n - 1} downstream stops, got: "${summaryFirst}"`,
        );
        assert.equal(
          await countSkippedLabels(),
          n - 1,
          `Expected ${n - 1} "zzz skipped" labels when failing at first station`,
        );

        // 2. Click LAST station (index n - 1) -> skips 0 downstream stops
        await chips.nth(n - 1).click();
        assert.equal(await rail.locator(".lad-rail-pill.is-bypass").count(), 1);
        assert.equal(await chips.nth(0).getAttribute("aria-pressed"), "false");
        assert.equal(await chips.nth(n - 1).getAttribute("aria-pressed"), "true");
        const summaryLast = stripInlineMarkdownAndNormalize(
          (await rail.locator(".lad-rail-summary").textContent()) ?? "",
        );
        assert.ok(
          summaryLast.includes("skipping 0 downstream stops"),
          `Expected last-station summary to mention "skipping 0 downstream stops", got: "${summaryLast}"`,
        );
        assert.equal(
          await countSkippedLabels(),
          0,
          'Expected 0 "zzz skipped" labels when failing at last station',
        );

        // 3. Click LAST station again -> restores happy track cleanly
        await chips.nth(n - 1).click();
        assert.equal(await rail.locator(".lad-rail-pill.is-happy").count(), 1);
        assert.equal(await rail.locator(".lad-rail-pill.is-bypass").count(), 0);
        const summaryRecovered = stripInlineMarkdownAndNormalize(
          (await rail.locator(".lad-rail-summary").textContent()) ?? "",
        );
        assert.ok(
          summaryRecovered.includes("Rolling smoothly"),
          `Expected recovered happy-path summary "Rolling smoothly", got: "${summaryRecovered}"`,
        );

        session.assertZeroErrors("T2-F09-02");
      });
    },
  },
  {
    id: "T2-F09-03",
    tier: 2,
    features: ["F09"],
    title:
      "universe-tower clicking Russell's Paradox button triggers alarm state and clicking a normal floor recovers cleanly",
    async run(ctx) {
      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "universe-tower", {
        preferredIds: ["tpil4-dtt-universe-hierarchy"],
      });
      assert.ok(match, "No shipped universe-tower step found in catalog");

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: match.entry.id,
          persona: match.persona,
        });
        await stepStagePlayerToIndex(session.page, match.stepIndex);

        const tower = session.page
          .locator("[data-testid='lad-tpl-universe-tower']")
          .first();
        await tower.waitFor({ state: "visible", timeout: 5_000 });

        assert.equal(await tower.locator(".lad-tower-paradox-panel").count(), 0);
        assert.equal(await tower.locator(".lad-tower-shaft.is-paradox").count(), 0);

        // Trigger Russell's Paradox
        const paradoxBtn = tower.locator("button.lad-tower-paradox-btn").first();
        await paradoxBtn.waitFor({ state: "visible", timeout: 5_000 });
        await paradoxBtn.click();

        const alarmPanel = tower
          .locator(".lad-tower-paradox-panel[data-state='paradox-alarm']")
          .first();
        await alarmPanel.waitFor({ state: "visible", timeout: 5_000 });
        assert.ok(
          /Russell.*Paradox/i.test((await alarmPanel.textContent()) ?? ""),
          "Paradox alarm panel did not display Russell's Paradox warning text",
        );
        assert.equal(await tower.locator(".lad-tower-shaft.is-paradox").count(), 1);
        assert.equal(await paradoxBtn.getAttribute("aria-pressed"), "true");
        assert.ok(((await paradoxBtn.getAttribute("class")) ?? "").includes("is-alarm"));
        assert.equal(await tower.locator(".lad-tower-inspector").count(), 0);

        // Recover by clicking a normal floor button
        const firstFloor = tower.locator("button.lad-tower-floor").first();
        await firstFloor.waitFor({ state: "visible", timeout: 5_000 });
        await firstFloor.click();

        assert.equal(
          await tower.locator(".lad-tower-paradox-panel").count(),
          0,
          "Paradox alarm panel did not close when selecting a normal floor",
        );
        assert.equal(
          await tower.locator(".lad-tower-shaft.is-paradox").count(),
          0,
          "Paradox shaft state did not clear when selecting a normal floor",
        );
        assert.equal(await paradoxBtn.getAttribute("aria-pressed"), "false");
        assert.ok(!((await paradoxBtn.getAttribute("class")) ?? "").includes("is-alarm"));
        assert.equal(await firstFloor.getAttribute("aria-pressed"), "true");
        assert.ok(((await firstFloor.getAttribute("class")) ?? "").includes("is-selected"));
        await tower
          .locator(".lad-tower-inspector")
          .first()
          .waitFor({ state: "visible", timeout: 5_000 });

        session.assertZeroErrors("T2-F09-03");
      });
    },
  },
  {
    id: "T2-F09-04",
    tier: 2,
    features: ["F09"],
    title:
      "inductive-tree clicking leaf branch vs root probe updates selection/highlight with <= 4px layout shift",
    async run(ctx) {
      interface InductiveTreeBranchSpec {
        ctor?: unknown;
      }

      const catalog = await ctx.getStudioCatalog("hub");
      const match = findShippedTemplateStep(catalog, "inductive-tree", {
        preferredIds: ["tpil4-inductive-constructors"],
        predicate: (step) => {
          const probe = step.visual.probe as
            | { targetBranchIndex?: number }
            | undefined;
          const rawBranches = step.visual.branches;
          if (
            !Array.isArray(rawBranches) ||
            rawBranches.length < 2 ||
            typeof probe?.targetBranchIndex !== "number"
          ) {
            return false;
          }
          const targetIdx = probe.targetBranchIndex;
          if (
            !Number.isInteger(targetIdx) ||
            targetIdx < 0 ||
            targetIdx >= rawBranches.length
          ) {
            return false;
          }
          const altIdx = targetIdx === 0 ? 1 : 0;
          const targetCtor = (
            rawBranches[targetIdx] as InductiveTreeBranchSpec | undefined
          )?.ctor;
          const altCtor = (
            rawBranches[altIdx] as InductiveTreeBranchSpec | undefined
          )?.ctor;
          return (
            typeof targetCtor === "string" &&
            targetCtor.trim().length > 0 &&
            typeof altCtor === "string" &&
            altCtor.trim().length > 0 &&
            stripInlineMarkdownAndNormalize(targetCtor) !==
              stripInlineMarkdownAndNormalize(altCtor)
          );
        },
      });
      assert.ok(
        match,
        "No shipped inductive-tree step with clickable root probe & >= 2 distinct-ctor branches found",
      );

      const rawBranches = match.step.visual.branches as InductiveTreeBranchSpec[];
      const probeTargetIdx = (
        match.step.visual.probe as { targetBranchIndex: number }
      ).targetBranchIndex;
      const leafBranchIdx = probeTargetIdx === 0 ? 1 : 0;
      const expectedLeafCtor = stripInlineMarkdownAndNormalize(
        String(rawBranches[leafBranchIdx]!.ctor),
      );
      const expectedProbeCtor = stripInlineMarkdownAndNormalize(
        String(rawBranches[probeTargetIdx]!.ctor),
      );
      assert.notEqual(
        expectedLeafCtor,
        expectedProbeCtor,
        "Expected distinct branch constructor strings between leaf branch and probe target",
      );

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: match.entry.id,
          persona: match.persona,
        });
        await stepStagePlayerToIndex(session.page, match.stepIndex);

        const tree = session.page
          .locator("[data-testid='lad-tpl-inductive-tree']")
          .first();
        await tree.waitFor({ state: "visible", timeout: 5_000 });

        const captureBoxes = async (): Promise<{
          root: { x: number; y: number; width: number; height: number };
          branches: Array<{ x: number; y: number; width: number; height: number }>;
        }> => {
          const rootBox = await tree.locator(".lad-tree-root").first().boundingBox();
          assert.ok(rootBox, ".lad-tree-root boundingBox unavailable");
          const branchLocs = tree.locator("button.lad-tree-branch");
          const count = await branchLocs.count();
          assert.ok(count >= 2, `Expected >= 2 .lad-tree-branch buttons, got ${count}`);
          const boxes: Array<{ x: number; y: number; width: number; height: number }> =
            [];
          for (let i = 0; i < count; i++) {
            const b = await branchLocs.nth(i).boundingBox();
            assert.ok(b, `.lad-tree-branch #${i} boundingBox unavailable`);
            boxes.push({ x: b.x, y: b.y, width: b.width, height: b.height });
          }
          return {
            root: {
              x: rootBox.x,
              y: rootBox.y,
              width: rootBox.width,
              height: rootBox.height,
            },
            branches: boxes,
          };
        };

        const assertNoLayoutShift = (
          before: Awaited<ReturnType<typeof captureBoxes>>,
          after: Awaited<ReturnType<typeof captureBoxes>>,
          label: string,
        ): void => {
          assert.ok(
            Math.abs(after.root.x - before.root.x) <= 4 &&
              Math.abs(after.root.y - before.root.y) <= 4 &&
              Math.abs(after.root.width - before.root.width) <= 4 &&
              Math.abs(after.root.height - before.root.height) <= 4,
            `[${label}] .lad-tree-root shifted beyond 4px: before=${JSON.stringify(before.root)}, after=${JSON.stringify(after.root)}`,
          );
          for (let i = 0; i < before.branches.length; i++) {
            const b0 = before.branches[i]!;
            const b1 = after.branches[i]!;
            assert.ok(
              Math.abs(b1.x - b0.x) <= 4 &&
                Math.abs(b1.y - b0.y) <= 4 &&
                Math.abs(b1.width - b0.width) <= 4 &&
                Math.abs(b1.height - b0.height) <= 4,
              `[${label}] .lad-tree-branch #${i} shifted beyond 4px: before=${JSON.stringify(b0)}, after=${JSON.stringify(b1)}`,
            );
          }
        };

        const settleFiniteAnimations = async (): Promise<void> => {
          await session.page.evaluate(async () => {
            const pending: Promise<unknown>[] = [];
            for (const anim of document.getAnimations()) {
              const timing = anim.effect?.getComputedTiming();
              if (timing && timing.iterations !== Infinity) {
                pending.push(anim.finished.catch(() => undefined));
              }
            }
            await Promise.all(pending);
          });
        };

        await settleFiniteAnimations();
        const initialBoxes = await captureBoxes();
        const branches = tree.locator("button.lad-tree-branch");
        const inspector = tree.locator(".lad-tree-inspector").first();

        // 1. Click leaf branch
        await branches.nth(leafBranchIdx).click();
        await settleFiniteAnimations();
        const leafCls = (await branches.nth(leafBranchIdx).getAttribute("class")) ?? "";
        const targetClsAfterLeaf =
          (await branches.nth(probeTargetIdx).getAttribute("class")) ?? "";
        assert.ok(
          leafCls.includes("is-selected") && leafCls.includes("is-inspected"),
          `Expected leaf branch #${leafBranchIdx} to gain .is-selected/.is-inspected, got: "${leafCls}"`,
        );
        assert.equal(await branches.nth(leafBranchIdx).getAttribute("aria-pressed"), "true");
        assert.ok(
          targetClsAfterLeaf.includes("is-dim"),
          `Expected sibling branch #${probeTargetIdx} to gain .is-dim, got: "${targetClsAfterLeaf}"`,
        );
        await inspector.waitFor({ state: "visible", timeout: 5_000 });
        await inspector
          .locator(".lad-tree-kind")
          .first()
          .waitFor({ state: "visible", timeout: 5_000 });
        const leafInspectorCtor = stripInlineMarkdownAndNormalize(
          (await inspector.locator(".lad-tree-inspector-ctor").first().textContent()) ??
            "",
        );
        assert.equal(
          leafInspectorCtor,
          expectedLeafCtor,
          `Expected .lad-tree-inspector-ctor to equal "${expectedLeafCtor}" after clicking branch #${leafBranchIdx}, got "${leafInspectorCtor}"`,
        );
        assertNoLayoutShift(initialBoxes, await captureBoxes(), "leaf-click");

        // 2. Click root probe button -> selects probeTargetIdx
        const probeBtn = tree.locator("button.lad-tree-probe-btn").first();
        await probeBtn.waitFor({ state: "visible", timeout: 5_000 });
        await probeBtn.click();
        await settleFiniteAnimations();
        const targetCls = (await branches.nth(probeTargetIdx).getAttribute("class")) ?? "";
        const leafClsAfterProbe =
          (await branches.nth(leafBranchIdx).getAttribute("class")) ?? "";
        assert.ok(
          targetCls.includes("is-selected") && targetCls.includes("is-inspected"),
          `Expected root probe target branch #${probeTargetIdx} to become selected, got: "${targetCls}"`,
        );
        assert.equal(await branches.nth(probeTargetIdx).getAttribute("aria-pressed"), "true");
        assert.ok(
          !leafClsAfterProbe.includes("is-selected") &&
            leafClsAfterProbe.includes("is-dim"),
          `Expected leaf branch #${leafBranchIdx} to lose selection & dim after root probe click, got: "${leafClsAfterProbe}"`,
        );
        await inspector.waitFor({ state: "visible", timeout: 5_000 });
        await inspector
          .locator(".lad-tree-kind")
          .first()
          .waitFor({ state: "visible", timeout: 5_000 });
        const probeInspectorCtor = stripInlineMarkdownAndNormalize(
          (await inspector.locator(".lad-tree-inspector-ctor").first().textContent()) ??
            "",
        );
        assert.equal(
          probeInspectorCtor,
          expectedProbeCtor,
          `Expected .lad-tree-inspector-ctor to equal "${expectedProbeCtor}" after clicking root probe, got "${probeInspectorCtor}"`,
        );
        assert.notEqual(
          probeInspectorCtor,
          leafInspectorCtor,
          "Expected .lad-tree-inspector-ctor to visibly change between leaf click and root probe click",
        );
        assertNoLayoutShift(initialBoxes, await captureBoxes(), "root-probe-click");

        session.assertZeroErrors("T2-F09-04");
      });
    },
  },
  {
    id: "T2-F09-05",
    tier: 2,
    features: ["F09"],
    title:
      "All 8 core/advanced templates expose exact lad-tpl-<template> data-testid with zero collision against playful or SVG-world data-testids",
    async run(ctx) {
      // 1. Static contract collision audit across all 21 templates.
      const allTestIds = Object.values(TEMPLATE_TEST_IDS);
      assert.equal(
        new Set(allTestIds).size,
        21,
        `Expected 21 globally unique template data-testids, got ${new Set(allTestIds).size}`,
      );
      for (const tpl of CORE_ADVANCED_TEMPLATES) {
        assert.equal(TEMPLATE_TEST_IDS[tpl], `lad-tpl-${tpl}`);
      }
      for (const tpl of [...PLAYFUL_DEEP_TEMPLATES, ...ANALOGY_WORLD_TEMPLATES]) {
        assert.equal(TEMPLATE_TEST_IDS[tpl], `lad-${tpl}`);
        assert.ok(!TEMPLATE_TEST_IDS[tpl].startsWith("lad-tpl-"));
      }

      // 2. Live 8-step Studio fixture sweeping all 8 core/advanced templates.
      const stepVisuals: ReadonlyArray<{
        template: CoreAdvancedTemplateId;
        visual: Record<string, unknown> & { template: string };
      }> = [
        {
          template: "typed-boxes",
          visual: {
            template: "typed-boxes",
            boxes: [{ id: "b1", label: "42", typeBadge: "Nat", role: "value" }],
          },
        },
        {
          template: "function-pipe",
          visual: {
            template: "function-pipe",
            machineName: "double",
            machineSignature: "Nat → Nat",
            input: { label: "3", type: "Nat", stage: "consumed" },
            stages: [{ label: "x * 2", role: "type" }],
            output: { label: "6", type: "Nat", visible: true, role: "value" },
          },
        },
        {
          template: "proof-board",
          visual: {
            template: "proof-board",
            hypotheses: [{ name: "hp", type: "P" }],
            goals: [{ expr: "P", status: "solved" }],
          },
        },
        {
          template: "curry-howard",
          visual: {
            template: "curry-howard",
            leftTitle: "Logic",
            rightTitle: "Types",
            rows: [
              {
                leftCode: "P → Q",
                leftLabel: "Implies",
                rightCode: "α → β",
                rightLabel: "Function",
              },
            ],
            bridgeLabel: "Propositions as Types",
          },
        },
        {
          template: "mental-bridge",
          visual: {
            template: "mental-bridge",
            fromLang: "TypeScript",
            toLang: "Lean 4",
            fromCode: "const x: number = 1",
            toCode: "def x : Nat := 1",
            mappings: [
              { fromTerm: "number", toTerm: "Nat", note: "Whole number" },
            ],
          },
        },
        {
          template: "inductive-tree",
          visual: {
            template: "inductive-tree",
            rootLabel: "Bool",
            rootType: "Type",
            branches: [
              { ctor: "Bool.true", payload: "—", role: "value" },
              { ctor: "Bool.false", payload: "—", role: "effect" },
            ],
          },
        },
        {
          template: "monad-railway",
          visual: {
            template: "monad-railway",
            monadName: "Option",
            happyLabel: "Some",
            bypassLabel: "None",
            stations: [
              { label: "step1", op: ">>= f", status: "pass" },
              { label: "step2", op: ">>= g", status: "active" },
            ],
            token: { label: "42", track: "happy", atStation: 1 },
          },
        },
        {
          template: "universe-tower",
          visual: {
            template: "universe-tower",
            levels: [
              { name: "Type 0", subtitle: "Data types", items: ["Nat"] },
              { name: "Prop", subtitle: "Proofs", items: ["True"], active: true },
            ],
          },
        },
      ];

      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f09-05",
        title: "All 8 Core/Advanced Templates data-testid Sweep",
        steps: stepVisuals.map((s, idx) => ({
          id: `core_step_${idx + 1}`,
          caption: `Rendering template ${s.template}.`,
          visual: s.visual,
        })),
      });

      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(session.page, fixture, "T2-F09-05");

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();

        for (let idx = 0; idx < stepVisuals.length; idx++) {
          const expectedTemplate = stepVisuals[idx]!.template;
          const expectedTestId = TEMPLATE_TEST_IDS[expectedTemplate];
          await stepStagePlayerToIndex(session.page, idx, stage);

          const target = stage.locator(`[data-testid='${expectedTestId}']`).first();
          await target.waitFor({ state: "visible", timeout: 5_000 });

          const mountedTemplateTestIds = await stage.evaluate(
            (stageEl, knownTestIds) => {
              const known = new Set(knownTestIds);
              return Array.from(stageEl.querySelectorAll("[data-testid]"))
                .map((el) => el.getAttribute("data-testid") ?? "")
                .filter((id) => known.has(id));
            },
            allTestIds,
          );

          assert.deepEqual(
            mountedTemplateTestIds,
            [expectedTestId],
            `Step ${idx + 1} (${expectedTemplate}) mounted unexpected/colliding template data-testids: ${JSON.stringify(mountedTemplateTestIds)}`,
          );
        }
        session.assertZeroErrors("T2-F09-05");
      });
    },
  },

  // ── F10: StagePlayer Boundary & Negative Cases (5) ──────────────────────
  {
    id: "T2-F10-01",
    tier: 2,
    features: ["F10"],
    title:
      "Clicking lad-prev-step and pressing ArrowLeft at Step 0 wraps cleanly to final step Step N/N",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
          persona: "beginner",
        });
        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        await stepStagePlayerToIndex(session.page, 0, stage);

        const counterText0 = stripInlineMarkdownAndNormalize(
          (await stage.locator(".lad-step-counter").textContent()) ?? "",
        );
        const match0 = counterText0.match(/^Step 1\/(\d+)$/);
        assert.ok(match0, `Unexpected Step 0 counter: "${counterText0}"`);
        const totalSteps = Number(match0[1]);
        assert.ok(totalSteps >= 2, `Expected >= 2 steps, got ${totalSteps}`);

        // Click lad-prev-step at Step 0 -> wraps to Step N/N
        await stage.locator("[data-testid='lad-prev-step']").click();
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await stage.locator(".lad-step-counter").textContent()) ?? "",
          ),
          `Step ${totalSteps}/${totalSteps}`,
          "Clicking lad-prev-step at Step 0 did not wrap cleanly to final step",
        );
        const lastDot = stage.locator(".lad-step-dot").nth(totalSteps - 1);
        assert.equal(await lastDot.getAttribute("aria-current"), "step");
        assert.equal(await lastDot.getAttribute("data-state"), "active");
        const captionAfterClick = stripInlineMarkdownAndNormalize(
          (await stage.locator("[data-testid='lad-step-caption']").textContent()) ?? "",
        );
        assert.ok(captionAfterClick.length > 0, "Empty caption after prev wrap");

        // Return to Step 0 and test keyboard ArrowLeft wrap
        await stepStagePlayerToIndex(session.page, 0, stage);
        await stage.focus();
        await session.page.keyboard.press("ArrowLeft");
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await stage.locator(".lad-step-counter").textContent()) ?? "",
          ),
          `Step ${totalSteps}/${totalSteps}`,
          "Pressing ArrowLeft at Step 0 did not wrap cleanly to final step",
        );

        session.assertZeroErrors("T2-F10-01");
      });
    },
  },
  {
    id: "T2-F10-02",
    tier: 2,
    features: ["F10"],
    title:
      "Clicking lad-next-step and pressing ArrowRight at final step wraps cleanly back to Step 1/N",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
          persona: "beginner",
        });
        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        await stepStagePlayerToIndex(session.page, 0, stage);

        const match0 = stripInlineMarkdownAndNormalize(
          (await stage.locator(".lad-step-counter").textContent()) ?? "",
        ).match(/^Step 1\/(\d+)$/);
        assert.ok(match0, "Could not parse step count from .lad-step-counter");
        const totalSteps = Number(match0[1]);

        await stepStagePlayerToIndex(session.page, totalSteps - 1, stage);
        const playPause = stage.locator("[data-testid='lad-play-pause']");
        assert.equal(
          stripInlineMarkdownAndNormalize((await playPause.textContent()) ?? ""),
          "Replay",
          "Expected paused play/pause button at final step to display Replay",
        );

        // Click lad-next-step at final step -> wraps back to Step 1/N
        await stage.locator("[data-testid='lad-next-step']").click();
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await stage.locator(".lad-step-counter").textContent()) ?? "",
          ),
          `Step 1/${totalSteps}`,
          "Clicking lad-next-step at final step did not wrap back to Step 1",
        );
        const firstDot = stage.locator(".lad-step-dot").nth(0);
        assert.equal(await firstDot.getAttribute("aria-current"), "step");
        assert.equal(await firstDot.getAttribute("data-state"), "active");
        assert.equal(
          stripInlineMarkdownAndNormalize((await playPause.textContent()) ?? ""),
          "Play",
          "Expected play/pause button to return to Play after wrapping to Step 1",
        );

        // Return to final step and test keyboard ArrowRight wrap
        await stepStagePlayerToIndex(session.page, totalSteps - 1, stage);
        await stage.focus();
        await session.page.keyboard.press("ArrowRight");
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await stage.locator(".lad-step-counter").textContent()) ?? "",
          ),
          `Step 1/${totalSteps}`,
          "Pressing ArrowRight at final step did not wrap back to Step 1",
        );

        session.assertZeroErrors("T2-F10-02");
      });
    },
  },
  {
    id: "T2-F10-03",
    tier: 2,
    features: ["F10"],
    title:
      "Rapid 10× clicks on lad-next-step + interleaved lad-play-pause clicks maintain valid step index with zero errors",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await openStudio(session.page, session.baseUrl, {
          id: "tpil4-dtt-every-expr-has-type",
          persona: "beginner",
        });
        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        await stepStagePlayerToIndex(session.page, 0, stage);

        const counterLoc = stage.locator(".lad-step-counter");
        const nextBtn = stage.locator("[data-testid='lad-next-step']");
        const playPauseBtn = stage.locator("[data-testid='lad-play-pause']");

        const initMatch = stripInlineMarkdownAndNormalize(
          (await counterLoc.textContent()) ?? "",
        ).match(/^Step 1\/(\d+)$/);
        assert.ok(initMatch, "Could not parse total steps on Step 0");
        const total = Number(initMatch[1]);

        // 10 rapid clicks on lad-next-step from Step 0 (paused)
        for (let i = 0; i < 10; i++) {
          await nextBtn.click();
        }
        const after10Text = stripInlineMarkdownAndNormalize(
          (await counterLoc.textContent()) ?? "",
        );
        const expectedStep = (10 % total) + 1;
        assert.equal(
          after10Text,
          `Step ${expectedStep}/${total}`,
          `Expected deterministic modulo step Step ${expectedStep}/${total} after 10× clicks, got "${after10Text}"`,
        );

        // 10 rapid interleaved clicks on lad-play-pause and lad-next-step
        for (let i = 0; i < 10; i++) {
          await playPauseBtn.click();
          await nextBtn.click();
        }
        const finalCounter = stripInlineMarkdownAndNormalize(
          (await counterLoc.textContent()) ?? "",
        );
        const finalMatch = finalCounter.match(/^Step (\d+)\/(\d+)$/);
        assert.ok(finalMatch, `Invalid counter after rapid stress: "${finalCounter}"`);
        const cur = Number(finalMatch[1]);
        const tot = Number(finalMatch[2]);
        assert.equal(tot, total);
        assert.ok(cur >= 1 && cur <= total, `Step index out of bounds: ${cur}/${total}`);

        const playLabel = stripInlineMarkdownAndNormalize(
          (await playPauseBtn.textContent()) ?? "",
        );
        assert.ok(
          playLabel === "Play" || playLabel === "Pause" || playLabel === "Replay",
          `Unexpected lad-play-pause label after stress: "${playLabel}"`,
        );
        const caption = stripInlineMarkdownAndNormalize(
          (await stage.locator("[data-testid='lad-step-caption']").textContent()) ?? "",
        );
        assert.ok(caption.length > 0, "Empty caption after rapid stress clicks");

        await pauseStagePlayerIfPlaying(session.page, stage);
        session.assertZeroErrors("T2-F10-03");
      });
    },
  },
  {
    id: "T2-F10-04",
    tier: 2,
    features: ["F10"],
    title:
      "Pressing Space and ArrowRight inside book-search-input does NOT hijack typing or alter StagePlayer step/playback state",
    async run(ctx) {
      await ctx.withPage({ site: "hub" }, async (session) => {
        await session.goto(
          "/?book=tpil4&page=Dependent-Type-Theory%2F&mode=animations&noautoboot=1",
        );
        await waitForVersoProseReady(session.page);

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();
        await stage.waitFor({ state: "visible", timeout: 10_000 });
        await stepStagePlayerToIndex(session.page, 0, stage);

        const counterBefore = stripInlineMarkdownAndNormalize(
          (await stage.locator(".lad-step-counter").textContent()) ?? "",
        );
        const playBefore = stripInlineMarkdownAndNormalize(
          (await stage.locator("[data-testid='lad-play-pause']").textContent()) ?? "",
        );

        const searchInput = session.page.locator(
          "[data-testid='book-search-input']",
        );
        await searchInput.waitFor({ state: "visible", timeout: 10_000 });
        await searchInput.click();
        await searchInput.fill("type");
        await session.page.keyboard.press("Space");
        await session.page.keyboard.press("ArrowRight");
        await session.page.keyboard.type("theory");

        assert.equal(
          await searchInput.inputValue(),
          "type theory",
          "Space/ArrowRight typing inside book-search-input was hijacked",
        );
        await session.page
          .locator("[data-testid='book-search-results']")
          .waitFor({ state: "visible", timeout: 5_000 });

        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await stage.locator(".lad-step-counter").textContent()) ?? "",
          ),
          counterBefore,
          "ArrowRight inside book-search-input erroneously advanced StagePlayer step",
        );
        assert.equal(
          stripInlineMarkdownAndNormalize(
            (await stage.locator("[data-testid='lad-play-pause']").textContent()) ?? "",
          ),
          playBefore,
          "Space inside book-search-input erroneously toggled StagePlayer playback",
        );
        session.assertZeroErrors("T2-F10-04");
      });
    },
  },
  {
    id: "T2-F10-05",
    tier: 2,
    features: ["F10"],
    title:
      "Switching from template A (shape-sorter) on Step 1 to template B (typed-boxes) on Step 2 mounts cleanly with zero stale DOM artifacts",
    async run(ctx) {
      const fixture = buildStudioExplanationFixture({
        id: "e2e-t2-f10-05",
        title: "Cross-Template Switch Cleanup (shape-sorter → typed-boxes)",
        steps: [
          {
            id: "step_sorter_a",
            caption: "Step 0 mounts shape-sorter with fit and bonk pegs.",
            durationMs: 2400,
            highlightCode: "#check (42 : Nat)",
            leanCheck: "#check (42 : Nat)",
            visual: {
              template: "shape-sorter",
              slotTitle: "Nat Slot",
              slotShape: "circle",
              slotType: "Nat",
              slotHint: "Accepts whole numbers only",
              pegs: [
                {
                  id: "peg_42",
                  label: "42",
                  typeName: "Nat",
                  fits: true,
                  reaction: "42 fits cleanly into the Nat slot.",
                  selected: true,
                },
                {
                  id: "peg_true",
                  label: "true",
                  typeName: "Bool",
                  fits: false,
                  reaction: "BONK! true has type Bool, not Nat.",
                },
              ],
            },
          },
          makeTypedBoxesStep(
            "step_boxes_b",
            "Step 1 switches cleanly to typed-boxes.",
          ),
        ],
      });

      const catalog = await ctx.getStudioCatalog("hub");
      let liveTransition: {
        id: string;
        persona: PersonaId;
        stepIndex: number;
        tplA: TemplateId;
        tplB: TemplateId;
      } | null = null;
      for (const entry of catalog) {
        for (const persona of PERSONA_IDS) {
          const steps = entry.variants[persona]?.steps;
          if (!steps || steps.length < 2) continue;
          for (let i = 0; i < steps.length - 1; i++) {
            const tplA = steps[i]?.visual?.template;
            const tplB = steps[i + 1]?.visual?.template;
            if (
              typeof tplA === "string" &&
              typeof tplB === "string" &&
              tplA !== tplB &&
              isTemplateId(tplA) &&
              isTemplateId(tplB)
            ) {
              liveTransition = {
                id: entry.id,
                persona,
                stepIndex: i,
                tplA,
                tplB,
              };
              break;
            }
          }
          if (liveTransition) break;
        }
        if (liveTransition) break;
      }

      await ctx.withPage({ site: "hub" }, async (session) => {
        // Part 1 (deterministic, M3/M4-proof): Studio JSON 2-step fixture
        await openStudio(session.page, session.baseUrl, { persona: "beginner" });
        await applyValidFixtureAndStep0(
          session.page,
          fixture,
          "T2-F10-05:fixture",
        );

        const stage = session.page
          .locator("[data-testid='lad-stage-player']")
          .first();

        // Step 0 = shape-sorter (initially .is-fit), Step 1 = typed-boxes
        const sorter = stage.locator("[data-testid='lad-shape-sorter']");
        const typedBoxes = stage.locator("[data-testid='lad-tpl-typed-boxes']");
        assert.equal(await sorter.count(), 1);
        assert.equal(await typedBoxes.count(), 0);
        assert.equal(await sorter.locator(".lad-sorter-reaction.is-fit").count(), 1);
        assert.equal(await sorter.locator(".lad-sorter-reaction.is-bonk").count(), 0);

        // Dirty shape-sorter state with a bonk click on "true"
        await sorter.locator(".lad-peg-btn", { hasText: "true" }).first().click();
        await sorter
          .locator(".lad-sorter-reaction.is-bonk")
          .waitFor({ state: "visible", timeout: 5_000 });
        assert.equal(await sorter.locator(".lad-sorter-reaction.is-bonk").count(), 1);
        assert.equal(await sorter.locator(".lad-sorter-reaction.is-fit").count(), 0);

        // Step forward to Step 1 (typed-boxes) -> zero stale shape-sorter DOM
        await stage.locator("[data-testid='lad-next-step']").click();
        await typedBoxes.first().waitFor({ state: "visible", timeout: 5_000 });
        assert.equal(
          await sorter.count(),
          0,
          "Stale lad-shape-sorter remained mounted after switching to typed-boxes",
        );
        assert.equal(
          await stage.locator(".lad-sorter-reaction").count(),
          0,
          "Stale .lad-sorter-reaction remained after switching templates",
        );
        assert.equal(
          await stage.locator(".lad-peg-btn").count(),
          0,
          "Stale .lad-peg-btn remained after switching templates",
        );
        assert.equal(await typedBoxes.count(), 1);

        // Step back to Step 0 -> shape-sorter remounts cleanly to initial .is-fit (zero stale .is-bonk!)
        await stage.locator("[data-testid='lad-prev-step']").click();
        await sorter.first().waitFor({ state: "visible", timeout: 5_000 });
        assert.equal(await typedBoxes.count(), 0);
        assert.equal(await sorter.count(), 1);
        assert.equal(
          await sorter.locator(".lad-sorter-reaction.is-fit").count(),
          1,
          "Expected shape-sorter to remount cleanly in initial .is-fit state",
        );
        assert.equal(
          await sorter.locator(".lad-sorter-reaction.is-bonk").count(),
          0,
          "Stale .is-bonk state leaked across template unmount/remount",
        );

        // Part 2 (bonus live verification): dynamic shipped consecutive different-template pair
        if (liveTransition) {
          await openStudio(session.page, session.baseUrl, {
            id: liveTransition.id,
            persona: liveTransition.persona,
          });
          await stepStagePlayerToIndex(
            session.page,
            liveTransition.stepIndex,
            stage,
          );
          const testIdA = TEMPLATE_TEST_IDS[liveTransition.tplA];
          const testIdB = TEMPLATE_TEST_IDS[liveTransition.tplB];
          const locA = stage.locator(`[data-testid='${testIdA}']`);
          const locB = stage.locator(`[data-testid='${testIdB}']`);

          await locA.first().waitFor({ state: "visible", timeout: 5_000 });
          assert.equal(
            await locA.count(),
            1,
            `[live:${liveTransition.id}] Expected ${testIdA} mounted at step ${liveTransition.stepIndex}`,
          );
          assert.equal(
            await locB.count(),
            0,
            `[live:${liveTransition.id}] Unexpected ${testIdB} mounted before switching`,
          );

          await stage.locator("[data-testid='lad-next-step']").click();
          await locB.first().waitFor({ state: "visible", timeout: 5_000 });
          assert.equal(
            await locB.count(),
            1,
            `[live:${liveTransition.id}] Expected ${testIdB} mounted after switching`,
          );
          assert.equal(
            await locA.count(),
            0,
            `[live:${liveTransition.id}] Stale ${testIdA} remained mounted after switching to ${testIdB}`,
          );

          await stage.locator("[data-testid='lad-prev-step']").click();
          await locA.first().waitFor({ state: "visible", timeout: 5_000 });
          assert.equal(
            await locA.count(),
            1,
            `[live:${liveTransition.id}] Expected ${testIdA} remounted on prev step`,
          );
          assert.equal(
            await locB.count(),
            0,
            `[live:${liveTransition.id}] Stale ${testIdB} remained mounted after returning to ${testIdA}`,
          );
        }

        session.assertZeroErrors("T2-F10-05");
      });
    },
  },
];
