const DEFAULT_SOURCE_URL = "https://www.streaming-community.fly/";

chrome.runtime.onStartup.addListener(() => {
  checkAndUpdateDomain();
});

chrome.runtime.onInstalled.addListener(() => {
  checkAndUpdateDomain();
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "forceCheck") {
    checkAndUpdateDomain().then((result) => sendResponse(result));
    return true;
  }
});

function normalizeUrl(rawUrl) {
  if (!rawUrl) return "";
  let trimmed = rawUrl.trim();
  if (!trimmed) return "";
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = "https://" + trimmed;
  }
  return trimmed;
}

async function getActiveSourceUrl() {
  const { useCustomSource, customSourceUrl } = await chrome.storage.local.get([
    "useCustomSource",
    "customSourceUrl"
  ]);

  if (useCustomSource && customSourceUrl) {
    const normalized = normalizeUrl(customSourceUrl);
    try {
      new URL(normalized);
      return normalized;
    } catch (e) {
      throw new Error("Invalid custom source URL.");
    }
  }
  return DEFAULT_SOURCE_URL;
}

async function checkAndUpdateDomain() {
  try {
    const sourceUrl = await getActiveSourceUrl();
    const sourceHostname = new URL(sourceUrl).hostname.replace(/^www\./, "");

    const response = await fetch(sourceUrl, { cache: "no-store" });
    if (!response.ok) {
      return { success: false, message: `HTTP error ${response.status} from source.` };
    }
    const html = await response.text();

    const linkMatches = [...html.matchAll(/<a[^>]+href=["'](https?:\/\/[^"']+)["'][^>]*>/gi)];

    const validLinks = linkMatches
      .map(m => m[1])
      .filter(url =>
        !url.includes(sourceHostname) &&
        !url.includes("t.me") &&
        !url.includes("telegram")
      );

    if (validLinks.length === 0) {
      return { success: false, message: "No valid link found on the page." };
    }

    const newUrlObj = new URL(validLinks[0]);
    const newOrigin = newUrlObj.origin;

    const data = await chrome.storage.local.get(["currentOrigin"]);
    const oldOrigin = data.currentOrigin;

    await chrome.storage.local.set({
      currentOrigin: newOrigin,
      lastChecked: new Date().toLocaleTimeString()
    });

    const tabs = await chrome.tabs.query({});
    let updatedCount = 0;

    for (const tab of tabs) {
      if (!tab.url) continue;

      try {
        const tabUrlObj = new URL(tab.url);
        const isOldDomain =
          (oldOrigin && tabUrlObj.origin === oldOrigin) ||
          (tabUrlObj.hostname.includes("streamingcommunity") && tabUrlObj.origin !== newOrigin);

        if (isOldDomain) {
          const updatedUrl = newOrigin + tabUrlObj.pathname + tabUrlObj.search + tabUrlObj.hash;
          await chrome.tabs.update(tab.id, { url: updatedUrl });
          updatedCount++;
        }
      } catch (e) {}
    }

    return {
      success: true,
      origin: newOrigin,
      updatedTabs: updatedCount
    };
  } catch (error) {
    console.error("Error checking domain:", error);
    return { success: false, message: error.message };
  }
}
