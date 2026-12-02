import type { PersonaId, TriggerMode } from "@lad/core";

export interface LadPrefs {
  persona: PersonaId;
  triggerMode: TriggerMode;
  railCollapsed: boolean;
}

export const DEFAULT_PREFS: LadPrefs = {
  persona: "beginner",
  triggerMode: "hover-pin",
  railCollapsed: false
};

export interface Qed64SnippetPayload {
  code: string;
  label: string;
}

export type LadRuntimeMessage =
  | {
      type: "LAD_PAGE_STATE";
      activeId: string | null;
      pinnedId: string | null;
      pageExplanationIds: string[];
      pageTitle: string;
      pendingSnippet?: Qed64SnippetPayload | null;
    }
  | { type: "LAD_OPEN_SIDE_PANEL" }
  | { type: "LAD_TRY_IN_QED64"; code: string; label: string }
  | { type: "LAD_SELECT_FROM_PANEL"; explanationId: string; pin: boolean }
  | { type: "LAD_REQUEST_STATE" };

export async function loadPrefs(): Promise<LadPrefs> {
  if (typeof chrome === "undefined" || !chrome.storage?.local) {
    return DEFAULT_PREFS;
  }
  const res = await chrome.storage.local.get(Object.keys(DEFAULT_PREFS));
  return {
    persona: (res.persona as PersonaId) ?? DEFAULT_PREFS.persona,
    triggerMode: (res.triggerMode as TriggerMode) ?? DEFAULT_PREFS.triggerMode,
    railCollapsed: Boolean(res.railCollapsed ?? DEFAULT_PREFS.railCollapsed)
  };
}

export async function savePrefs(partial: Partial<LadPrefs>): Promise<void> {
  if (typeof chrome === "undefined" || !chrome.storage?.local) return;
  await chrome.storage.local.set(partial);
}
