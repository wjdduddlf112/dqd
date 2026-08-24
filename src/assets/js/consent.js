function hasAnalyticsConsent() {
  return localStorage.getItem("van-analytics-consent") === "accepted";
}

(function () {
  const banner = document.querySelector("[data-consent-banner]");
  const saved = localStorage.getItem("van-analytics-consent");

  if (banner && !saved) {
    banner.hidden = false;
  }

  document.querySelector("[data-consent-accept]")?.addEventListener("click", () => {
    localStorage.setItem("van-analytics-consent", "accepted");
    if (banner) banner.hidden = true;
    if (hasAnalyticsConsent()) {
      /* 여기에 분석 스크립트 로드 */
    }
  });

  document.querySelector("[data-consent-decline]")?.addEventListener("click", () => {
    localStorage.setItem("van-analytics-consent", "declined");
    if (banner) banner.hidden = true;
  });

  if (hasAnalyticsConsent()) {
    /* 여기에 분석 스크립트 로드 */
  }
})();
