import type { LadRuntimeMessage, Qed64SnippetPayload } from "./messages.js";

const tabStates = new Map<
  number,
  Extract<LadRuntimeMessage, { type: "LAD_PAGE_STATE" }>
>();
const tabSnippets = new Map<number, Qed64SnippetPayload>();

chrome.runtime.onMessage.addListener(
  (message: LadRuntimeMessage, sender, sendResponse) => {
    if (message.type === "LAD_PAGE_STATE" && sender.tab?.id !== undefined) {
      const merged = {
        ...message,
        pendingSnippet: tabSnippets.get(sender.tab.id) ?? null
      };
      tabStates.set(sender.tab.id, merged);
      // Broadcast to open side panel if listening
      chrome.runtime.sendMessage(merged).catch(() => {
        /* side panel not open */
      });
      return;
    }

    if (message.type === "LAD_TRY_IN_QED64") {
      const tabId = sender.tab?.id;
      const snippet: Qed64SnippetPayload = {
        code: message.code,
        label: message.label
      };
      if (tabId !== undefined) {
        tabSnippets.set(tabId, snippet);
        const existing = tabStates.get(tabId);
        if (existing) {
          tabStates.set(tabId, { ...existing, pendingSnippet: snippet });
        }
        if (chrome.sidePanel?.open) {
          chrome.sidePanel.open({ tabId }).catch(() => {
            /* ignore if unavailable */
          });
        }
      }
      chrome.runtime.sendMessage(message).catch(() => {
        /* side panel will fetch pendingSnippet via LAD_REQUEST_STATE once mounted */
      });
      return;
    }

    if (message.type === "LAD_OPEN_SIDE_PANEL") {
      const tabId = sender.tab?.id;
      if (tabId !== undefined && chrome.sidePanel?.open) {
        chrome.sidePanel.open({ tabId }).catch(() => {
          /* ignore if unavailable */
        });
      }
      return;
    }

    if (message.type === "LAD_REQUEST_STATE") {
      chrome.tabs
        .query({ active: true, currentWindow: true })
        .then((tabs) => {
          const id = tabs[0]?.id;
          if (id === undefined) {
            sendResponse(null);
            return;
          }
          const state = tabStates.get(id);
          const pendingSnippet = tabSnippets.get(id) ?? null;
          if (state) {
            sendResponse({ ...state, pendingSnippet });
          } else if (pendingSnippet) {
            sendResponse({
              type: "LAD_PAGE_STATE",
              activeId: null,
              pinnedId: null,
              pageExplanationIds: [],
              pageTitle: tabs[0]?.title ?? "",
              pendingSnippet
            } satisfies LadRuntimeMessage);
          } else {
            sendResponse(null);
          }
        })
        .catch(() => sendResponse(null));
      return true;
    }

    if (message.type === "LAD_SELECT_FROM_PANEL") {
      chrome.tabs
        .query({ active: true, currentWindow: true })
        .then((tabs) => {
          const id = tabs[0]?.id;
          if (id !== undefined) {
            chrome.tabs.sendMessage(id, message).catch(() => {});
          }
        })
        .catch(() => {});
    }
  }
);

chrome.tabs.onRemoved.addListener((tabId) => {
  tabStates.delete(tabId);
  tabSnippets.delete(tabId);
});
