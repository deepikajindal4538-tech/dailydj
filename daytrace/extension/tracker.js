// Content script to notify the background worker about page visibility changes.
(function () {
  function reportVisibility() {
    if (!chrome?.runtime?.id) return;
    chrome.runtime.sendMessage({
      type: "PAGE_VISIBILITY",
      visible: document.visibilityState === "visible",
      url: window.location.href,
      title: document.title,
      timestamp: Date.now(),
    });
  }

  document.addEventListener("visibilitychange", reportVisibility);
})();
