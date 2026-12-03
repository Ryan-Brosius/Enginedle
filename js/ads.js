/* ==========================================================================
   Ads + anonymous visit count, driven by the shared site config:
   https://ryanbrosius.com/webgames/site-config.js (repo Ryan-Brosius/webgames).
   - Ads stay OFF until adsenseClient and adSlots.belowGame are filled in there.
   - Light by design: at most one slot below the board. No popups, no video.
   - Visit count: one anonymous +1 per browser per day. No personal data.
   ========================================================================== */
(() => {
    'use strict';
    const C = window.SITE_CONFIG || {};

    // ---- anonymous daily visit ----
    try {
        const b = C.statsBackend;
        const day = new Date().toDateString();
        if (b && b.base && localStorage.getItem('kit-visit:enginedle') !== day) {
            localStorage.setItem('kit-visit:enginedle', day);
            const dev = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
            const url = b.type === 'worker'
                ? `${b.base.replace(/\/$/, '')}/hit/enginedle-visits`
                : `${b.base.replace(/\/$/, '')}/hit/${encodeURIComponent(b.namespace + (dev ? '-dev' : ''))}/enginedle-visits`;
            fetch(url, { method: b.type === 'worker' ? 'POST' : 'GET', cache: 'no-store' }).catch(() => {});
        }
    } catch { /* storage off */ }

    // ---- ads ----
    const CLIENT = C.adsenseClient || '';
    const SLOTS = { belowBoard: (C.adSlots || {}).belowGame || '' };
    if (!CLIENT) return;
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(CLIENT);
    document.head.appendChild(s);
    document.querySelectorAll('.ad-slot[data-slot-key]').forEach((el) => {
        const slotId = SLOTS[el.dataset.slotKey];
        if (!slotId) return;
        const ins = document.createElement('ins');
        ins.className = 'adsbygoogle';
        ins.style.display = 'block';
        ins.dataset.adClient = CLIENT;
        ins.dataset.adSlot = slotId;
        ins.dataset.adFormat = 'horizontal';
        ins.dataset.fullWidthResponsive = 'true';
        el.appendChild(ins);
        el.hidden = false;
        (window.adsbygoogle = window.adsbygoogle || []).push({});
    });
})();
