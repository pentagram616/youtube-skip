(() => {
  'use strict';

  const SKIP_BUTTON_SELECTORS = [
    '.ytp-ad-skip-button',
    '.ytp-skip-ad-button',
    '.ytp-ad-skip-button-modern',
    '.ytp-ad-skip-button-container button',
    'button.ytp-ad-skip-button-modern'
  ];

  const OVERLAY_CLOSE_SELECTORS = [
    '.ytp-ad-overlay-close-button',
    '.ytp-ad-overlay-close-container button'
  ];

  const AD_PLAYER_SELECTOR = '.html5-video-player.ad-showing';

  function clickIfPresent(selectors) {
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      if (el) {
        el.click();
        return true;
      }
    }
    return false;
  }

  function fastForwardUnskippableAd() {
    const adPlayer = document.querySelector(AD_PLAYER_SELECTOR);
    if (!adPlayer) return false;
    const video = adPlayer.querySelector('video');
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      try {
        video.currentTime = video.duration;
        return true;
      } catch (_) {
        // DOM may be in a transient state — safe to ignore.
      }
    }
    return false;
  }

  function tick() {
    if (clickIfPresent(SKIP_BUTTON_SELECTORS)) return;
    if (fastForwardUnskippableAd()) return;
    clickIfPresent(OVERLAY_CLOSE_SELECTORS);
  }

  const observer = new MutationObserver(tick);
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true
  });

  tick();

  document.addEventListener('loadstart', tick, true);
})();
