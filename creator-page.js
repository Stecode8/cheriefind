// =============================================================
// CREATOR PAGE (creator.html) — site.com/emma
// =============================================================
// Shows the creator from creator.js (photo, name, socials from the portal's
// Creators tab), then sections built from products.json:
//   Trending now  – a weekly rotating pick among the most popular items
//   Most clicked  – her own most clicked items (portal stats), topped up with popular ones
//   Latest finds  – the newest items (top of the sheet)
//   categories, how to order, FAQ.
// Every card opens BoonBuy straight away; creator.js puts her code on it and counts the click.
(function () {
    const CP = {
        en: { nav_how: 'How to buy', my_picks: 'My picks', see_picks: 'See my picks', how_order: 'How to order',
              trending: 'Trending now', trending_sub: "What's taking off right now in my picks.", see_all: 'See all',
              price_note: 'Product price, before agent fee and international shipping.', badge: 'Trending',
              most_clicked: 'Most clicked', most_clicked_sub: 'What people open most in my picks right now.',
              latest: 'Latest finds', latest_sub: 'What I just added.', all_categories: 'All categories',
              cats_count: '{c} categories · {n} items', items: 'items',
              three_steps: 'In three steps', how_a: 'You find it here,', how_b: 'you order it there',
              how_sub: "I don't sell anything: I pick the pieces, and the order goes through the buying agent.",
              s1_k: 'Here', s1_t: 'You find', s1_p: 'I pick every item one by one. English names, real photos, clear prices.',
              s2_k: 'On BoonBuy', s2_t: 'You order on BoonBuy', s2_p: 'One tap opens the item on the buying agent, which orders it from the seller for you.',
              s3_k: 'At home', s3_t: 'You receive it', s3_p: 'The agent checks your items, packs them into one parcel and ships it to you.',
              code_t: 'Sign up on BoonBuy with my code', code_s: 'Code', code_p: '40% off your first shipping',
              faq: 'Questions', q1: 'Where do these products come from?', a1: "From sellers on Chinese marketplaces (mostly Weidian). I only list items I'd buy myself.",
              q2: 'Why are prices so low?', a2: 'You buy straight from the seller in China, without shops in between. The agent fee and shipping come on top.',
              q3: 'How often is the selection updated?', a3: 'New finds are added regularly; the newest ones are in "Latest finds".',
              q4: 'What is a buying agent?', a4: 'A service in China that buys the item for you, checks it with photos, then ships everything to your home.',
              open: 'open on BoonBuy' },
        fr: { nav_how: 'Comment acheter', my_picks: 'Ma sélection', see_picks: 'Voir ma sélection', how_order: 'Comment commander',
              trending: 'Tendances du moment', trending_sub: 'Ce qui monte en ce moment, dans ma sélection.', see_all: 'Tout voir',
              price_note: "Prix du produit, hors commission d'agent et hors livraison internationale.", badge: 'Tendance',
              most_clicked: 'Les plus cliqués', most_clicked_sub: "Ce qu'on ouvre le plus dans ma sélection en ce moment.",
              latest: 'Dernières trouvailles', latest_sub: "Ce que je viens d'ajouter.", all_categories: 'Toutes les catégories',
              cats_count: '{c} catégories · {n} articles', items: 'articles',
              three_steps: 'En trois temps', how_a: 'Tu trouves ici,', how_b: 'tu commandes là-bas',
              how_sub: "Je ne vends rien : je choisis les pièces, et la commande passe par l'agent d'achat.",
              s1_k: 'Ici', s1_t: 'Tu trouves', s1_p: 'Je choisis chaque pièce une par une. Noms clairs, vraies photos, prix affichés.',
              s2_k: 'Chez BoonBuy', s2_t: 'Tu commandes sur BoonBuy', s2_p: "Un clic ouvre l'article chez l'agent d'achat, qui le commande au vendeur pour toi.",
              s3_k: 'Chez toi', s3_t: 'Tu reçois', s3_p: "L'agent vérifie tes articles, les regroupe dans un seul colis et te l'envoie.",
              code_t: 'Inscris-toi sur BoonBuy avec mon code', code_s: 'Code', code_p: '-40 % sur ta première livraison',
              faq: 'Questions fréquentes', q1: "D'où viennent ces produits ?", a1: "De vendeurs sur les plateformes chinoises (surtout Weidian). Je ne mets que des pièces que j'achèterais moi-même.",
              q2: 'Pourquoi ces prix ?', a2: "Tu achètes directement au vendeur en Chine, sans magasin entre les deux. La commission de l'agent et la livraison s'ajoutent.",
              q3: 'À quelle fréquence la sélection est-elle mise à jour ?', a3: 'Des nouveautés arrivent régulièrement ; les plus récentes sont dans « Dernières trouvailles ».',
              q4: "C'est quoi, un agent d'achat ?", a4: "Un service en Chine qui achète l'article pour toi, le vérifie en photos, puis t'envoie tout chez toi.",
              open: 'ouvrir chez BoonBuy' },
        de: { nav_how: 'So kaufst du', my_picks: 'Meine Auswahl', see_picks: 'Meine Auswahl ansehen', how_order: 'So bestellst du',
              trending: 'Gerade im Trend', trending_sub: 'Was in meiner Auswahl gerade abgeht.', see_all: 'Alle ansehen',
              price_note: 'Produktpreis, ohne Agentengebühr und internationalen Versand.', badge: 'Trend',
              most_clicked: 'Am meisten geklickt', most_clicked_sub: 'Was in meiner Auswahl gerade am häufigsten geöffnet wird.',
              latest: 'Neueste Funde', latest_sub: 'Was ich gerade hinzugefügt habe.', all_categories: 'Alle Kategorien',
              cats_count: '{c} Kategorien · {n} Artikel', items: 'Artikel',
              three_steps: 'In drei Schritten', how_a: 'Du findest es hier,', how_b: 'du bestellst es dort',
              how_sub: 'Ich verkaufe nichts: Ich wähle die Teile aus, bestellt wird über den Einkaufsagenten.',
              s1_k: 'Hier', s1_t: 'Du findest', s1_p: 'Ich wähle jedes Teil einzeln aus. Klare Namen, echte Fotos, klare Preise.',
              s2_k: 'Bei BoonBuy', s2_t: 'Du bestellst bei BoonBuy', s2_p: 'Ein Tipp öffnet den Artikel beim Agenten, der ihn für dich beim Verkäufer bestellt.',
              s3_k: 'Zu Hause', s3_t: 'Du bekommst es', s3_p: 'Der Agent prüft deine Artikel, packt sie in ein Paket und schickt es dir.',
              code_t: 'Melde dich mit meinem Code bei BoonBuy an', code_s: 'Code', code_p: '40 % Rabatt auf deinen ersten Versand',
              faq: 'Häufige Fragen', q1: 'Woher kommen die Produkte?', a1: 'Von Verkäufern auf chinesischen Marktplätzen (meist Weidian). Ich zeige nur Teile, die ich selbst kaufen würde.',
              q2: 'Warum so günstig?', a2: 'Du kaufst direkt beim Verkäufer in China, ohne Zwischenhändler. Agentengebühr und Versand kommen dazu.',
              q3: 'Wie oft wird die Auswahl aktualisiert?', a3: 'Regelmäßig kommen neue Funde dazu; die neuesten findest du unter „Neueste Funde“.',
              q4: 'Was ist ein Einkaufsagent?', a4: 'Ein Service in China, der den Artikel für dich kauft, mit Fotos prüft und alles zu dir nach Hause schickt.',
              open: 'bei BoonBuy öffnen' },
        es: { nav_how: 'Cómo comprar', my_picks: 'Mi selección', see_picks: 'Ver mi selección', how_order: 'Cómo pedir',
              trending: 'Tendencias del momento', trending_sub: 'Lo que más está subiendo ahora en mi selección.', see_all: 'Ver todo',
              price_note: 'Precio del producto, sin comisión del agente ni envío internacional.', badge: 'Tendencia',
              most_clicked: 'Lo más clicado', most_clicked_sub: 'Lo que más se abre ahora en mi selección.',
              latest: 'Últimos hallazgos', latest_sub: 'Lo que acabo de añadir.', all_categories: 'Todas las categorías',
              cats_count: '{c} categorías · {n} artículos', items: 'artículos',
              three_steps: 'En tres pasos', how_a: 'Lo encuentras aquí,', how_b: 'lo pides allí',
              how_sub: 'No vendo nada: elijo las prendas y el pedido pasa por el agente de compras.',
              s1_k: 'Aquí', s1_t: 'Encuentras', s1_p: 'Elijo cada prenda una a una. Nombres claros, fotos reales, precios claros.',
              s2_k: 'En BoonBuy', s2_t: 'Pides en BoonBuy', s2_p: 'Un toque abre el artículo en el agente, que lo compra al vendedor por ti.',
              s3_k: 'En casa', s3_t: 'Lo recibes', s3_p: 'El agente revisa tus artículos, los junta en un paquete y te lo envía.',
              code_t: 'Regístrate en BoonBuy con mi código', code_s: 'Código', code_p: '40 % de descuento en tu primer envío',
              faq: 'Preguntas frecuentes', q1: '¿De dónde vienen estos productos?', a1: 'De vendedores en plataformas chinas (sobre todo Weidian). Solo pongo prendas que yo compraría.',
              q2: '¿Por qué estos precios?', a2: 'Compras directamente al vendedor en China, sin tiendas de por medio. La comisión del agente y el envío van aparte.',
              q3: '¿Cada cuánto se actualiza la selección?', a3: 'Añado novedades con frecuencia; las más recientes están en «Últimos hallazgos».',
              q4: '¿Qué es un agente de compras?', a4: 'Un servicio en China que compra el artículo por ti, lo revisa con fotos y te lo envía todo a casa.',
              open: 'abrir en BoonBuy' },
        it: { nav_how: 'Come comprare', my_picks: 'La mia selezione', see_picks: 'Vedi la mia selezione', how_order: 'Come ordinare',
              trending: 'Di tendenza ora', trending_sub: 'Cosa sta andando forte adesso nella mia selezione.', see_all: 'Vedi tutto',
              price_note: "Prezzo del prodotto, esclusi commissione dell'agente e spedizione internazionale.", badge: 'Tendenza',
              most_clicked: 'I più cliccati', most_clicked_sub: 'Cosa si apre di più adesso nella mia selezione.',
              latest: 'Ultime scoperte', latest_sub: 'Quello che ho appena aggiunto.', all_categories: 'Tutte le categorie',
              cats_count: '{c} categorie · {n} articoli', items: 'articoli',
              three_steps: 'In tre passi', how_a: 'Lo trovi qui,', how_b: 'lo ordini lì',
              how_sub: "Non vendo niente: scelgo i capi, e l'ordine passa dall'agente d'acquisto.",
              s1_k: 'Qui', s1_t: 'Trovi', s1_p: 'Scelgo ogni capo uno per uno. Nomi chiari, foto vere, prezzi chiari.',
              s2_k: 'Su BoonBuy', s2_t: 'Ordini su BoonBuy', s2_p: "Un tocco apre l'articolo sull'agente, che lo ordina al venditore per te.",
              s3_k: 'A casa', s3_t: 'Lo ricevi', s3_p: "L'agente controlla i tuoi articoli, li riunisce in un pacco e te lo spedisce.",
              code_t: 'Iscriviti a BoonBuy con il mio codice', code_s: 'Codice', code_p: '40% di sconto sulla prima spedizione',
              faq: 'Domande frequenti', q1: 'Da dove vengono questi prodotti?', a1: 'Da venditori sulle piattaforme cinesi (soprattutto Weidian). Metto solo capi che comprerei io.',
              q2: 'Perché questi prezzi?', a2: "Compri direttamente dal venditore in Cina, senza negozi in mezzo. Commissione dell'agente e spedizione sono a parte.",
              q3: 'Ogni quanto viene aggiornata la selezione?', a3: 'Aggiungo novità regolarmente; le più recenti sono in «Ultime scoperte».',
              q4: "Cos'è un agente d'acquisto?", a4: "Un servizio in Cina che compra l'articolo per te, lo controlla con foto e ti spedisce tutto a casa.",
              open: 'apri su BoonBuy' },
    };
    const lang = () => (window.i18n && window.i18n.current) || 'en';
    const tx = k => (CP[lang()] || CP.en)[k] || CP.en[k] || '';
    const $ = id => document.getElementById(id);
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

    const SOCIAL_ICONS = {
        tiktok: '<path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.85-2.48V9.78a5.69 5.69 0 1 0 4.94 5.62V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48z"/>',
        instagram: '<path d="M12 7.3A4.7 4.7 0 1 0 16.7 12 4.7 4.7 0 0 0 12 7.3zm0 7.8a3.1 3.1 0 1 1 3.1-3.1 3.1 3.1 0 0 1-3.1 3.1zm6-8a1.1 1.1 0 1 1-1.1-1.1A1.1 1.1 0 0 1 18 7.1zM21.9 8.1a5.4 5.4 0 0 0-1.5-3.8 5.4 5.4 0 0 0-3.8-1.5C15.1 2.7 8.9 2.7 7.4 2.8a5.4 5.4 0 0 0-3.8 1.5A5.4 5.4 0 0 0 2.1 8.1c-.1 1.5-.1 7.7 0 9.2a5.4 5.4 0 0 0 1.5 3.8 5.4 5.4 0 0 0 3.8 1.5c1.5.1 7.7.1 9.2 0a5.4 5.4 0 0 0 3.8-1.5 5.4 5.4 0 0 0 1.5-3.8c.1-1.5.1-7.7 0-9.2zM19.9 19a3.1 3.1 0 0 1-1.8 1.8c-1.2.5-4.2.4-5.6.4s-4.4.1-5.6-.4A3.1 3.1 0 0 1 5.1 19c-.5-1.2-.4-4.2-.4-5.6s-.1-4.4.4-5.6a3.1 3.1 0 0 1 1.8-1.8c1.2-.5 4.2-.4 5.6-.4s4.4-.1 5.6.4a3.1 3.1 0 0 1 1.8 1.8c.5 1.2.4 4.2.4 5.6s.1 4.4-.4 5.6z"/>',
        snapchat: '<path d="M12.2 2.5c2.1 0 4.1 1.2 5 3.2.5 1 .4 2.7.3 4l.4.2c.4.1.9-.1 1.2-.1a.8.8 0 0 1 .5 1.4c-.5.4-1.8.6-2 1.2-.1.4.3 1 .6 1.5a6.4 6.4 0 0 0 3.2 2.9c.3.1.5.4.3.8-.3.7-1.8 1-2.5 1.1-.1.2-.1.8-.4 1-.4.2-1.4-.1-2.3 0-1.4.2-2.1 1.8-4.4 1.8s-2.9-1.6-4.3-1.8c-.9-.1-1.9.2-2.3 0-.3-.2-.3-.8-.4-1-.7-.1-2.2-.4-2.5-1.1-.2-.4 0-.7.3-.8a6.4 6.4 0 0 0 3.2-2.9c.3-.5.7-1.1.6-1.5-.2-.6-1.5-.8-2-1.2a.8.8 0 0 1 .5-1.4c.3 0 .8.2 1.2.1l.4-.2c-.1-1.3-.2-3 .3-4a5.5 5.5 0 0 1 5-3.2z"/>',
    };

    let products = [], creator = null;

    function card(p, opts) {
        const a = el('a', 'cp-card' + (opts.compact ? ' cp-card-row' : ''));
        a.href = p.link; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.setAttribute('aria-label', p.name + ' — ' + tx('open'));
        const ph = el('div', 'cp-ph');
        const img = el('img'); img.src = p.photo; img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
        ph.appendChild(img);
        if (opts.rank) ph.appendChild(el('span', 'cp-rank', String(opts.rank)));
        if (opts.badge) ph.appendChild(el('span', 'cp-badge', '↗ ' + tx('badge')));
        const price = el('span', 'cp-price', lang() === 'en' ? p.price : p.eurPrice.replace('€', '') + ' €');
        if (!opts.compact) ph.appendChild(price);
        const body = el('div', 'cp-body');
        body.appendChild(el('span', 'cp-cat', typeof catName === 'function' ? catName(p.category) : p.category));
        if (opts.compact) body.appendChild(price);
        body.appendChild(el('span', 'cp-title', window.i18n ? window.i18n.dyn(p.name) : p.name));
        a.append(ph, body);
        return a;
    }

    // Same pick for a whole week, different each week.
    function weeklyShuffle(list) {
        let seed = Math.floor(Date.now() / (7 * 86400000)) + 1;
        const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        return list.map(x => [rnd(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    }

    function renderHero() {
        const c = creator;
        document.title = c.name + ' — Chérie Find';
        $('cp-name').textContent = c.name;
        $('cp-handle').textContent = '@' + c.slug;
        const av = $('cp-avatar');
        av.innerHTML = '';
        if (c.photo) { const i = el('img'); i.src = c.photo; i.alt = c.name; av.appendChild(i); }
        else av.appendChild(el('span', 'cp-initial', c.name.trim().charAt(0).toUpperCase()));
        const so = $('cp-socials');
        so.innerHTML = '';
        for (const [k, url] of Object.entries(c.socials || {})) {
            if (!SOCIAL_ICONS[k]) continue;
            const a = el('a', 'cp-social'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">' + SOCIAL_ICONS[k] + '</svg>';
            a.appendChild(el('span', '', k === 'tiktok' ? 'TikTok' : k === 'instagram' ? 'Instagram' : 'Snapchat'));
            so.appendChild(a);
        }
    }

    function renderSections() {
        if (!products.length) return;
        const used = new Set();
        // Trending: weekly pick among the 150 most popular, one per category first.
        const pool = weeklyShuffle(products.slice(0, 150));
        const trending = [], seenCat = new Set();
        for (const p of pool) if (trending.length < 10 && !seenCat.has(p.category) && p.category !== 'other') { trending.push(p); seenCat.add(p.category); }
        for (const p of pool) if (trending.length < 10 && !trending.includes(p)) trending.push(p);
        const tg = $('cp-trending-grid'); tg.innerHTML = '';
        trending.forEach(p => { used.add(p); tg.appendChild(card(p, { badge: true })); });

        // Most clicked: hers first, then popular items not shown yet.
        const byId = new Map(products.map(p => [p.weidianId, p]));
        const top = (creator.top || []).map(id => byId.get(id)).filter(Boolean);
        for (const p of products) { if (top.length >= 10) break; if (!top.includes(p) && !used.has(p)) top.push(p); }
        const pg = $('cp-top-grid'); pg.innerHTML = '';
        top.slice(0, 10).forEach((p, i) => { used.add(p); pg.appendChild(card(p, { rank: i + 1 })); });

        // Latest: newest first (the sheet lists new arrivals at the top), three scrolling rows.
        const latest = products.filter(p => !used.has(p)).slice(0, 48);
        const rows = $('cp-latest-rows'); rows.innerHTML = '';
        for (let r = 0; r < 3; r++) {
            const row = el('div', 'cp-row');
            latest.filter((_, i) => i % 3 === r).forEach(p => row.appendChild(card(p, { compact: true })));
            rows.appendChild(row);
        }

        // Categories with counts, biggest first.
        const counts = new Map();
        for (const p of products) if (p.category !== 'other') counts.set(p.category, (counts.get(p.category) || 0) + 1);
        const cats = [...counts.entries()].sort((a, b) => b[1] - a[1]);
        $('cp-cats-count').textContent = tx('cats_count').replace('{c}', cats.length).replace('{n}', products.length);
        const cg = $('cp-cats'); cg.innerHTML = '';
        cats.slice(0, 12).forEach(([k, n]) => {
            const a = el('a', 'cp-cat-tile'); a.href = 'index.html?cat=' + encodeURIComponent(k);
            const def = typeof CATEGORY_BY_KEY !== 'undefined' && CATEGORY_BY_KEY.get(k);
            a.append(el('span', 'cp-cat-emoji', def ? def.emoji : '•'), el('strong', '', catName(k)), el('small', '', n + ' ' + tx('items')));
            cg.appendChild(a);
        });
    }

    function applyText() {
        document.querySelectorAll('[data-cp]').forEach(e => { const v = tx(e.dataset.cp); if (v) e.textContent = v; });
        document.querySelectorAll('[data-code]').forEach(e => { e.textContent = window.creator.code(); });
        if (creator) renderSections();
    }

    async function start() {
        await window.creator.ready;
        creator = window.creator.get();
        if (!creator || !creator.name) { location.replace('home.html'); return; }
        renderHero();
        applyText();
        try {
            const d = await fetch(PRODUCTS_URL).then(r => r.json());
            products = (d.items || []).map(toProduct);
            renderSections();
        } catch (e) {}
        const sel = $('lang-select');
        if (sel) sel.addEventListener('change', () => setTimeout(applyText, 0));
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
