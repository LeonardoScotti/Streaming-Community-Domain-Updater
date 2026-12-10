const DEFAULT_SOURCE_URL = "https://www.streaming-community.fly/";

document.addEventListener("DOMContentLoaded", async () => {
  const domainEl = document.getElementById("domain");
  const timeEl = document.getElementById("time");
  const statusEl = document.getElementById("status");
  const btn = document.getElementById("checkBtn");
  const customToggle = document.getElementById("customToggle");
  const customBox = document.getElementById("customBox");
  const customUrlInput = document.getElementById("customUrlInput");
  const saveHint = document.getElementById("saveHint");

  const data = await chrome.storage.local.get([
    "currentOrigin",
    "lastChecked",
    "useCustomSource",
    "customSourceUrl"
  ]);

  domainEl.textContent = data.currentOrigin || "Not detected yet";
  timeEl.textContent = data.lastChecked || "-";

  const isCustom = Boolean(data.useCustomSource);
  customToggle.checked = isCustom;
  customUrlInput.value = data.customSourceUrl || DEFAULT_SOURCE_URL;
  if (isCustom) {
    customBox.classList.add("visible");
  }

  customToggle.addEventListener("change", async () => {
    const enabled = customToggle.checked;
    customBox.classList.toggle("visible", enabled);
    await chrome.storage.local.set({
      useCustomSource: enabled,
      customSourceUrl: customUrlInput.value.trim()
    });
    if (enabled) {
      customUrlInput.focus();
      customUrlInput.select();
    }
  });

  customUrlInput.addEventListener("input", async () => {
    await chrome.storage.local.set({
      customSourceUrl: customUrlInput.value.trim()
    });
    saveHint.textContent = "Saved";
  });

  btn.addEventListener("click", async () => {
    if (customToggle.checked) {
      await chrome.storage.local.set({
        useCustomSource: true,
        customSourceUrl: customUrlInput.value.trim()
      });
    }

    statusEl.classList.remove("error");
    statusEl.textContent = "Checking...";

    chrome.runtime.sendMessage({ action: "forceCheck" }, (res) => {
      if (res && res.success) {
        domainEl.textContent = res.origin;
        timeEl.textContent = new Date().toLocaleTimeString();
        statusEl.textContent = `Updated ${res.updatedTabs} tab${res.updatedTabs === 1 ? "" : "s"}!`;
      } else {
        statusEl.classList.add("error");
        statusEl.textContent = "Error: " + (res?.message || "Unknown error");
      }
    });
  });
});
