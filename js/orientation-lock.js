/**
 * Orientation Lock Logic
 * Restricts access to specific sections on tablet devices unless in landscape mode.
 */

(function () {
    const TABLET_MIN_WIDTH = 768;
    const TABLET_MAX_WIDTH = 1200;

    // Select targets
    const targets = [
        { id: 'hiero-translator', name: 'Translation Section', icon: '𓏛' },
        { id: 'hero-tablet', name: 'Map Tablet', icon: '𓂀' }
    ];

    function isTablet() {
        const width = window.innerWidth;
        // Check both width and if it's a touch device
        const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        return (width >= TABLET_MIN_WIDTH && width <= TABLET_MAX_WIDTH) || (isTouch && width <= TABLET_MAX_WIDTH);
    }

    function isPortrait() {
        return window.innerHeight > window.innerWidth;
    }

    function updateOrientationLocks() {
        const tablet = isTablet();
        const portrait = isPortrait();

        targets.forEach(target => {
            const el = document.getElementById(target.id);
            if (!el) return;

            // Apply lock if on tablet AND in portrait mode
            if (tablet && portrait) {
                el.classList.add('orientation-locked');
                // Optional: disable interactions inside
                el.style.pointerEvents = 'none';
            } else {
                el.classList.remove('orientation-locked');
                el.style.pointerEvents = 'auto';
            }
        });
    }

    function injectOverlays() {
        targets.forEach(target => {
            const el = document.getElementById(target.id);
            if (!el && target.id !== 'hero-tablet') return; // Table might be inside hero map

            // If hero-tablet, we might need to wait for it or look deeper
            const container = el || document.querySelector('#' + target.id);
            if (!container) return;

            // Check if already injected
            if (container.querySelector('.orientation-lock-overlay')) return;

            const overlay = document.createElement('div');
            overlay.className = 'orientation-lock-overlay';
            overlay.innerHTML = `
                <div class="ol-content">
                    <div class="ol-icon">${target.icon || '𓊹'}</div>
                    <div class="ol-device-animation"></div>
                    <h3 data-t="ol_title">Please Rotate Device</h3>
                    <p data-t="ol_desc">This section is optimized for landscape view on tablets.</p>
                </div>
            `;

            // For sections like hiero-translator, we want it to be relative if not already
            if (getComputedStyle(container).position === 'static') {
                container.style.position = 'relative';
            }

            container.prepend(overlay);
        });

        // Initial check
        updateOrientationLocks();
    }

    // Run on load and resize/orientationchange
    window.addEventListener('load', injectOverlays);
    window.addEventListener('resize', updateOrientationLocks);
    window.addEventListener('orientationchange', updateOrientationLocks);

    // Also run immediately if DOM is ready
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        injectOverlays();
    }

    // Add translations for the lock screen to the global translations object if it exists
    if (window.translations) {
        Object.keys(window.translations).forEach(lang => {
            if (lang === 'ar') {
                window.translations.ar.ol_title = 'يرجى تدوير الجهاز';
                window.translations.ar.ol_desc = 'هذا القسم محسن للعرض بالعرض (Landscape) على الأجهزة اللوحية.';
            } else if (lang === 'en') {
                window.translations.en.ol_title = 'Please Rotate Device';
                window.translations.en.ol_desc = 'This section is optimized for landscape view on tablets.';
            }
        });
    }
})();
