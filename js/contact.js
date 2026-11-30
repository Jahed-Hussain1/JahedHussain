/* Contact page logic. Settings live in js/portfolio-data.js under SITE_CONFIG.contact.
   The page has no email address in it anywhere: the message goes to a form service
   (Web3Forms or Formspree), which forwards it to your inbox. */
(function () {
    'use strict';

    var site = window.SITE_CONFIG || {};
    var cfg = Object.assign({
        provider: 'web3forms',          // 'web3forms' or 'formspree'
        accessKey: '',                  // Web3Forms access key
        formspreeEndpoint: '',          // e.g. https://formspree.io/f/abcdwxyz
        title: "Let's work together",
        intro: "Tell me about your project and I'll get back to you.",
        topics: ['Video editing', 'Thumbnail design', 'Collaboration', 'Something else'],
        successMessage: "Thanks for getting in touch. I'll reply as soon as I can.",
        links: []
    }, site.contact);

    var $ = function (id) { return document.getElementById(id); };
    var form = $('contact-form');
    if (!form) return;

    /* ---------- Brand, titles, footer ---------- */
    var brandCfg = Object.assign({ text: 'Showreel', logo: '', logoHeight: 28, showDot: true }, site.brand);
    document.querySelectorAll('.pf-brand').forEach(function (brand) {
        brand.textContent = '';
        if (brandCfg.showDot && !brandCfg.logo) {
            var dot = document.createElement('span'); dot.className = 'dot'; dot.textContent = '●';
            brand.appendChild(dot);
        }
        var word = document.createElement('span'); word.className = 'brand-word'; word.textContent = brandCfg.text;
        brand.appendChild(word);
        if (brandCfg.logo) {
            var img = document.createElement('img');
            img.className = 'pf-brand-logo'; img.alt = brandCfg.text;
            img.style.height = (Number(brandCfg.logoHeight) || 28) + 'px';
            img.addEventListener('load', function () { brand.textContent = ''; brand.appendChild(img); });
            img.src = brandCfg.logo;
        }
    });
    document.title = 'Contact | ' + brandCfg.text;
    $('contact-title').textContent = cfg.title;
    $('contact-intro').textContent = cfg.intro;
    $('contact-done-text').textContent = cfg.successMessage;

    var footer = document.querySelector('.pf-footer');
    var f = site.footer || {};
    if (footer) {
        var left = document.createElement('div');
        if (f.title) { var s = document.createElement('strong'); s.textContent = f.title; left.appendChild(s); }
        if (f.text) { var p = document.createElement('p'); p.textContent = f.text; left.appendChild(p); }
        footer.appendChild(left);
        if (Array.isArray(f.social) && f.social.length) {
            var soc = document.createElement('div'); soc.className = 'pf-footer-social';
            f.social.forEach(function (it) {
                var a = document.createElement('a'); a.href = it.href || '#'; a.setAttribute('aria-label', it.label || '');
                a.innerHTML = '<i class="' + (it.icon || 'fas fa-link') + '"></i>';
                soc.appendChild(a);
            });
            footer.appendChild(soc);
        }
    }

    /* Optional extra links under the form (SITE_CONFIG.contact.links) */
    var linksBox = $('contact-links');
    (cfg.links || []).forEach(function (it) {
        var a = document.createElement('a');
        a.href = it.href || '#'; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', it.label || '');
        a.innerHTML = '<i class="' + (it.icon || 'fas fa-link') + '"></i>';
        linksBox.appendChild(a);
    });

    /* Contact switched off in SITE_CONFIG.contact.enabled: show a polite message instead of the form */
    if (cfg.enabled === false) {
        document.querySelector('.contact-card').innerHTML =
            '<p class="contact-status">The contact form isn\'t available right now. Please check back soon.</p>';
        $('contact-intro').hidden = true;
        document.querySelector('.contact-privacy').hidden = true;
        return;
    }

    /* Topic dropdown */
    var topicSel = $('cf-topic');
    (cfg.topics || []).forEach(function (t) {
        var o = document.createElement('option'); o.value = t; o.textContent = t; topicSel.appendChild(o);
    });

    /* ---------- Which service are we sending to? ---------- */
    var provider = String(cfg.provider || '').toLowerCase();
    var endpoint = '';
    if (provider === 'formspree') endpoint = cfg.formspreeEndpoint || '';
    else if (cfg.accessKey) endpoint = 'https://api.web3forms.com/submit';
    var configured = !!endpoint;

    var submitBtn = $('cf-submit');
    var statusEl = $('cf-status');
    var isLocal = /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname) || location.protocol === 'file:';

    if (!configured) {
        if (isLocal) {
            var box = $('contact-setup');
            box.hidden = false;
            box.innerHTML = '<strong>Form not connected yet.</strong> Add your key in <code>js/portfolio-data.js</code> under ' +
                '<code>SITE_CONFIG.contact</code> (only you see this note while testing on your own computer).';
        } else {
            submitBtn.disabled = true;
            statusEl.textContent = 'The contact form is temporarily unavailable. Please check back soon.';
            statusEl.className = 'contact-status is-error';
        }
    }

    /* ---------- Helpers ---------- */
    var COOLDOWN_MS = 60 * 1000;
    var store = {
        get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
        set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode: ignore */ } }
    };

    var msgBox = $('cf-message');
    var counter = $('cf-count');
    msgBox.addEventListener('input', function () { counter.textContent = msgBox.value.length; });

    function setError(fieldId, text) {
        var input = $(fieldId);
        var err = $(fieldId + '-err');
        input.closest('.contact-field').classList.toggle('has-error', !!text);
        input.setAttribute('aria-invalid', text ? 'true' : 'false');
        if (err) err.textContent = text || '';
    }
    ['cf-name', 'cf-email', 'cf-message'].forEach(function (id) {
        $(id).addEventListener('input', function () { setError(id, ''); });
    });

    function validate() {
        var ok = true, first = null;
        var name = $('cf-name').value.trim();
        var email = $('cf-email').value.trim();
        var msg = msgBox.value.trim();
        if (name.length < 2) { setError('cf-name', 'Please enter your name.'); ok = false; first = first || 'cf-name'; } else setError('cf-name', '');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setError('cf-email', 'Please enter a valid email so I can reply.'); ok = false; first = first || 'cf-email'; } else setError('cf-email', '');
        if (msg.length < 10) { setError('cf-message', 'Please write a little more (at least 10 characters).'); ok = false; first = first || 'cf-message'; } else setError('cf-message', '');
        if (first) $(first).focus();
        return ok;
    }

    function showStatus(text, isError) {
        statusEl.textContent = text;
        statusEl.className = 'contact-status' + (isError ? ' is-error' : '');
    }

    function showDone() {
        form.hidden = true;
        $('contact-done').hidden = false;
        $('contact-done').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    /* ---------- Submit ---------- */
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!configured) return;

        // Spam checks. Bots get a fake "success" so they don't learn anything.
        if ($('cf-website').value !== '') { showDone(); return; }

        if (!validate()) return;

        var last = Number(store.get('contactLastSent') || 0);
        if (Date.now() - last < COOLDOWN_MS) {
            showStatus('You just sent a message. Please wait a minute before sending another.', true);
            return;
        }

        var name = $('cf-name').value.trim();
        var email = $('cf-email').value.trim();
        var topic = topicSel.value;
        var message = msgBox.value.trim();

        var payload;
        if (provider === 'formspree') {
            payload = { name: name, email: email, topic: topic, message: message, _subject: 'Portfolio enquiry: ' + topic };
        } else {
            payload = {
                access_key: cfg.accessKey,
                subject: 'Portfolio enquiry: ' + topic,
                from_name: 'Portfolio contact form',
                name: name, email: email, topic: topic, message: message
            };
        }

        submitBtn.disabled = true;
        submitBtn.querySelector('span').textContent = 'Sending…';
        showStatus('', false);

        fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (data) {
                if (!res.ok || data.success === false || data.error || data.errors) {
                    throw new Error((data && data.message) || 'send failed');
                }
            });
        })
        .then(function () {
            store.set('contactLastSent', String(Date.now()));
            form.reset();
            counter.textContent = '0';
            showDone();
        })
        .catch(function () {
            showStatus('Sorry, that did not send. Please check your connection and try again in a moment.', true);
        })
        .then(function () {
            submitBtn.disabled = !configured;
            submitBtn.querySelector('span').textContent = 'Send message';
        });
    });
})();
