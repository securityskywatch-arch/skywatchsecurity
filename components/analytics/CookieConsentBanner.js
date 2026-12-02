"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "skywatch_cookie_consent";
const OPEN_SETTINGS_EVENT = "skywatch:open-cookie-settings";

function updateGoogleConsent(granted) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
}

function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved !== "granted" && saved !== "denied") {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpenSettings = () => setVisible(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
    return () => {
      window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
    };
  }, []);

  const handleChoice = (choice) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      /* ignore storage access errors */
    }
    updateGoogleConsent(choice === "granted");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-24 left-4 right-4 z-[90] rounded-2xl border border-sage/45 bg-secondary/95 p-4 text-base shadow-xl backdrop-blur-md dark:border-sage/35 dark:bg-[#141414]/95 dark:text-secondary sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md sm:p-5"
    >
      <p className="text-sm font-semibold text-base dark:text-secondary">
        Analytics &amp; Cookie Preferences
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-base/80 dark:text-sage">
        We use optional Google Analytics cookies to understand site visits and improve our pages.
        Analytics stays off unless you accept. Read our{" "}
        <Link
          href="/about/policies/cookie-policy"
          className="font-semibold text-[#5c3d06] underline underline-offset-2 hover:text-[#3d2904] dark:text-accent"
        >
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice("granted")}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-4 py-2 text-xs font-bold text-[#141414] transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5C3D06] dark:focus-visible:ring-accent"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => handleChoice("denied")}
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-sage/50 px-4 py-2 text-xs font-semibold text-base transition hover:border-primary dark:border-sage/40 dark:text-secondary dark:hover:border-accent"
        >
          Decline
        </button>
      </div>
    </aside>
  );
}

function CookiePreferencesButton({ className = "" }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
      className={className}
    >
      Cookie preferences
    </button>
  );
}

export { CookieConsentBanner, CookiePreferencesButton };
