import { describe, expect, it } from "vitest";
import {
  collectLeanCodeTargets,
  extractCleanLeanFromElement,
  getCanonicalSnippetKey,
  isErrorAnnotatedElement,
  lookupSnippetEntry
} from "../index.js";

describe("Verso Lean snippet extraction helpers", () => {
  it("preserves .hidden setup code and joins multiple code.hl.lean.block children with newlines", () => {
    document.body.innerHTML = `
      <main>
        <div class="example" id="--verso-unique-42">
          <div class="hidden">
            <code class="hl lean block">def Implies (p q : Prop) : Prop := p → q</code>
          </div>
          <code class="hl lean block">variable {p q : Prop}<span class="hover-info">tooltip</span></code>
          <pre class="hl lean lean-output information">output ignored</pre>
          <code class="hl lean block">#check Implies p q</code>
        </div>
      </main>
    `;

    const targets = collectLeanCodeTargets(document.body);
    expect(targets).toHaveLength(1);
    const code = extractCleanLeanFromElement(targets[0]!);
    expect(code).toBe(
      "def Implies (p q : Prop) : Prop := p → q\nvariable {p q : Prop}\n#check Implies p q"
    );
    expect(getCanonicalSnippetKey(targets[0]!, 0)).toBe("--verso-unique-42");
  });

  it("detects intentional error annotations both inside blocks and on trailing lean-output", () => {
    document.body.innerHTML = `
      <main>
        <code class="hl lean block" id="ok-block">#eval 1 + 2</code>
        <code class="hl lean block" id="err-sibling">#eval String.append "hi"</code>
        <pre class="hl lean lean-output error">Could not synthesize Repr</pre>
        <div class="example" id="--verso-unique-99">
          <code class="hl lean block"><span class="has-info error">def five : Natural := 5</span></code>
        </div>
      </main>
    `;

    const targets = collectLeanCodeTargets(document.body);
    expect(targets).toHaveLength(3);
    expect(isErrorAnnotatedElement(document.getElementById("ok-block")!)).toBe(false);
    expect(isErrorAnnotatedElement(document.getElementById("err-sibling")!)).toBe(true);
    expect(isErrorAnnotatedElement(document.getElementById("--verso-unique-99")!)).toBe(true);
  });

  it("resolves snippet entries by Verso id or positional block index", () => {
    document.body.innerHTML = `
      <main>
        <code class="hl lean block">#eval origin.x</code>
      </main>
    `;
    const [el] = collectLeanCodeTargets(document.body);
    const hit = lookupSnippetEntry(
      el!,
      0,
      { "block-0": "structure Point where x : Float\n#eval (Point.mk 0).x" },
      { "block-0": { status: "verified", hasContext: true } }
    );
    expect(hit.key).toBe("block-0");
    expect(hit.meta?.status).toBe("verified");
    expect(hit.meta?.hasContext).toBe(true);
    expect(hit.code).toContain("structure Point");
  });

  it("returns non-runnable and expected-error metadata without losing canonical keys", () => {
    document.body.innerHTML = `
      <main>
        <div class="example" id="--verso-unique-1855">
          <code class="hl lean block">Nat.rec.{u} : ...</code>
        </div>
        <code class="hl lean block">#eval String.append "it is "</code>
      </main>
    `;
    const targets = collectLeanCodeTargets(document.body);
    expect(targets).toHaveLength(2);

    const sig = lookupSnippetEntry(
      targets[0]!,
      0,
      {},
      { "--verso-unique-1855": { status: "non-runnable" } }
    );
    expect(sig.key).toBe("--verso-unique-1855");
    expect(sig.meta?.status).toBe("non-runnable");
    expect(sig.code).toBeNull();

    const err = lookupSnippetEntry(
      targets[1]!,
      1,
      { "block-1": '#eval String.append "it is "' },
      { "block-1": { status: "expected-error" } }
    );
    expect(err.key).toBe("block-1");
    expect(err.meta?.status).toBe("expected-error");
    expect(err.code).toBe('#eval String.append "it is "');
  });
});
