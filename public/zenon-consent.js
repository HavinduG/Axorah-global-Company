(function () {
  "use strict";

  if (window.ZenonConsent) return;

  const GA_ID = "G-9HH03YE7B1";
  const KEY = "zenontec_consent_v2";
  const MAX_AGE = 180 * 24 * 60 * 60 * 1000;

  window.dataLayer = window.dataLayer || [];

  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  function consentState(allowed) {
    return {
      analytics_storage: allowed ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    };
  }

  // Default consent: deny optional tracking.
  window.gtag("consent", "default", consentState(false));

  function readConsent() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));

      if (
        saved &&
        typeof saved.analytics === "boolean" &&
        saved.expires > Date.now()
      ) {
        return saved.analytics;
      }
    } catch (_) {}

    return null;
  }

  function saveConsent(allowed) {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({
          analytics: allowed,
          expires: Date.now() + MAX_AGE
        })
      );

      return readConsent() === allowed;
    } catch (_) {
      return false;
    }
  }

  let choice = readConsent();

  window["ga-disable-" + GA_ID] = choice !== true;

  if (choice === true) {
    window.gtag("consent", "update", consentState(true));
  }

  function clearAnalyticsCookies() {
    document.cookie.split(";").forEach(function (cookie) {
      const name = cookie.trim().split("=")[0];

      if (/^(_ga(?:_.*)?|_gid|_gat(?:_.*)?)$/.test(name)) {
        const expired =
          name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";

        document.cookie = expired;
        document.cookie = expired + "; Domain=zenontec.com";
        document.cookie =
          expired + "; Domain=" + location.hostname;
      }
    });
  }

  if (choice !== true) {
    clearAnalyticsCookies();
  }

  function chooseConsent(allowed) {
    if (!allowed) {
      window["ga-disable-" + GA_ID] = true;
      window.gtag("consent", "update", consentState(false));
      clearAnalyticsCookies();
    }

    if (!saveConsent(allowed)) {
      window["ga-disable-" + GA_ID] = true;
      alert("Your privacy preference could not be saved.");
      return;
    }

    // Reload with the saved consent before GTM initializes.
    location.reload();
  }

  function initUI() {
    const banner = document.createElement("section");

    banner.className = "zc-panel";
    banner.setAttribute("aria-labelledby", "zc-title");

    banner.innerHTML = `
      <h2 id="zc-title">Your Privacy Choices</h2>

      <p>
        We use essential storage to remember your preferences.
        With your permission, we use analytics cookies to
        understand how visitors use our website.
        You can change your preferences at any time.
        Read our <a href="/privacy-policy">Privacy Policy</a>.
      </p>

      <div class="zc-actions">
        <button type="button" id="zc-reject">
          Reject Optional
        </button>

        <button type="button" id="zc-accept">
          Accept Analytics
        </button>
      </div>
    `;

    banner.hidden = choice !== null;

    const settings = document.createElement("button");

    settings.type = "button";
    settings.className = "zc-manage";
    settings.textContent = "Cookie Settings";
    settings.hidden = choice === null;

    banner.querySelector("#zc-accept")
      .addEventListener("click", function () {
        chooseConsent(true);
      });

    banner.querySelector("#zc-reject")
      .addEventListener("click", function () {
        chooseConsent(false);
      });

    function openSettings() {
      banner.hidden = false;
      settings.hidden = true;
      banner.querySelector("#zc-reject").focus();
    }

    settings.addEventListener("click", openSettings);

    window.ZenonConsent = {
      open: openSettings
    };

    function mount() {
      if (!banner.isConnected || !settings.isConnected) {
        document.body.append(banner, settings);
      }
    }

    mount();

    // React rebuilds <body> after a hydration error, which drops our nodes.
    const observer = new MutationObserver(mount);
    observer.observe(document.documentElement, { childList: true });
    observer.observe(document.body, { childList: true });

    // Only trigger GA4 when analytics consent is granted.
    if (choice === true) {
      window.dataLayer.push({
        event: "zenon_analytics_ready"
      });
    }
  }

  window.addEventListener("storage", function (event) {
    if (event.key !== KEY && event.key !== null) return;

    if (readConsent() !== choice) {
      window["ga-disable-" + GA_ID] = true;
      location.reload();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUI, {
      once: true
    });
  } else {
    initUI();
  }

})();
