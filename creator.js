// =============================================================
// CREATOR LINKS — site.com/emma
// =============================================================
// Each content creator promotes the site with her own link (site.com/emma).
// 404.html turns that into ?c=emma. This file then:
//   1. remembers the creator for 30 days (a later creator link replaces her);
//   2. puts that creator's BoonBuy invite code on every BoonBuy link on the page
//      (Buy buttons, Register buttons), right when it is clicked;
//   3. reports the visit and each Buy click to the portal, so the Creators tab
//      shows how much traffic every creator brings.
// Creators and their codes are managed in the seller portal (Creators tab) and
// read from its public /api/creators list. No creator → the default code.
(function () {
    const API = 'https://seller-portal-production-d57b64f4.up.railway.app';
    const DEFAULT_CODE = 'STEPAGENT';
    const KEY = 'creator';               // {slug, code, name, at}
    const KEEP_MS = 30 * 86400000;
    const SLUG_RE = /^[a-z0-9][a-z0-9-]{1,29}$/;

    // Local testing: ?api=http://127.0.0.1:8792 (only on localhost).
    let api = API;
    const params = new URLSearchParams(location.search);
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && params.get('api')) api = params.get('api').replace(/\/+$/, '');

    function load() {
        try {
            const c = JSON.parse(localStorage.getItem(KEY) || 'null');
            if (c && SLUG_RE.test(c.slug) && Date.now() - c.at < KEEP_MS) return c;
        } catch (e) {}
        return null;
    }
    function store(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
    function forget() { try { localStorage.removeItem(KEY); } catch (e) {} }

    let current = load();
    const arrived = (params.get('c') || '').trim().toLowerCase();
    let isArrival = false;
    if (SLUG_RE.test(arrived)) {
        isArrival = true;
        if (!current || current.slug !== arrived) current = { slug: arrived, code: '', name: '', at: Date.now() };
        else current.at = Date.now();
        store(current);
    }

    // Keep the creator in the address (/emma on her page, ?c=emma elsewhere). TikTok and
    // Instagram open links in their own browser: when the visitor switches to Safari or
    // Chrome only the address carries over, not what this browser remembered.
    function showInUrl() {
        const p = new URLSearchParams(location.search);
        p.delete('c');
        let path = location.pathname;
        if (current && /\/creator\.html$/.test(path)) path = '/' + current.slug;
        else if (current) p.set('c', current.slug);
        const q = p.toString();
        const next = path + (q ? '?' + q : '') + location.hash;
        if (next !== location.pathname + location.search + location.hash) history.replaceState(null, '', next);
    }
    showInUrl();

    function code() { return (current && current.code) || DEFAULT_CODE; }

    function send(body) {
        if (!current) return;
        const data = JSON.stringify(Object.assign({ c: current.slug }, body));
        try {
            if (navigator.sendBeacon && navigator.sendBeacon(api + '/api/track', new Blob([data], { type: 'text/plain' }))) return;
        } catch (e) {}
        fetch(api + '/api/track', { method: 'POST', body: data, keepalive: true, mode: 'cors' }).catch(() => {});
    }

    // Check the creator against the portal list (codes can change; a creator can be switched off).
    const ready = fetch(api + '/api/creators', { cache: 'no-cache' })
        .then(r => r.ok ? r.json() : null)
        .then(d => {
            if (!d || !current) return;
            const c = (d.creators || []).find(x => x.slug === current.slug);
            if (!c) { current = null; forget(); showInUrl(); relabel(); return; }
            current.code = c.code;
            current.name = c.name;
            current.photo = c.photo || '';
            current.socials = c.socials || {};
            store(current);
            current.top = c.top || [];   // her most clicked items, for her page (not stored)
            if (isArrival) send({ e: 'visit' });
            relabel();
        })
        .catch(() => {});

    // ---- stamp the code on BoonBuy links as they are used
    function stamp(a) {
        let u;
        try { u = new URL(a.href); } catch (e) { return null; }
        if (!/(^|\.)boonbuy\.com$/.test(u.hostname)) return null;
        u.searchParams.set('inviteCode', code());
        a.href = u.toString();
        return u;
    }
    function productName(id) {
        try {
            const list = (typeof allProducts !== 'undefined' && allProducts) || [];
            const p = list.find(x => x.weidianId === id || (x.link || '').indexOf('/' + id + '?') > 0);
            if (p) return p.name;
        } catch (e) {}
        const card = document.querySelector('.product-modal:not(.hidden) h2, .product-modal:not(.hidden) .modal-title');
        return card ? card.textContent.trim() : '';
    }
    function onUse(ev) {
        const a = ev.target.closest && ev.target.closest('a[href*="boonbuy.com"]');
        if (!a) return;
        const u = stamp(a);
        if (!u || ev.type !== 'click') return;
        const m = u.pathname.match(/\/product\/\d\/(\w+)/);
        if (m) send({ e: 'click', i: m[1], n: productName(m[1]) });
    }
    document.addEventListener('pointerdown', onUse, true);
    document.addEventListener('contextmenu', onUse, true);
    document.addEventListener('click', onUse, true);
    document.addEventListener('auxclick', onUse, true);
    document.addEventListener('mouseover', onUse, true);   // so the link preview on hover shows her code too

    // ---- "{code}" in texts shows the active code
    // Her photo + name in the top bar of every page, linking to her page.
    function topbarChip() {
        const brand = document.querySelector('.topbar-brand');
        let chip = document.getElementById('creator-chip');
        if (!brand || !current || !current.name) { if (chip) chip.remove(); return; }
        if (!chip) {
            chip = document.createElement('a');
            chip.id = 'creator-chip';
            chip.className = 'creator-chip';
            chip.href = 'creator.html';
            brand.after(chip);
            brand.href = 'creator.html';
        }
        chip.innerHTML = '';
        const av = document.createElement('span');
        av.className = 'creator-chip-av';
        if (current.photo) { const i = document.createElement('img'); i.src = current.photo; i.alt = ''; av.appendChild(i); }
        else av.textContent = current.name.charAt(0).toUpperCase();
        const nm = document.createElement('span');
        nm.textContent = current.name;
        chip.append(av, nm);
    }

    function relabel() {
        topbarChip();
        document.querySelectorAll('a[href*="boonbuy.com"]').forEach(stamp);
        if (window.i18n && window.i18n.apply) window.i18n.apply();
        document.querySelectorAll('[data-code]').forEach(el => { el.textContent = code(); });
        document.querySelectorAll('[data-creator-name]').forEach(el => {
            el.textContent = current && current.name ? current.name : '';
            const box = el.closest('[data-creator-box]');
            if (box) box.classList.toggle('hidden', !(current && current.name));
        });
    }
    document.addEventListener('DOMContentLoaded', relabel);

    window.creator = {
        code,
        get: () => current,
        ready,
        fill: s => typeof s === 'string' ? s.split('{code}').join(code()) : s,
    };
})();
