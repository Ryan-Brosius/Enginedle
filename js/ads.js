/* ==========================================================================
   Ads: OFF until Ryan fills in his own AdSense details below.
   - Leave CLIENT empty and nothing loads: no script, no empty boxes, no tracking.
   - Light by design: at most one slot below the board. No popups, no video.
   Setup steps are in README.md ("Turning on ads").
   ========================================================================== */
(() => {
    'use strict';
    const ADS = {
        CLIENT: '',            // e.g. 'ca-pub-XXXXXXXXXXXXXXXX' (from AdSense, once approved)
        SLOTS: {
            belowBoard: ''     // the numeric ad unit ID from AdSense > Ads > By ad unit
        }
    };
    if (!ADS.CLIENT) return;

    // Load AdSense once
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(ADS.CLIENT);
    document.head.appendChild(s);

    document.querySelectorAll('.ad-slot[data-slot-key]').forEach((el) => {
        const slotId = ADS.SLOTS[el.dataset.slotKey];
        if (!slotId) return;
        const ins = document.createElement('ins');
        ins.className = 'adsbygoogle';
        ins.style.display = 'block';
        ins.dataset.adClient = ADS.CLIENT;
        ins.dataset.adSlot = slotId;
        ins.dataset.adFormat = 'horizontal';
        ins.dataset.fullWidthResponsive = 'true';
        el.appendChild(ins);
        el.hidden = false;
        (window.adsbygoogle = window.adsbygoogle || []).push({});
    });
})();
