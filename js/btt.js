/* Keeps the top-left name on #BTT pages in sync with SITE_CONFIG.brand
   (set in js/portfolio-data.js), so you only ever change it in one place. */
(function () {
    'use strict';
    var cfg = window.SITE_CONFIG || {};
    var b = Object.assign({ text: 'Showreel', logo: '', logoHeight: 28, showDot: true }, cfg.brand);
    var fix = function (p) { return /^(https?:)?\/\//.test(p) || p.charAt(0) === '/' ? p : '../' + p; };

    document.querySelectorAll('.pf-brand').forEach(function (brand) {
        brand.textContent = '';
        var word = document.createElement('span');
        word.className = 'brand-word';
        word.textContent = b.text;
        if (b.showDot && !b.logo) {
            var dot = document.createElement('span');
            dot.className = 'dot';
            dot.textContent = '●';
            brand.appendChild(dot);
        }
        brand.appendChild(word);
        if (b.logo) {
            var img = document.createElement('img');
            img.className = 'pf-brand-logo';
            img.alt = b.text;
            img.style.height = (Number(b.logoHeight) || 28) + 'px';
            img.addEventListener('load', function () { brand.textContent = ''; brand.appendChild(img); });
            img.src = fix(b.logo);
        }
    });
})();
