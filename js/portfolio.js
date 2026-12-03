/**
 * PORTFOLIO HOMEPAGE
 * Renders the About banner and video rows from js/portfolio-data.js.
 * Section order/composition is entirely controlled by
 * window.PORTFOLIO_SECTIONS — this file just reads it.
 */
(function () {
    'use strict';

    const videos = Array.isArray(window.PORTFOLIO_VIDEOS) ? window.PORTFOLIO_VIDEOS : [];
    const sections = Array.isArray(window.PORTFOLIO_SECTIONS) ? window.PORTFOLIO_SECTIONS : [];
    const aboutInfo = window.ABOUT_INFO || {};
    const aboutImages = Array.isArray(window.ABOUT_IMAGES) ? window.ABOUT_IMAGES : [];
    const aboutInterval = Number(window.ABOUT_IMAGE_INTERVAL) || 5500;

    // Optional site-wide settings (see js/portfolio-data.js). Every field has a default.
    const siteConfig = window.SITE_CONFIG || {};
    const brandConfig = Object.assign({ text: 'Showreel', logo: '', logoHeight: 28, showDot: true }, siteConfig.brand);
    // Contact page switch: set SITE_CONFIG.contact.enabled to false to hide every Contact link/button.
    const contactOn = !(siteConfig.contact && siteConfig.contact.enabled === false);
    const isContactLink = (item) => /(^|\/)contact\.html(\?|#|$)/i.test(item.href || '') || item.contact === true;
    const navConfig = (Array.isArray(siteConfig.nav) ? siteConfig.nav : [
        { label: 'Home', href: '#' },
        { label: 'Work', href: '#pf-rows' },
        { label: 'Contact', href: 'contact.html' }
    ]).filter((item) => contactOn || !isContactLink(item));
    const footerConfig = Object.assign({
        title: brandConfig.text,
        text: 'Video editing portfolio. Built to browse, not to buffer.',
        social: []
    }, siteConfig.footer);
    // TikTok embeds: SITE_CONFIG.player.tiktokAutoplay = false makes viewers press play themselves.
    const tiktokAutoplay = !(siteConfig.player && siteConfig.player.tiktokAutoplay === false);
    // Top banner background: scrolling, blurred thumbnails (mode "thumbnails")
    // or the old crossfading photos from ABOUT_IMAGES (mode "images").
    const bgConfig = Object.assign({ mode: 'thumbnails', blur: 10, rows: 1, secondsPerImage: 9 }, window.ABOUT_BACKGROUND);

    const el = {
        nav: document.getElementById('pf-nav'),
        menuBtn: document.getElementById('pf-menu-btn'),
        sidebar: document.getElementById('pf-sidebar'),
        sidebarOverlay: document.getElementById('pf-sidebar-overlay'),
        sidebarClose: document.getElementById('pf-sidebar-close'),
        search: document.getElementById('pf-search-input'),
        jumpNav: document.getElementById('pf-jump-nav'),
        rowsContainer: document.getElementById('pf-rows'),
        aboutBg: document.getElementById('pf-about-bg'),
        aboutName: document.getElementById('pf-about-name'),
        aboutTagline: document.getElementById('pf-about-tagline'),
        aboutBio: document.getElementById('pf-about-bio'),
        aboutWorkBtn: document.getElementById('pf-about-work-btn'),
        aboutContactBtn: document.getElementById('pf-about-contact-btn'),
        modal: document.getElementById('pf-modal'),
        modalMedia: document.getElementById('pf-modal-media'),
        modalTitle: document.getElementById('pf-modal-title'),
        modalDesc: document.getElementById('pf-modal-desc'),
        modalMeta: document.getElementById('pf-modal-meta'),
        modalClose: document.getElementById('pf-modal-close')
    };

    /* ---------------- View count formatting ---------------- */
    function formatViews(n) {
        if (typeof n !== 'number') return null;
        if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + 'M views';
        if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K views';
        return n + ' views';
    }

    /* ---------------- Brand, nav links, footer (from SITE_CONFIG) ---------------- */
    function renderBrand() {
        document.querySelectorAll('.pf-brand').forEach((brand) => {
            brand.textContent = '';
            if (brandConfig.logo) {
                const img = document.createElement('img');
                img.className = 'pf-brand-logo';
                img.alt = brandConfig.text;
                img.style.height = (Number(brandConfig.logoHeight) || 28) + 'px';
                // Only swap the text for the logo once the logo has actually loaded.
                const fallback = document.createElement('span');
                fallback.className = 'brand-word';
                fallback.textContent = brandConfig.text;
                brand.appendChild(fallback);
                img.addEventListener('load', () => { brand.textContent = ''; brand.appendChild(img); });
                img.src = brandConfig.logo;
                return;
            }
            if (brandConfig.showDot) {
                const dot = document.createElement('span');
                dot.className = 'dot';
                dot.textContent = '\u25CF';
                brand.appendChild(dot);
            }
            const word = document.createElement('span');
            word.className = 'brand-word';
            word.textContent = brandConfig.text;
            brand.appendChild(word);
        });
        if (brandConfig.text) document.title = `${brandConfig.text} \u2014 Video Editing Portfolio`;
    }

    function renderNavLinks() {
        const targets = [document.querySelector('.pf-links'), document.querySelector('.pf-sidebar nav')];
        targets.forEach((nav) => {
            if (!nav) return;
            nav.textContent = '';
            navConfig.forEach((item, i) => {
                const a = document.createElement('a');
                a.textContent = item.label;
                a.href = item.href || '#';
                if (i === 0) a.className = 'active';
                nav.appendChild(a);
            });
        });
    }

    function renderFooter() {
        const footer = document.querySelector('.pf-footer');
        if (!footer) return;
        footer.textContent = '';

        const left = document.createElement('div');
        if (footerConfig.title) {
            const strong = document.createElement('strong');
            strong.textContent = footerConfig.title;
            left.appendChild(strong);
        }
        if (footerConfig.text) {
            const p = document.createElement('p');
            p.textContent = footerConfig.text;
            left.appendChild(p);
        }
        footer.appendChild(left);

        // Social icons only appear if you list some in SITE_CONFIG.footer.social
        if (Array.isArray(footerConfig.social) && footerConfig.social.length) {
            const social = document.createElement('div');
            social.className = 'pf-footer-social';
            footerConfig.social.forEach((item) => {
                const a = document.createElement('a');
                a.href = item.href || '#';
                a.setAttribute('aria-label', item.label || '');
                a.innerHTML = `<i class="${item.icon || 'fas fa-link'}"></i>`;
                social.appendChild(a);
            });
            footer.appendChild(social);
        }
    }

    /* ---------------- About banner ---------------- */
    function renderAbout() {
        if (el.aboutName) el.aboutName.textContent = aboutInfo.name || '';
        if (el.aboutTagline) el.aboutTagline.textContent = aboutInfo.tagline || '';
        if (el.aboutBio) el.aboutBio.textContent = aboutInfo.bio || '';
        if (el.aboutWorkBtn) { el.aboutWorkBtn.remove(); el.aboutWorkBtn = null; } // "See my work" button removed
        if (el.aboutContactBtn && !contactOn) { el.aboutContactBtn.remove(); el.aboutContactBtn = null; }
        const actions = document.querySelector('.pf-about-actions');
        if (actions && !actions.children.length) actions.remove();
        if (el.aboutContactBtn) {
            el.aboutContactBtn.textContent = aboutInfo.ctaContactLabel || 'Contact';
            if (aboutInfo.ctaContactHref) el.aboutContactBtn.href = aboutInfo.ctaContactHref;
        }
        startAboutBackground();
    }

    /* Thumbnails to use in the scrolling background: image thumbnails only
       (not video-frame ones), landscape ones preferred, duplicates removed. */
    function backgroundThumbs() {
        const isImage = (t) => t && !/\.(mp4|webm|mov|m4v)([?#]|$)/i.test(t);
        let list = videos.filter((v) => isImage(v.thumbnail));
        const wide = list.filter((v) => v.orientation !== '9:16');
        if (wide.length >= 4) list = wide;
        return [...new Set(list.map((v) => v.thumbnail))];
    }

    function shuffle(items) {
        const a = items.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function startAboutBackground() {
        if (!el.aboutBg) return;
        const thumbs = bgConfig.mode === 'images' ? [] : backgroundThumbs();
        if (thumbs.length >= 3) startThumbnailMarquee(thumbs);
        else startAboutCarousel(); // fewer than 3 thumbnails (or mode "images")
    }

    /* Rows of thumbnails drifting sideways, shuffled differently on every page
       load, blurred. Each row is two identical copies of its strip so the CSS
       animation (slide by exactly half the track) loops seamlessly. */
    function startThumbnailMarquee(thumbs) {
        const rows = Math.min(3, Math.max(1, Math.round(Number(bgConfig.rows)) || 1));
        const perImage = Number(bgConfig.secondsPerImage) > 0 ? Number(bgConfig.secondsPerImage) : 9;
        const blur = Number(bgConfig.blur) >= 0 ? Number(bgConfig.blur) : 10;

        el.aboutBg.innerHTML = '';
        const wrap = document.createElement('div');
        wrap.className = 'pf-about-marquee';
        wrap.style.setProperty('--about-blur', blur + 'px');

        for (let r = 0; r < rows; r++) {
            const order = shuffle(thumbs).slice(0, 8); // a blurred background doesn't need every thumbnail downloaded
            const count = Math.max(order.length, 12); // long enough to fill very wide screens
            const strip = Array.from({ length: count }, (_, i) => order[i % order.length]);

            const row = document.createElement('div');
            row.className = 'pf-marquee-row';
            const track = document.createElement('div');
            track.className = 'pf-marquee-track' + (r % 2 ? ' reverse' : '');
            track.style.setProperty('--marquee-dur', (count * perImage) + 's');

            [0, 1].forEach(() => strip.forEach((src) => {
                const img = document.createElement('img');
                img.src = src;
                img.alt = '';
                img.decoding = 'async';
                img.fetchPriority = 'low'; // the cards you click on matter more than the background
                img.draggable = false;
                track.appendChild(img);
            }));
            row.appendChild(track);
            wrap.appendChild(row);
        }
        el.aboutBg.appendChild(wrap);
    }

    function startAboutCarousel() {
        if (!el.aboutBg || !aboutImages.length) return;
        el.aboutBg.innerHTML = '';

        const layers = aboutImages.map((src, i) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = '';
            img.loading = i === 0 ? 'eager' : 'lazy';
            img.className = 'pf-about-layer' + (i === 0 ? ' active' : '');
            el.aboutBg.appendChild(img);
            return img;
        });

        if (layers.length < 2) return;

        let current = 0;
        setInterval(() => {
            const next = (current + 1) % layers.length;
            layers[current].classList.remove('active');
            layers[next].classList.add('active');
            current = next;
        }, aboutInterval);
    }

    /* ---------------- Cards ---------------- */
    /* A video with no `source` (or source type "image") is a thumbnail-only
       item: clicking it opens the thumbnail large instead of a player. */
    function isImageItem(video) {
        return !video.source || video.source.type === 'image';
    }

    /* Card picture. `thumbnail` is normally an image. It can also be a video
       file (.mp4/.webm/.mov): the browser then shows a frame from it, by default
       the first, or the moment set with `thumbnailTime` (seconds). If a video
       has no `thumbnail` at all but plays from an mp4, that mp4's frame is used. */
    let eagerCards = 6; // the first few cards on the page load straight away, the rest lazily
    function thumbMarkup(video) {
        let t = video.thumbnail;
        if (!t && video.source && video.source.type === 'mp4') t = video.source.src;
        if (!t) return '';
        if (/\.(mp4|webm|mov|m4v)([?#]|$)/i.test(t)) {
            const at = Number(video.thumbnailTime) > 0 ? Number(video.thumbnailTime) : 0.1;
            return `<video src="${t}#t=${at}" preload="metadata" muted playsinline tabindex="-1" aria-hidden="true"></video>`;
        }
        const eager = eagerCards-- > 0;
        return `<img src="${t}" alt="" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" draggable="false">`;
    }

    function cardTemplate(video, list) {
        // A <div role="button"> rather than a <button>, because the card can
        // contain a real #BTT link and links can't be nested inside buttons.
        const card = document.createElement('div');
        card.setAttribute('role', 'button');
        card.tabIndex = 0;
        card.className = 'pf-card' + (isImageItem(video) ? ' pf-card-image' : '');
        card.dataset.orientation = video.orientation === '9:16' ? '9:16' : '16:9';
        card.setAttribute('aria-label', `${isImageItem(video) ? 'View' : 'Play'} ${video.title}`);

        const viewsText = formatViews(video.views);
        const icon = isImageItem(video) ? 'fa-expand' : 'fa-play';

        card.innerHTML = `
            <div class="pf-card-media">
                ${thumbMarkup(video)}
                <div class="pf-card-play"><i class="fas ${icon}"></i></div>
                ${video.duration ? `<span class="pf-card-duration">${video.duration}</span>` : ''}
            </div>
            <div class="pf-card-body">
                <div class="pf-card-title">${video.title}</div>
                <div class="pf-card-meta">
                    ${viewsText ? `<span class="pf-views"><i class="fas fa-eye"></i> ${viewsText}</span>` : ''}
                    ${video.btt ? `<a class="pf-btt" href="${video.btt}" draggable="false">#BTT</a>` : ''}
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if (e.target.closest('.pf-btt')) return; // let the #BTT link navigate
            openModal(video, list);
        });
        card.addEventListener('keydown', (e) => {
            if (e.target !== card) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(video, list);
            }
        });
        return card;
    }

    /* Shows an image in place of a text label. If the image file is missing
       or the path is wrong, it quietly falls back to the plain text name. */
    function applyLogo(target, logo, title, imgClass, scale) {
        target.textContent = title;
        if (!logo) return;
        const img = document.createElement('img');
        img.className = imgClass;
        img.alt = title;
        img.draggable = false;
        if (Number(scale) > 0) img.style.setProperty('--logo-scale', Number(scale));
        img.addEventListener('load', () => {
            target.textContent = '';
            target.appendChild(img);
        });
        img.src = logo; // (only swapped in once it has actually loaded)
    }

    function buildRow(title, list, anchorId, logo, logoScale) {
        if (!list.length) return null;

        const section = document.createElement('section');
        section.className = 'pf-row-section';
        if (anchorId) section.id = anchorId;

        section.innerHTML = `
            <div class="pf-row-header">
                <h2 class="pf-row-title">${title}</h2>
                <span class="pf-row-count">${list.length} ${list.every(isImageItem) ? 'thumbnail' : 'video'}${list.length === 1 ? '' : 's'}</span>
            </div>
            <div class="pf-row-wrap">
                <button class="pf-row-arrow prev" aria-label="Scroll ${title} left"><i class="fas fa-chevron-left"></i></button>
                <div class="pf-row"></div>
                <button class="pf-row-arrow next" aria-label="Scroll ${title} right"><i class="fas fa-chevron-right"></i></button>
            </div>
        `;

        if (logo) applyLogo(section.querySelector('.pf-row-title'), logo, title, 'pf-row-logo', logoScale);

        const row = section.querySelector('.pf-row');
        list.forEach((video) => row.appendChild(cardTemplate(video, list)));

        section.querySelector('.prev').addEventListener('click', () => scrollRow(row, -1));
        section.querySelector('.next').addEventListener('click', () => scrollRow(row, 1));

        enableDragScroll(row);

        // Hide an arrow when there is nothing to scroll to in that direction.
        // (An invisible arrow still blocks clicks on the card edge beneath it.)
        const prevBtn = section.querySelector('.prev');
        const nextBtn = section.querySelector('.next');
        function updateArrows() {
            const max = row.scrollWidth - row.clientWidth;
            prevBtn.classList.toggle('is-hidden', row.scrollLeft <= 4);
            nextBtn.classList.toggle('is-hidden', row.scrollLeft >= max - 4);
        }
        row.addEventListener('scroll', updateArrows, { passive: true });
        if (window.ResizeObserver) new ResizeObserver(updateArrows).observe(row);
        else requestAnimationFrame(updateArrows);

        return section;
    }

    function scrollRow(row, direction) {
        const amount = Math.max(row.clientWidth * 0.85, 300) * direction;
        row.scrollBy({ left: amount, behavior: 'smooth' });
    }

    /* Touch already scrolls naturally via overflow-x + -webkit-overflow-
       scrolling: touch in the CSS — this only adds click-and-drag for
       mouse/trackpad users, and stops a real drag from also firing a
       card's click (which would pop the player open mid-drag). */
    function enableDragScroll(row) {
        let dragging = false;
        let moved = false;
        let startX = 0;
        let startScroll = 0;

        row.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'mouse') return; // let touch use native scrolling
            dragging = true;
            moved = false;
            startX = e.clientX;
            startScroll = row.scrollLeft;
            row.classList.add('dragging');
        });

        row.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dx = e.clientX - startX;
            if (Math.abs(dx) > 4) moved = true;
            row.scrollLeft = startScroll - dx;
        });

        function stopDrag() {
            dragging = false;
            row.classList.remove('dragging');
        }
        row.addEventListener('pointerup', stopDrag);
        row.addEventListener('pointerleave', stopDrag);
        row.addEventListener('pointercancel', stopDrag);

        // Swallow the click that follows a real drag so cards don't
        // pop the player open right after the user releases the mouse.
        row.addEventListener('click', (e) => {
            if (moved) {
                e.stopPropagation();
                e.preventDefault();
                moved = false;
            }
        }, true);
    }

    /* ---------------- Rows: normal (by section) or search results ---------------- */
    function renderSectionRows() {
        el.rowsContainer.innerHTML = '';
        sections.forEach((section) => {
            const list = videos.filter((v) => section.categories.includes(v.category));
            const rowEl = buildRow(section.title, list, `section-${section.id}`, section.logo, (section.logoScale ?? section.logoscale));
            if (rowEl) el.rowsContainer.appendChild(rowEl);
        });

        if (!el.rowsContainer.children.length) {
            el.rowsContainer.innerHTML = '<p class="pf-empty">No videos yet — add some in js/portfolio-data.js.</p>';
        }
    }

    function renderSearchResults(query) {
        el.rowsContainer.innerHTML = '';
        const matches = videos.filter((v) => v.title.toLowerCase().includes(query));
        const rowEl = buildRow(`Results for "${query}"`, matches);
        if (rowEl) {
            el.rowsContainer.appendChild(rowEl);
        } else {
            el.rowsContainer.innerHTML = '<p class="pf-empty">No videos match that search yet — try another term.</p>';
        }
    }

    /* ---------------- Jump nav (section pills) ---------------- */
    function renderJumpNav() {
        if (!el.jumpNav) return;
        el.jumpNav.innerHTML = '';
        sections.forEach((section) => {
            const hasVideos = videos.some((v) => section.categories.includes(v.category));
            if (!hasVideos) return;
            const link = document.createElement('a');
            link.className = 'pf-filter-pill';
            link.href = `#section-${section.id}`;
        if (section.pillText) {
        link.textContent = section.title;
        if (section.pillColor) link.style.color = section.pillColor;
        } else {
        applyLogo(link, section.logo, section.title, 'pf-pill-logo', (section.logoScale ?? section.logoscale));
        }
            el.jumpNav.appendChild(link);
        });
    }

    /* ---------------- Modal player ---------------- */
    function sourceMarkup(video) {
        const src = video.source || {};
        if (isImageItem(video)) {
            // Optional higher-res file via source: { type: "image", src: "..." },
            // otherwise just show the card's own thumbnail larger.
            const url = src.src || video.thumbnail;
            return `<img src="${url}" alt="${video.title}">`;
        }
        if (src.type === 'youtube' && src.id) {
            // (your YouTube embed fix, kept: encoded id + referrerpolicy)
            return `<iframe
                src="https://www.youtube.com/embed/${encodeURIComponent(src.id)}?autoplay=1&rel=0"
                title="${video.title}"
                width="100%"
                height="100%"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="autoplay; encrypted-media; picture-in-picture; web-share"
                allowfullscreen></iframe>`;
        }
        if (src.type === 'vimeo' && src.id) {
            return `<iframe src="https://player.vimeo.com/video/${src.id}?autoplay=1" title="${video.title}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
        }
        if (src.type === 'tiktok' && src.id) {
            // TikTok's Embed Player (player/v1): just the video on black, no white card.
            return `<iframe src="https://www.tiktok.com/player/v1/${encodeURIComponent(src.id)}?autoplay=${tiktokAutoplay ? 1 : 0}&rel=0&description=0&music_info=0" title="${video.title}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;
        }
        if (src.type === 'mp4' && src.src) {
            return `<video src="${src.src}" controls autoplay playsinline></video>`;
        }
        return `<div class="pf-empty" style="padding:2rem;">No playable source set for this video yet.</div>`;
    }

    let modalList = [];
    let modalIndex = -1;

    /* Preload the neighbouring items' pictures so stepping through feels instant. */
    function preloadNeighbours() {
        [modalIndex - 1, modalIndex + 1].forEach((i) => {
            const v = modalList[i];
            if (!v) return;
            const url = isImageItem(v) ? ((v.source && v.source.src) || v.thumbnail) : v.thumbnail;
            if (url && !/\.(mp4|webm|mov|m4v)([?#]|$)/i.test(url)) new Image().src = url;
        });
    }

    function updateModalNav() {
        const many = modalList.length > 1;
        const prev = el.modal.querySelector('.pf-modal-nav.prev');
        const next = el.modal.querySelector('.pf-modal-nav.next');
        const count = el.modal.querySelector('.pf-modal-count');
        if (prev) prev.hidden = !many || modalIndex <= 0;
        if (next) next.hidden = !many || modalIndex >= modalList.length - 1;
        if (count) {
            count.hidden = !many;
            count.textContent = many ? `${modalIndex + 1} / ${modalList.length}` : '';
        }
    }

    function stepModal(direction) {
        const i = modalIndex + direction;
        if (i < 0 || i >= modalList.length) return;
        openModal(modalList[i], modalList);
    }

    /* TikTok's player often starts muted (browsers only allow sound-on autoplay in
       a frame under strict conditions). The player accepts commands from this page,
       so once it reports ready we ask it to unmute. The browser can still refuse;
       in that case the viewer just uses the volume control. */
    let stopTikTokWatch = null;
    function watchTikTokPlayer() {
        if (stopTikTokWatch) { stopTikTokWatch(); stopTikTokWatch = null; }
        const frame = el.modalMedia.querySelector('iframe[src*="tiktok.com/player"]');
        if (!frame || !tiktokAutoplay) return;
        const unmute = () => {
            try { frame.contentWindow.postMessage({ type: 'unMute', value: '', 'x-tiktok-player': true }, '*'); } catch (err) { /* player gone */ }
        };
        const onMessage = (e) => {
            if (e.source !== frame.contentWindow) return;
            let d = e.data;
            if (typeof d === 'string') { try { d = JSON.parse(d); } catch (err) { return; } }
            if (d && (d.type === 'onPlayerReady' || d.event === 'onPlayerReady')) unmute();
        };
        window.addEventListener('message', onMessage);
        const timers = [1500, 3000].map((ms) => setTimeout(unmute, ms)); // in case the ready message is missed
        stopTikTokWatch = () => { window.removeEventListener('message', onMessage); timers.forEach(clearTimeout); };
    }

    function openModal(video, list) {
        if (!el.modal) return;
        modalList = Array.isArray(list) && list.length ? list : [video];
        modalIndex = Math.max(0, modalList.indexOf(video));
        const alreadyOpen = el.modal.classList.contains('open');
        el.modal.classList.toggle('pf-modal-vertical', video.orientation === '9:16');
        el.modal.classList.toggle('pf-modal-image', isImageItem(video));
        el.modalMedia.innerHTML = sourceMarkup(video);
        watchTikTokPlayer();
        el.modalTitle.textContent = video.title;
        el.modalDesc.textContent = video.description || '';

        const viewsText = formatViews(video.views);
        el.modalMeta.innerHTML = [
            video.category ? `<span class="pf-tag">${video.category}</span>` : '',
            video.duration ? `<span class="pf-tag">${video.duration}</span>` : '',
            viewsText ? `<span class="pf-tag"><i class="fas fa-eye"></i> ${viewsText}</span>` : '',
            video.btt ? `<a class="pf-tag pf-btt" href="${video.btt}">#BTT &middot; Behind the Thumbnail</a>` : ''
        ].join('');

        el.modal.classList.add('open');
        document.body.style.overflow = 'hidden';
        updateModalNav();
        preloadNeighbours();
        if (!alreadyOpen) el.modalClose.focus();
    }

    function closeModal() {
        if (!el.modal) return;
        el.modal.classList.remove('open');
        if (stopTikTokWatch) { stopTikTokWatch(); stopTikTokWatch = null; }
        el.modalMedia.innerHTML = '';
        document.body.style.overflow = '';
    }

    /* ---------------- Nav / sidebar ---------------- */
    function onScroll() {
        if (!el.nav) return;
        el.nav.classList.toggle('scrolled', window.scrollY > 12);
    }

    function openSidebar() {
        el.sidebar?.classList.add('open');
        el.sidebarOverlay?.classList.add('visible');
    }

    function closeSidebar() {
        el.sidebar?.classList.remove('open');
        el.sidebarOverlay?.classList.remove('visible');
    }

    /* ---------------- Wire up ---------------- */
    function bindEvents() {
        window.addEventListener('scroll', onScroll, { passive: true });

        el.menuBtn?.addEventListener('click', openSidebar);
        el.sidebarClose?.addEventListener('click', closeSidebar);
        el.sidebarOverlay?.addEventListener('click', closeSidebar);

        el.search?.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (query) {
                renderSearchResults(query);
            } else {
                renderSectionRows();
            }
        });

        el.aboutWorkBtn?.addEventListener('click', () => {
            el.rowsContainer?.scrollIntoView({ behavior: 'smooth' });
        });

        el.modalClose?.addEventListener('click', closeModal);
        el.modal?.addEventListener('click', (e) => {
            if (e.target === el.modal) closeModal();
        });

        if (el.modal) {
            el.modal.insertAdjacentHTML('beforeend', `
                <button type="button" class="pf-modal-nav prev" aria-label="Previous" hidden><i class="fas fa-chevron-left"></i></button>
                <button type="button" class="pf-modal-nav next" aria-label="Next" hidden><i class="fas fa-chevron-right"></i></button>
                <div class="pf-modal-count" aria-live="polite" hidden></div>`);
            el.modal.querySelector('.pf-modal-nav.prev').addEventListener('click', () => stepModal(-1));
            el.modal.querySelector('.pf-modal-nav.next').addEventListener('click', () => stepModal(1));

            // Swipe left / right on touch screens (works on the picture and the text under it)
            let sx = 0, sy = 0;
            el.modal.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
            el.modal.addEventListener('touchend', (e) => {
                const dx = e.changedTouches[0].clientX - sx;
                const dy = e.changedTouches[0].clientY - sy;
                if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) stepModal(dx < 0 ? 1 : -1);
            }, { passive: true });
        }

        document.addEventListener('keydown', (e) => {
            if (!el.modal?.classList.contains('open')) return;
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'ArrowRight') stepModal(1);
            else if (e.key === 'ArrowLeft') stepModal(-1);
        });
    }

    /* ---------------- Live view counts (optional) ----------------
       A scheduled GitHub Action writes data/views.json (see README-VIEWS.md).
       If the file loads, its numbers replace the manual "views" in portfolio-data.js.
       If it is missing or fails, the manual numbers are used. Nothing breaks. */
    function loadLiveViews() {
        const lv = siteConfig.liveViews;
        if (!lv || !lv.enabled || !window.fetch) return Promise.resolve();
        const timeout = new Promise((resolve) => setTimeout(resolve, 1000));
        const request = fetch(lv.file || 'data/views.json', { cache: 'no-cache' })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                if (!data) return;
                videos.forEach((v) => {
                    const src = v.source || {};
                    const n = data[src.type] && data[src.type][src.id];
                    if (typeof n === 'number' && isFinite(n) && n >= 0) v.views = n;
                });
            })
            .catch(() => {});
        return Promise.race([request, timeout]);
    }

    function init() {
        renderBrand();
        renderNavLinks();
        renderFooter();
        renderAbout();
        renderJumpNav();
        bindEvents();
        loadLiveViews().then(renderSectionRows);
    }

    document.addEventListener('DOMContentLoaded', init);
})();
