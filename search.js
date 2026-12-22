// Product search (brand, type, colour). Used by app.js on the Products page; the
// search boxes on the home and creator pages just open index.html?q=...
//
// The sheet's names are messy ("YSLHigh Heels", "Louis VuittonBag", "LV Shoes"), so
// words are unglued and brands get their short and long names before matching.
window.productSearch = (function () {
    // Every spelling in a group finds the same products.
    const SAME = [
        ['louis vuitton', 'lv', 'vuitton'], ['ysl', 'yves saint laurent', 'saint laurent'],
        ['iamgia', 'i am gia'], ['maison margiela', 'mm6', 'margiela'], ['the north face', 'tnf', 'north face'],
        ['comme des garcons', 'cdg', 'comme'], ['ralph lauren', 'polo ralph lauren', 'rl'], ['lululemon', 'lulu lemon'],
        ['isabel marant', 'iabel marant'], ['christian dior', 'dior', 'jadior', 'j adore'],
        ['fear of god', 'fog', 'essentials'], ['air jordan', 'jordan'], ['van cleef', 'vca', 'van cleef arpels'],
        ['new balance', 'nb'], ['chrome hearts', 'ch'], ['bape', 'a bathing ape'], ['miu miu', 'miumiu'],
        ['air force', 'af1'], ['ugg', 'uggs'],
    ];
    // Quick buttons under the search box: shown when the catalogue has the brand.
    const BRANDS = ['Alo', 'Zara', 'Skims', 'Lululemon', 'Ralph Lauren', 'Chrome Hearts', 'Louis Vuitton', 'Vivienne Westwood',
        'Dior', 'YSL', 'Miu Miu', 'Prada', 'Chanel', 'Gucci', 'UGG', 'Nike', 'Jordan', 'Moncler', 'I.AM.GIA', 'Princess Polly',
        'Stussy', 'Burberry', 'Valentino', 'Balenciaga', 'Hermes', 'Loewe', 'Ganni', 'Converse', 'Adidas'];

    function norm(s) {
        return String(s || '')
            .replace(/i\.?\s?am\.?\s?gia/gi, ' iamgia ')
            .replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Z]{2,})([A-Z][a-z])/g, '$1 $2')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
            .replace(/['’]/g, '').replace(/([a-z])(\d)/g, '$1 $2')
            .replace(/[^a-z0-9]+/g, ' ').trim();
    }
    // What the visitor typed: no ungluing by capitals ("ALo", "SkIms" are just typing).
    const normQuery = s => norm(String(s || '').toLowerCase());

    function expand(text) {
        const padded = ' ' + text + ' ';
        const extra = [];
        for (const group of SAME) if (group.some(g => padded.includes(' ' + g + ' '))) extra.push(...group);
        return extra.length ? text + ' ' + extra.join(' ') : text;
    }

    const index = text => { const words = expand(norm(text)).split(' ').filter(Boolean); return { words, starts: new Set(words) }; };

    function wordHit(words, t) {
        const alts = [t];
        if (t.length > 3 && t.endsWith('s')) alts.push(t.slice(0, -1));
        if (t.length > 5 && t.endsWith('es')) alts.push(t.slice(0, -2));
        return words.some(w => alts.some(a => a.length < 3 ? w === a : w.startsWith(a)));
    }
    // "chromehearts" / "newbalance" typed without the space.
    function gluedHit(words, q) {
        if (q.length < 5) return false;
        for (let i = 0; i < words.length; i++) {
            let s = '';
            for (let j = i; j < words.length && s.length < q.length; j++) s += words[j];
            if (s.startsWith(q)) return true;
        }
        return false;
    }
    function distance(a, b, max) {
        if (Math.abs(a.length - b.length) > max) return max + 1;
        let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const row = [i];
            for (let j = 1; j <= b.length; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            prev = row;
        }
        return prev[b.length];
    }
    function closeHit(words, t) {
        if (wordHit(words, t)) return true;
        if (t.length < 4) return false;
        const max = t.length >= 8 ? 2 : 1;
        return words.some(w => w.length >= 4 && w[0] === t[0] && distance(w, t, max) <= max);
    }

    let cache = new Map(), cacheTag = '';
    // items: products; textOf(p) -> [name, other words]. Returns Map(product -> 0 name match | 1 other match).
    function run(items, query, textOf, tag) {
        const out = new Map();
        const q = normQuery(query);
        if (!q) return out;
        if (tag !== cacheTag) { cache = new Map(); cacheTag = tag; }
        const tokens = q.split(' '), glued = q.replace(/ /g, '');
        const look = hit => {
            for (const p of items) {
                let e = cache.get(p);
                if (!e) {
                    const [name, other] = textOf(p);
                    const n = index(name).words;
                    e = { name: n, all: n.concat(index(other).words) };
                    cache.set(p, e);
                }
                if (tokens.every(t => hit(e.name, t)) || gluedHit(e.name, glued)) out.set(p, 0);
                else if (tokens.every(t => hit(e.all, t))) out.set(p, 1);
            }
        };
        look(wordHit);
        if (!out.size) look(closeHit); // nothing: allow a small typo
        return out;
    }
    return { run, BRANDS, normQuery };
})();
