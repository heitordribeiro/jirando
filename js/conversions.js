(function () {
  window.dataLayer = window.dataLayer || [];

  window.jirandoTrackConversion = function (conversionType, linkUrl = "", callback) {
    let callbackCalled = false;
    const finish = () => {
      if (callbackCalled) return;
      callbackCalled = true;
      callback?.();
    };
    const fallbackTimer = callback ? window.setTimeout(finish, 2000) : null;

    window.dataLayer.push({
      event: "jirando_conversion",
      conversion_type: conversionType,
      language: document.documentElement.lang || "en",
      page_path: window.location.pathname,
      link_url: linkUrl,
      eventCallback: () => {
        if (fallbackTimer) window.clearTimeout(fallbackTimer);
        finish();
      },
      eventTimeout: 2000
    });
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    let conversionType = "";
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
      conversionType = "whatsapp_click";
    } else if (/^mailto:/i.test(href)) {
      conversionType = "email_click";
    } else if (/calendly\.com/i.test(href)) {
      conversionType = "schedule_click";
    }

    if (conversionType) {
      window.jirandoTrackConversion(conversionType, href);
    }
  });
})();
