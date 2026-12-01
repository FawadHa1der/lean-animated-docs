import type { LadRuntimeMessage } from "./messages.js";

const tabStates = new Map<
  number,
  Extract<LadRuntimeMessage, { type: "LAD_PAGE_STATE" }>
>();

chrome.runtime.onMessage.addListener(
  (message: LadRuntimeMessage, sender, sendResponse) => {
    if (message.type === "LAD_PAGE_STATE" && sender.tab?.id !== undefined) {
      tabStates.set(sender.tab.id, message);
      // Broadcast to open side panel if listening
      chrome.runtime.sendMessage(message).catch(() => {
        /* side panel not open */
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
          sendResponse(id !== undefined ? tabStates.get(id) ?? null : null);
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
});
