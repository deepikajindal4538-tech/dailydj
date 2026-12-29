const API_BASE = "http://localhost:5000/api";
let currentSession = null;

async function isTrackingEnabled() {
  const { trackingEnabled = true } = await chrome.storage.local.get("trackingEnabled");
  return trackingEnabled;
}

async function flushSession() {
  if (!currentSession) return;
  const session = currentSession;
  currentSession = null;

  const durationSeconds = Math.round((Date.now() - session.startedAtMs) / 1000);
  if (durationSeconds < 5) return;

  try {
    await fetch(`${API_BASE}/activities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: session.title,
        url: session.url,
        source: "extension",
        durationSeconds,
        startedAt: new Date(session.startedAtMs).toISOString(),
      }),
    });
  } catch (err) {
    console.warn("DayTrace sync failed:", err.message);
  }
}

async function startTrackingTab(tab) {
  if (!(await isTrackingEnabled())) return;
  if (!tab || !tab.url || !tab.url.startsWith("http")) return;

  await flushSession();
  currentSession = {
    title: tab.title || tab.url,
    url: tab.url,
    startedAtMs: Date.now(),
  };
  await chrome.storage.local.set({ currentSite: currentSession.url });
}

chrome.tabs.onActivated.addListener(async ({ tabId }) => {
  const tab = await chrome.tabs.get(tabId);
  await startTrackingTab(tab);
});

chrome.tabs.onUpdated.addListener(async (_tabId, changeInfo, tab) => {
  if (changeInfo.status === "complete" && tab.active) {
    await startTrackingTab(tab);
  }
});

chrome.alarms.create("daytrace-flush", { periodInMinutes: 1 });
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "daytrace-flush") {
    await flushSession();
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === "TOGGLE_TRACKING") {
    chrome.storage.local.set({ trackingEnabled: message.enabled }).then(async () => {
      if (!message.enabled) {
        await flushSession();
      }
      sendResponse({ ok: true, enabled: message.enabled });
    });
    return true;
  }
  return false;
});
