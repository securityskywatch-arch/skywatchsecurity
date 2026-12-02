import Script from "next/script";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-N9C73GXZ";

function GoogleTag() {
  if (!GTM_ID) return null;

  const initScript = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag = window.gtag || gtag;
    var savedConsent = "denied";
    try {
      if (window.localStorage.getItem("skywatch_cookie_consent") === "granted") {
        savedConsent = "granted";
      }
    } catch (e) {}
    gtag("consent", "default", {
      analytics_storage: savedConsent,
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      wait_for_update: 500
    });
    gtag("js", new Date());
  `;

  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {initScript}
      </Script>
      <Script
        id="google-tag-gtm"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}

export { GoogleTag };
