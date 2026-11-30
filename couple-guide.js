/* Couple guides from the proposal builder (Cody, Nov 29, card 10555000831: proposals and couple guides go through the builder form,
   its profiles get updated with each use, and creative formats are built out from it, never as a hand-built page around it).
   The builder's Couple guide design keeps a couple's profile (data.couple). This file turns that profile into the guide:
     CoupleGuide.fill(base, profile)    the whole guide page, from couple-guide-base.html (the builder preview and its published page)
     CoupleGuide.squarespace(guide)     the one code block for macweddingfilms.com (the CSS scoped under .cg, as couple-guide-to-squarespace.py did)
     CoupleGuide.meta(profile)          the Squarespace page's address, titles and search text
     CoupleGuide.live(profile)          run from the Squarespace editor tab: makes or updates macweddingfilms.com/<a>-and-<b>
     CoupleGuide.liveProposal(data)     the same for a Mac Films proposal on macfilmproductions.com/<slug> (fish-iguana-lbw9)
   Rules for the format: basecamp-tools/docs/handoffs/COUPLE-GUIDE-FORMAT.md. */
(function (root) {
  'use strict';
  var BASE = 'https://portlandcontent.com/couple-guide-base.html';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function blank() {
    return {
      a: '', b: '', date: '', venue: '', place: '', town: '', hello: '', asked: '',
      films: [{ vimeo: '', names: '', place: '', why: '', poster: '' }, { vimeo: '', names: '', place: '', why: '', poster: '' }],
      film: 'highlight', rawAsked: false, second: false, flown: false,
      extra: { on: false, label: '', place: '' },
      travel: { mode: 'daytrip', to: '', cost: '' },
      picks: { ceremony: false, toasts: false, complete: false, trailer: false, std: false, raw: false }
    };
  }
  function norm(p) {
    var d = blank(), s = p || {};
    Object.keys(d).forEach(function (k) {
      if (s[k] == null) return;
      if (k === 'films') d.films = [0, 1].map(function (i) { var f = (s.films || [])[i] || {}; return Object.assign(blank().films[0], f); });
      else if (typeof d[k] === 'object') d[k] = Object.assign(d[k], s[k]);
      else d[k] = s[k];
    });
    return d;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function lc(s) { s = String(s || ''); return s.charAt(0).toLowerCase() + s.slice(1); }
  function money(n) { return '$' + Math.round(Number(n) || 0).toLocaleString('en-US'); }
  function slug(s) { return String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function joinList(a) { return a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ', and ' + a[a.length - 1]; }
  function vimeoId(v) { var m = String(v || '').match(/(\d{6,})/); return m ? m[1] : ''; }
  function day(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return { weekday: '', date: '', monthDay: '' };
    var t = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    var md = MONTHS[t.getUTCMonth()] + ' ' + t.getUTCDate();
    return { weekday: DAYS[t.getUTCDay()], date: md + ', ' + t.getUTCFullYear(), monthDay: md };
  }

  /* the guide: tokens and if blocks in the base, then the total and its "This includes" line worked out the way the page's own script does */
  function fill(base, profile) {
    var p = norm(profile), d = day(p.date);
    var venue = p.venue || 'your venue', place = p.place || venue, to = p.travel.to || venue;
    var paid = p.travel.mode === 'paid', trip = p.travel.mode === 'daytrip';
    var asked = ['ceremony', 'toasts', 'complete', 'trailer', 'std'].some(function (k) { return p.picks[k]; }) || p.rawAsked || p.picks.raw || p.extra.on;
    var start = asked ? "I've started you with everything you asked for, and that's the package I'd recommend." : "I've started you with the " + (p.film === 'feature' ? 'Feature' : 'Highlight') + ' and your wedding day.';
    var T = {
      a: p.a, b: p.b, weekday: d.weekday, date: d.date, monthDay: d.monthDay, venue: venue, place: place, Place: cap(place),
      hello: p.hello, intro: [p.asked || "Here's everything in one place.", start, 'Change anything you like, and the total updates as you go. Nothing here books anything.'].join(' '),
      travelTo: to, TravelTo: cap(to), travelCost: money(p.travel.cost), travelBase: paid ? String(Math.round(Number(p.travel.cost) || 0)) : '0',
      always: (p.second ? 'a second shooter|' : '') + 'drone coverage', last: paid || trip ? 'travel to ' + to : '',
      flown: p.flown ? " (we've flown there before)" : '',
      'extra.label': p.extra.label || 'An extra day', 'extra.name': p.extra.label ? lc(p.extra.label) : 'an extra day of coverage',
      'extra.line': p.extra.place ? 'An extra day of coverage at ' + p.extra.place + '.' : 'For a rehearsal dinner or a celebration in the days around your wedding.'
    };
    p.films.forEach(function (f, i) {
      var n = 'f' + (i + 1), id = vimeoId(f.vimeo);
      T[n + '.id'] = id; T[n + '.names'] = f.names; T[n + '.and'] = String(f.names || '').replace(/\s*&\s*/g, ' and ');
      T[n + '.place'] = f.place; T[n + '.why'] = f.why; T[n + '.poster'] = f.poster || '';
    });
    var on = { highlight: p.film !== 'feature', feature: p.film === 'feature', day: !p.extra.on, extra: !!p.extra.on, raw: !!p.picks.raw };
    ['ceremony', 'toasts', 'complete', 'trailer', 'std'].forEach(function (k) { on[k] = !!p.picks[k]; });
    Object.keys(on).forEach(function (k) { T['c.' + k] = on[k] ? ' checked' : ''; });
    var flags = { rawAsked: !!p.rawAsked, second: !!p.second, dayTrip: trip, paidTravel: paid };

    var s = String(base).replace(/^\s*<!--[\s\S]*?-->\s*/, '');
    s = s.replace(/<!--if:(!?)(\w+)-->([\s\S]*?)<!--\/if:\1\2-->/g, function (m, not, k, body) { return (!!flags[k]) !== !!not ? body : ''; });
    s = s.replace(/\{\{([\w.]+)\}\}/g, function (m, k) { return k in T ? esc(T[k]) : ''; });

    /* the sum: the checked picks in page order, like update() in the page */
    var build = (s.match(/<section class="part build"[\s\S]*?<\/section>/) || [''])[0];
    var total = Number(T.travelBase), names = [], from = false, film = p.film === 'feature' ? 'feature' : 'highlight';
    (build.match(/<input [^>]*>/g) || []).forEach(function (tag) {
      if (!/\schecked[\s>]/.test(tag)) return;
      var at = function (n) { var m = tag.match(new RegExp('\\s' + n + '="([^"]*)"')); return m ? m[1].replace(/&amp;/g, '&') : null; };
      var cost = at('data-cost'); if (cost == null) return;
      if (at('data-incl') === film) { names.push(at('data-name')); return; }
      total += Number(cost); names.push(at('data-name'));
      if (/\sdata-from[\s>=]/.test(tag) || at('name') === 'b-film') from = true;
    });
    names = names.slice(0, 1).concat(T.always.split('|'), names.slice(1), T.last ? [T.last] : []);
    s = s.replace('<p class="k" id="b-from"></p>', '<p class="k" id="b-from">' + (from ? 'Starting at' : 'Total') + '</p>')
      .replace('<p class="num" id="b-total"></p>', '<p class="num" id="b-total">' + money(total) + '</p>')
      .replace('<p class="what" id="b-what"></p>', '<p class="what" id="b-what">' + esc('This includes ' + joinList(names) + '.') + '</p>');
    return s;
  }

  /* what's missing before it can go live */
  function check(profile) {
    var p = norm(profile), miss = [];
    if (!p.a || !p.b) miss.push('both first names');
    if (!day(p.date).date) miss.push('the wedding date');
    if (!p.venue) miss.push('the venue');
    if (!p.hello) miss.push('the line from their inquiry');
    p.films.forEach(function (f, i) { if (!vimeoId(f.vimeo) || !f.names || !f.place || !f.why) miss.push('film ' + (i + 1)); });
    if (p.travel.mode === 'paid' && !(Number(p.travel.cost) > 0)) miss.push('the travel figure');
    return miss;
  }

  /* the Vimeo still for a film, from Vimeo's oEmbed (it answers any site) */
  function poster(v) {
    var id = vimeoId(v);
    if (!id) return Promise.resolve('');
    return fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent('https://vimeo.com/' + id) + '&width=1280').then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { return j.thumbnail_url || ''; }, function () { return ''; });
  }

  /* ---------- the Squarespace code block (a port of docs/mockups/couple-guide-to-squarespace.py) ---------- */
  function scopeSel(sel) {
    sel = sel.trim();
    if (sel.indexOf(':has(.cg)') > -1) return sel;
    if (sel === ':root' || sel === 'html' || sel === 'body') return '.cg';
    if (sel.indexOf('body::before') === 0) return null;
    if (sel === '*') return '.cg, .cg *';
    sel = sel.replace(/^(html|body)\s+/, '');
    sel = sel.replace(/(?<![\w-])header(?=[.#])/g, '');
    if (/(?<![\w.#-])header(?![\w-])/.test(sel)) throw new Error('a bare header selector (' + sel + ') has nothing to match once header is a div; give it a class');
    return '.cg ' + sel;
  }
  function scopeRules(block) {
    var out = [], i = 0;
    while (i < block.length) {
      var j = block.indexOf('{', i);
      if (j < 0) { out.push(block.slice(i)); break; }
      var pre = block.slice(i, j), t = pre.trim();
      if (t.indexOf('@media') === 0 || t.indexOf('@keyframes') === 0) {
        var depth = 1, k = j + 1;
        while (depth) { var ch = block[k]; if (ch === '{') depth++; else if (ch === '}') depth--; k++; }
        var inner = block.slice(j + 1, k - 1);
        if (t.indexOf('@media') === 0) inner = scopeRules(inner);
        out.push(pre + '{' + inner + '}');
        i = k; continue;
      }
      var e = block.indexOf('}', j), comment = '', m = pre.match(/^(\s*\/\*[\s\S]*?\*\/\s*)/);
      if (m) { comment = m[1]; pre = pre.slice(m[0].length); }
      var sels = pre.split(',').map(scopeSel).filter(Boolean);
      if (sels.length) out.push(comment + sels.join(', ') + '{' + block.slice(j + 1, e) + '}\n');
      i = e + 1;
    }
    return out.join('');
  }
  function squarespace(guide) {
    var s = String(guide).replace(/^<title>.*?<\/title>\n/m, '').replace(/^<meta name="(?:claude:[^"]*|robots)"[^>]*>\n/gm, '').replace(/<footer>[\s\S]*?<\/footer>\n/, '');
    s = s.replace(/<script type="application\/json" id="proposal-data">[\s\S]*?<\/script>\n?/, '');
    var at = s.indexOf('<style>'), head = s.slice(0, at), rest = s.slice(at + 7), end = rest.indexOf('</style>');
    var css = rest.slice(0, end), body = rest.slice(end + 8);
    body = body.replace(/<header\b/g, '<div').split('</header>').join('</div>');
    var scoped = scopeRules(css) + '\n.cg{font-size:18px; line-height:1.65; padding-bottom:40px}\n';
    scoped = scoped.split('antialiased; overflow-x:hidden}').join('antialiased; overflow-x:clip}');
    var cut = body.indexOf('<script>');
    var html = head.trim() + '\n<style>' + scoped + '</style>\n<div class="cg">' + body.slice(0, cut).trim() + '</div>\n<script>' + body.slice(cut + 8);
    return html.split("querySelectorAll('.player')").join("querySelectorAll('.cg .player')");
  }

  function meta(profile) {
    var p = norm(profile), names = p.a + ' & ' + p.b;
    return {
      urlId: slug(p.a) + '-and-' + slug(p.b), title: names, navigationTitle: names, seoTitle: 'A guide for ' + names,
      seoDescription: 'Films, prices and answers for ' + p.a + ' and ' + p.b + "'s " + (p.town || p.venue) + ' wedding, from Mac Wedding Films.'
    };
  }
  function load(url) { return fetch((url || BASE) + '?x=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('base ' + r.status); return r.text(); }); }

  /* ---------- live on macweddingfilms.com: run from the Squarespace editor tab (falcon-fennel-ska6.squarespace.com) ----------
     Makes the page the first time (switched on, out of the menu and the sitemap, NOINDEX), or replaces the code block of the one
     already at that address. The section is copied from Kevin & Kelly's guide with fresh ids, and Kevin & Kelly is checked unchanged. */
  var MODEL = '6af61455007d654161fa91a3';
  var KEEP = ['backgroundSource', 'enabled', 'starred', 'type', 'description', 'folder', 'dropdown', 'homepage', 'typeName', 'regionName', 'synchronizing', 'iTunesEnabled', 'categoryPagesSeoHidden', 'tagPagesSeoHidden', 'headerFooterVisibilitySettings', 'qrCodeEnabled', 'pagePermissionType', 'typeLabel', 'passwordProtected', 'draft'];
  function sha(s) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }); }
  function sorted(o) { return JSON.stringify(o, function (k, v) { return v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce(function (m, x) { m[x] = v[x]; return m; }, {}) : v; }); }
  /* one page on a brand's Squarespace site, from its editor tab: spec { urlId, title, navigationTitle, seoTitle, seoDescription, html,
     model (collection id) or modelUrlId, site, drop: [collection settings not to copy from the model] } */
  function livePage(spec, opts) {
    opts = opts || {};
    var crumb = (document.cookie.match(/(?:^|; )crumb=([^;]+)/) || [])[1];
    if (!crumb || !/squarespace\.com$/.test(location.hostname)) return Promise.reject(new Error('run this from the Squarespace editor tab'));
    var H = { 'X-CSRF-Token': crumb }, HJ = { 'Content-Type': 'application/json', 'X-CSRF-Token': crumb };
    var M = spec, html = spec.html, out = { urlId: M.urlId };
    var j = function (u, o) { return fetch(u, o).then(function (r) { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); }); };
    var page = function (id) { return j('/api/pages/by-collection-id/' + id, { headers: H }); };
    var all = function () { return j('/api/commondata/GetCollections', { headers: H }).then(function (l) { var c = l && l.collections; if (!c || typeof c !== 'object') throw new Error('couldn’t read the page list, so nothing was made'); return Object.keys(c).map(function (k) { return c[k]; }); }); };
    var MODELID = spec.model, model, modelPage, id;
    return sha(html)
      .then(function (h) { out.sha = h; return all(); })
      .then(function (cols) {
        if (!MODELID) MODELID = (cols.filter(function (c) { return c && c.urlId === spec.modelUrlId; })[0] || {}).id;
        if (!MODELID) throw new Error('no model page at ' + spec.modelUrlId);
        var hit = cols.filter(function (c) { return c && c.urlId === M.urlId; })[0];
        if (hit) { id = hit.id; out.made = false; }
        return j('/api/commondata/GetCollectionSettings?collectionId=' + MODELID, { headers: H });
      })
      .then(function (k) { model = k; return page(MODELID); })
      .then(function (mp) {
        modelPage = mp; out.modelBefore = sorted(mp);
        if (id) return null;
        if (opts.dry) { out.made = 'would make'; return null; }
        var cd = {}; KEEP.forEach(function (x) { if (x in model && (spec.drop || []).indexOf(x) < 0) cd[x] = model[x]; });
        Object.assign(cd, { title: M.title, navigationTitle: M.navigationTitle || M.title, urlId: M.urlId, password: '', seoData: Object.assign({}, model.seoData || {}, { seoTitle: M.seoTitle || M.title, seoDescription: M.seoDescription || '', seoHidden: true }) });
        return j('/api/commondata/SaveCollectionSettings', { method: 'POST', headers: HJ, body: JSON.stringify({ collectionData: cd, memberAreaData: {} }) })
          .then(all)
          .then(function (c2) { id = (c2.filter(function (c) { return c && c.urlId === M.urlId; })[0] || {}).id; out.made = true; if (!id) throw new Error('made the page but can’t find it at ' + M.urlId); });
      })
      .then(function () {
        if (opts.dry) return { dry: true };
        return page(id).then(function (pg) {
          var sec = pg.regions[0].sections && pg.regions[0].sections[0];
          var gc = sec && sec.fluidEngineContext && sec.fluidEngineContext.gridContents;
          if (!gc || !gc[0] || !gc[0].content || !gc[0].content.value || !gc[0].content.value.value) {
            var hex = function (n) { return Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(n / 2)), function (b) { return b.toString(16).padStart(2, '0'); }).join(''); };
            sec = JSON.parse(JSON.stringify(modelPage.regions[0].sections[0]));
            sec.id = hex(24); delete sec.parentSectionId; sec.regionId = pg.regions[0].id; sec.fluidEngineContext.id = hex(24);
            sec.fluidEngineContext.gridContents = sec.fluidEngineContext.gridContents.slice(0, 1);
            sec.fluidEngineContext.gridContents[0].content.value.id = hex(20);
            pg.regions[0].sections = [sec];
            gc = sec.fluidEngineContext.gridContents;
          }
          var v = gc[0].content.value.value;
          out.unchanged = v.html === html;
          if (out.unchanged && !out.made) return null;
          v.html = html; if (v.wysiwyg) v.wysiwyg.source = html;
          return fetch('/api/pages/by-collection-id/' + id, { method: 'PUT', headers: HJ, body: JSON.stringify(pg) }).then(function (r) { out.put = r.status; });
        });
      })
      .then(function () { return opts.dry ? null : page(id); })
      .then(function (back) {
        if (!back) return null;
        out.id = id;
        return sha(back.regions[0].sections[0].fluidEngineContext.gridContents[0].content.value.value.html).then(function (h) { out.backSha = h; out.ok = h === out.sha; return page(MODELID); });
      })
      .then(function (mp) { if (mp) out.modelUnchanged = sorted(mp) === out.modelBefore; delete out.modelBefore; out.url = spec.site + M.urlId; return out; });
  }

  /* the couple guide on macweddingfilms.com (falcon-fennel-ska6), modelled on Kevin & Kelly's guide */
  function live(profile, opts) {
    opts = opts || {};
    var miss = check(profile); if (miss.length) return Promise.reject(new Error('the profile still needs ' + miss.join(', ')));
    var M = meta(profile), P = JSON.parse(JSON.stringify(profile));
    return Promise.all(P.films.map(function (f) { return f.poster ? f.poster : poster(f.vimeo).then(function (u) { f.poster = u; return u; }); }))
      .then(function () { return load(opts.base); })
      .then(function (base) { return livePage(Object.assign({}, M, { html: squarespace(fill(base, P)), model: MODEL, site: 'https://www.macweddingfilms.com/' }), opts); });
  }

  /* a Mac Films proposal on macfilmproductions.com (fish-iguana-lbw9), from the builder's published data (PCBuilder.data() or the
     proposal-data of its proposals page). Needs proposal.js loaded in the editor tab for PCProposal.squarespace. Modelled on the
     In Good Hands estimate page (Not Linked, hidden from search), with the site's header and footer kept. */
  function liveProposal(data, opts) {
    if (typeof PCProposal === 'undefined' || !PCProposal.squarespace) return Promise.reject(new Error('load https://portlandcontent.com/proposal.js in this tab first'));
    var name = (data.client && data.client.name) || data.pageTitle || data.slug;
    if (!/^[a-z0-9][a-z0-9-]{1,59}$/.test(data.slug || '')) return Promise.reject(new Error('the proposal needs its web address (slug)'));
    return livePage({ urlId: data.slug, title: data.pageTitle || name, navigationTitle: name, seoTitle: (data.title && data.title.kicker) || ('A plan for ' + name),
      seoDescription: data.description || ('A plan for ' + name + ' from Mac Films.'), html: PCProposal.squarespace(data), modelUrlId: (opts && opts.modelUrlId) || 'in-good-hands-estimate',
      site: 'https://www.macfilmproductions.com/', drop: ['headerFooterVisibilitySettings'] }, opts);
  }

  root.CoupleGuide = { blank: blank, norm: norm, fill: fill, check: check, poster: poster, squarespace: squarespace, meta: meta, load: load, live: live, livePage: livePage, liveProposal: liveProposal, base: BASE };
})(typeof window !== 'undefined' ? window : this);
