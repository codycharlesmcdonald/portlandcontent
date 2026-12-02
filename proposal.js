/* Portland Content proposals, made in /builder (Cody, Nov 25, Lead Gen to-do 10548649218: "A seems great!").
   A published proposal is a small page holding its data in <script id="proposal-data" type="application/json">.
   This file draws it in the pitch page look (Hardstyle, Vivian Lee) and runs the picks, the total, the calendar and the send form.
   The builder calls PCProposal.render(data, el) for its live preview, and PCProposal.shell(data) for the page it publishes. */
(function (root) {
  'use strict';

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var FONTS = {
    serif: { link: 'family=DM+Serif+Display:ital@0;1&family=Figtree:wght@400;500;600', display: '"DM Serif Display", Georgia, "Times New Roman", serif', body: '"Figtree", "Helvetica Neue", Arial, sans-serif' },
    bodoni: { link: 'family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..600&family=Hanken+Grotesk:wght@400;500;600', display: '"Bodoni Moda", Didot, Georgia, serif', body: '"Hanken Grotesk", "Helvetica Neue", Arial, sans-serif' },
    mwf: { link: 'family=Fraunces:ital,opsz,wght@0,9..144,300..500;1,9..144,300..500&family=Figtree:wght@400;500;600', display: '"Fraunces", Georgia, serif', body: '"Figtree", "Helvetica Neue", Arial, sans-serif' },
    mulish: { link: 'family=Mulish:ital,wght@0,400..800;1,400..700&family=Figtree:wght@400;500;600', display: '"Mulish", "Helvetica Neue", Arial, sans-serif', body: '"Figtree", "Helvetica Neue", Arial, sans-serif' },
    baskerville: { link: 'family=Baskervville:ital@0;1&family=Nunito+Sans:wght@400;600', display: '"Baskervville", Baskerville, Georgia, serif', body: '"Nunito Sans", "Helvetica Neue", Arial, sans-serif' },
    figtree: { link: 'family=Figtree:ital,wght@0,400..700;1,400..600', display: '"Figtree", "Helvetica Neue", Arial, sans-serif', body: '"Figtree", "Helvetica Neue", Arial, sans-serif' },
    archivo: { link: 'family=Archivo:ital,wdth,wght@0,62..125,400..900;1,62..125,400..700', display: '"Archivo", "Arial Narrow", "Helvetica Neue", Arial, sans-serif', body: '"Archivo", "Helvetica Neue", Arial, sans-serif' },
    fraunces: { link: 'family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Instrument+Sans:wght@400;500;600', display: '"Fraunces", Georgia, serif', body: '"Instrument Sans", "Helvetica Neue", Arial, sans-serif' }
  };
  /* MOCKUP-RULES: these near-blacks never go on a brand page */
  /* Named designs (Cody, comment 10548797840: "name the different designs that we make ourselves and incorporate them back into the builder as a design choice selector").
     Each is a layer in proposal.css (.pcp.d-<id>) over the same fields. colors are the page it came from, offered in the builder, never forced. */
  var DESIGNS = {
    hardstyle: { name: 'Hardstyle', line: 'A bold dark pitch for a business we know, with the ideas beside the year and the total beside the picks.', from: 'hardstyle2027', fonts: 'serif', colors: { bg: '#0B0B0B', ink: '#F4F2EE', accent: '#EE1D52', accent2: '#D9B45A' } },
    vivianlee: { name: 'Vivian Lee', line: 'A quiet, elegant proposal for a nonprofit or an event, centered, with fine rules and lots of air.', from: 'vivianleefoundation', fonts: 'bodoni', colors: { bg: '#EEF0EA', ink: '#232823', accent: '#4C6A53', accent2: '#E9CB93' } },
    maxbp: { name: 'MaxBP', line: 'A day-in-the-life pitch for a product or a founder, big sans type on a deep color.', from: 'maxbp', fonts: 'mulish', colors: { bg: '#1F423C', ink: '#FFFFFF', accent: '#F6C344', accent2: '#132B27' } },
    embrace: { name: 'Embrace', line: 'A warm editorial plan for a studio or shop with a story to tell, set like a magazine.', from: 'peekabooboudoir', fonts: 'baskerville', colors: { bg: '#FFFFFF', ink: '#14212A', accent: '#9D5A31', accent2: '#F0C29E' } },
    reel: { name: 'Reel', line: 'A pitch deck in motion for a client with footage to show: the title beside a tall film, a drifting strip of stills, and a still with each idea.', from: 'jumbos2027', fonts: 'archivo', colors: { bg: '#0A0E14', ink: '#F2F0EB', accent: '#FF5A36', accent2: '#7FB8FF' } },
    roku: { name: 'Roku', line: 'One ad or spot pitched like a film, with the title over the still.', from: 'wenatcheeroku', fonts: 'bodoni', colors: { bg: '#0F1115', ink: '#F1EDE6', accent: '#F0B35A', accent2: '#6C8CFF' } },
    plan: { name: 'Plan page', line: 'A content plan for a client we already film for, as numbered steps in one plain column (Real Estate Rob, LucidWild, Wow and Flutterville).', from: 'realestaterobpdx', fonts: 'serif', colors: { bg: '#0B0B0B', ink: '#F4F2EE', accent: '#EE1D52', accent2: '#B4B0A8' } },
    editorial: { name: 'Editorial scroll', line: 'Rob plan direction A: one long read with the picks inline and a slim total bar that follows you.', from: 'rob-plan-directions', fonts: 'serif', colors: null },
    couple: { name: 'Couple guide', line: 'The Claudia & Eddy guide: a helpful page for a couple, more answers than pitch, light and soft.', from: 'claudia-and-eddy', fonts: 'mwf', colors: { bg: '#F3F3F3', ink: '#06203F', accent: '#A55E46', accent2: '#F0D1B5' } },
    estimate: { name: 'Production estimate', line: 'The In Good Hands estimate: a Mac Films production laid out as a clear, priced plan in black and yellow.', from: 'igh-estimate', fonts: 'serif', colors: { bg: '#000000', ink: '#FFFFFF', accent: '#F5D33D', accent2: '#82888F' } }
  };
  var BANNED = ['#100f0e', '#0e0d0b', '#16140f', '#15140f', '#16120a'];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* *word* in a heading becomes the accent word */
  function em(s) { return esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>'); }
  /* whole dollars unless the calc has cents (Jumbo's 2027, 11,307.50, Nov 30) */
  function money(n) { var r = Math.round(n * 100) / 100, c = Math.abs(r - Math.round(r)) > 0.001; return '$' + r.toLocaleString('en-US', { minimumFractionDigits: c ? 2 : 0, maximumFractionDigits: c ? 2 : 0 }); }
  function ten(n) { return Math.round(n / 10) * 10; }
  function hex(c, d) { c = String(c || '').trim(); return /^#[0-9a-f]{6}$/i.test(c) && BANNED.indexOf(c.toLowerCase()) < 0 ? c : d; }
  function list(a) { return Array.isArray(a) ? a : []; }
  function joinAnd(a) { return a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + (a.length > 2 ? ',' : '') + ' and ' + a[a.length - 1]; }

  /* copy that follows the picks (Jumbo's QC, Nov 30): {count:Pick name} is the count in words ({Count:...} capitalized),
     {if Pick name}...{/if} shows only while the pick is in, {if !Pick name} while it's out, A+B needs both, and Pick name>1 (or <, =) checks the count */
  var WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function live(s) { return /\{(if |count:|Count:)/.test(String(s || '')); }
  function follow(s, n) {
    s = String(s || '');
    var re = /\{if (!?)([^{}]+?)\}((?:(?!\{if )[\s\S])*?)\{\/if\}/, g = 0;
    while (re.test(s) && g++ < 50) s = s.replace(re, function (_, neg, keys, body) { var on = keys.split('+').every(function (k) { var m = k.match(/^(.*?)\s*([<>=])\s*(\d+)\s*$/); if (!m) return k.trim().charAt(0) === '!' ? !(n(k.trim().slice(1)) > 0) : n(k) > 0; var c = n(m[1]), v = Number(m[3]); return m[2] === '>' ? c > v : m[2] === '<' ? c < v : c === v; }); return (neg ? !on : on) ? body : ''; });
    s = s.replace(/\{(count|Count):([^{}]+)\}/g, function (_, k, key) { var c = n(key), w = WORDS[c] != null ? WORDS[c] : String(c); return k === 'Count' ? w.charAt(0).toUpperCase() + w.slice(1) : w; });
    return s.replace(/[ \t]{2,}/g, ' ').replace(/ +([.,;])/g, '$1');
  }
  function prose(t) { return String(t || '').split(/\n\s*\n/).filter(function (x) { return x.trim(); }).map(function (x) { return '<p>' + esc(x.trim()) + '</p>'; }).join(''); }
  /* "1 × club films" reads "1 × club film" */
  function one(name) { return name.replace(/ies$/, 'y').replace(/(ch|sh|ss|x)es$/, '$1').replace(/([^s])s$/, '$1'); }

  /* vimeo.com/ID/HASH, vimeo.com/ID?h=HASH or player.vimeo.com/video/ID?h=HASH */
  function vimeo(url) {
    var m = String(url || '').match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?(?:[^#]*[?&]h=([0-9a-f]+))?/i);
    if (!m) return null;
    var h = m[2] || m[3] || '';
    return { id: m[1], h: h, page: 'https://vimeo.com/' + m[1] + (h ? '/' + h : ''), player: 'https://player.vimeo.com/video/' + m[1] + '?' + (h ? 'h=' + h + '&' : '') };
  }

  function defaults(d) {
    d = d || {};
    d.client = d.client || {}; d.brand = d.brand || {}; d.title = d.title || {}; d.lede = d.lede || {};
    d.picks = d.picks || {}; d.calendar = d.calendar || {}; d.close = d.close || {}; d.send = d.send || {};
    return d;
  }

  /* a calc price keeps its cents; a month to month price (factor above 1) rounds to the dollar */
  function priced(it, plan) { var f = plan ? Number(plan.factor) || 1 : 1, v = (Number(it.price) || 0) * f; return f === 1 ? Math.round(v * 100) / 100 : Math.round(v); }
  function count(it) { return it.type === 'fixed' ? 1 : it.type === 'qty' ? (Number(it.val) || 0) : (it.val ? 1 : 0); }

  /* ---------- the page ---------- */
  function render(data, el) {
    var d = defaults(JSON.parse(JSON.stringify(data)));
    var b = d.brand, f = FONTS[b.fonts] || FONTS.serif;
    var bg = hex(b.bg, '#0B0B0B'), ink = hex(b.ink, '#F4F2EE'), acc = hex(b.accent, '#EE1D52'), acc2 = hex(b.accent2, '#D9B45A');
    var items = list(d.picks.items).filter(function (it) { return it && it.name; });
    items.forEach(function (it, i) { it.id = it.id || 'p' + i; if (it.type === 'qty') { it.min = Number(it.min) || 0; it.max = Math.max(it.min, Number(it.max) || 10); it.val = Math.min(it.max, Math.max(it.min, Number(it.val) || 0)); it.def = it.val || 1; } else if (it.type === 'on') { it.def = 1; } });
    var BY = {}; items.forEach(function (it) { BY[it.id] = it; });
    var allPlans = list(d.picks.plans).filter(Boolean), plans = allPlans.filter(function (p) { return p.label; });
    /* one plan with no label is the plain price: keep its note (the hold date and license line), drop only the plan switch */
    if (!plans.length) plans = [{ label: '', factor: 1, note: (allPlans[0] && allPlans[0].note) || '', months: (allPlans[0] && allPlans[0].months) || 0 }];
    var pk = d.packages || {}, packs = list(pk.items).filter(function (x) { return x && x.name; });
    var S = { plan: 0, pack: packs.length ? Math.min(Math.max(0, Number(pk.pick) || 0), packs.length - 1) : -1 };
    var sections = list(d.sections).filter(function (x) { return x && (x.heading || x.text); });
    var cal = d.calendar, calItems = list(cal.items).filter(function (c) { return c && c.title; });
    var films = list(d.films).filter(function (x) { return x && (x.title || x.vimeo); });
    var ideas = list(d.ideas).filter(function (x) { return x && x.title; });
    var qs = list(d.questions).filter(function (q) { return q && String(q).trim(); });
    var name = d.client.name || 'Your proposal';

    /* text on an accent fill: black or white, whichever reads better by WCAG contrast (orange and pink accents take black) */
    var lum = function (c) { var n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0); };
    var onAcc = (lum(acc) + 0.05) / 0.05 >= 1.05 / (lum(acc) + 0.05) ? '#000000' : '#FFFFFF';
    var css = ':root{--bg:' + bg + ';--ink:' + ink + ';--accent:' + acc + ';--accent-2:' + acc2 + ';--on-accent:' + onAcc + ';--display:' + f.display + ';--body:' + f.body + '}';
    var h = [];
    h.push('<style>' + css + '</style>');
    h.push('<header class="wrap mast"><span>' + (b.logo ? '<img class="logo" src="' + esc(b.logo) + '" alt="' + esc(name) + ' logo">' : '') + '<b>' + esc(d.studio || 'Portland Content') + '</b> for ' + esc(name) + '</span>' + (d.client.prepared ? '<span>' + esc(d.client.prepared) + '</span>' : '') + '</header>');
    h.push('<section class="wrap title">' + (d.title.kicker ? '<p class="for">' + esc(d.title.kicker) + '</p>' : '') + '<h1>' + em(d.title.name || name) + '</h1></section>');
    var hv = vimeo(b.video);
    if (b.image) h.push('<div class="art"><div class="still"><img src="' + esc(b.image) + '" alt="' + esc(b.imageAlt || '') + '">' + (hv ? '<span class="loop" data-loop="' + esc(hv.player) + '" data-page="' + esc(hv.page) + '"></span>' : '') + '</div></div>');

    var jumps = [];
    if (ideas.length) jumps.push(['ideas', d.ideasLabel || 'Ideas for the year']);
    if (cal.mode && cal.mode !== 'none' && calItems.length) jumps.push(['year', cal.label || (cal.mode === 'year' ? 'How the year runs' : 'The calendar')]);
    if (items.length || packs.length) jumps.push(['build', d.picks.label || 'Build your year']);
    if (films.length) jumps.push(['films', d.filmsLabel || 'Films we made']);
    jumps.push(['talk', 'Book a time to talk']);
    h.push('<nav class="jump" aria-label="On this page"><div class="wrap">' + jumps.map(function (j) { return '<a href="#' + j[0] + '">' + esc(j[1]) + '</a>'; }).join('') + '</div></nav>');

    h.push('<main><article class="wrap view">');
    if (d.lede.headline || list(d.lede.paras).length) {
      h.push('<div class="lede"><h2>' + em(d.lede.headline || '') + '</h2><div>' + list(d.lede.paras).filter(Boolean).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div>');
    }
    /* a strip of stills that drifts across the page (the Reel design shows it; one image link per line in the builder) */
    var reel = String(b.reel || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (reel.length) {
      var frames = reel.map(function (src) { return '<img src="' + esc(src) + '" alt="">'; }).join('');
      h.push('</article></main><div class="reel" aria-hidden="true"><div class="track">' + frames + frames + '</div></div><main><article class="wrap view rest">');
    }
    /* Reel's full-bleed image grounds behind the ideas and the close, so no section is the plain page colour
       (Cody, Nov 30: "this bland boring background would have never made it as a slide in the pitch studio decks").
       The builder's Slide grounds list wins; with none, two stills from the strip. */
    var slides = String(b.slides || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!slides.length && reel.length) slides = [reel[Math.min(2, reel.length - 1)], reel[Math.min(5, reel.length - 1)]];
    if (slides.length) h.push('<style>.pcp.d-reel{--slide-a:url("' + esc(slides[0]) + '");--slide-b:url("' + esc(slides[1] || slides[0]) + '")}</style>');

    var duo = ideas.length && cal.mode === 'year' && calItems.length;
    if (duo) h.push('<div class="duo">');
    if (ideas.length) {
      h.push('<section class="sec" id="ideas"><p class="label">' + esc(d.ideasLabel || 'Ideas for the year') + '</p><ol class="ideas">' + ideas.map(function (x, i) {
        return '<li' + (x.image ? ' class="has-img"' : '') + '>' + (x.image ? '<img class="ii" src="' + esc(x.image) + '" alt="" loading="lazy">' : '') + '<span class="n">' + (i + 1) + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.text || '') + '</p></li>';
      }).join('') + '</ol></section>');
    }
    if (cal.mode === 'year' && calItems.length) {
      h.push('<section class="sec" id="year"><p class="label">' + esc(cal.label || 'How the year runs') + '</p><div class="cal12" id="cal12"></div>' +
        '<p class="calkey"><span class="e shoot">Shoots</span><span class="e batch">Deliveries</span><span class="p"><i></i>Posts</span><span class="e out">Not in your plan yet</span>' + (items.length ? '<span class="hint">Tap anything to add it or take it out.</span>' : '') + '</p>' +
        '<p class="calnote" id="caladd" aria-live="polite"></p>' + (cal.note ? '<p class="calnote">' + esc(cal.note) + '</p>' : '') + '</section>');
    }
    if (duo) h.push('</div>');
    /* a band of small moving tiles (Reel; Frameset's loops, which top out near 400 px wide, so they stay tile sized;
       Cody, Nov 30: "use the loops") */
    var loops = String(b.loops || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (loops.length) h.push('<div class="loops" aria-hidden="true">' + loops.map(function (src) { return '<img src="' + esc(src) + '" alt="">'; }).join('') + '</div>');
    if (cal.mode === 'dates' && calItems.length) {
      h.push('<section class="sec" id="year"><p class="label">' + esc(cal.label || 'The calendar') + '</p><ol class="line" id="line"></ol>' + (cal.note ? '<p class="calnote">' + esc(cal.note) + '</p>' : '') + '</section>');
    }

    var nOf = function (k) { var it = BY[String(k).trim()]; k = String(k).trim().toLowerCase(); it = it || items.filter(function (x) { return x.name.trim().toLowerCase() === k; })[0]; return it ? count(it) : 0; };
    d._live = [];
    sections.forEach(function (x, i) {
      var lv = live(x.text); if (lv) d._live.push({ i: i, text: x.text });
      h.push('<section class="sec">' + (x.heading ? '<p class="label">' + esc(x.heading) + '</p>' : '') + '<div class="prose"' + (lv ? ' id="sec' + i + '"' : '') + '>' + prose(lv ? follow(x.text, nOf) : x.text) + '</div></section>');
    });
    d._nOf = nOf;
    if (items.length || packs.length) {
      h.push('<section class="sec" id="build"><p class="label">' + esc(d.picks.label || 'Build your year') + '</p>');
      if (plans.length > 1) {
        h.push('<div class="plan" role="radiogroup" aria-label="Plan">' + plans.map(function (p, i) {
          return '<label><input type="radio" name="plan" value="' + i + '"' + (i === 0 ? ' checked' : '') + '><span>' + esc(p.label) + '</span></label>';
        }).join('') + '</div><p class="save" id="save" aria-live="polite"></p>');
      }
      h.push('<div class="bgrid"><div class="picks"><div class="fbar" aria-hidden="true"><span class="k">' + esc(d.picks.totalLabel || 'Your total') + '</span><span class="fs" id="fsum"></span><span class="fm" id="fmo"></span></div>');
      if (packs.length) {
        h.push((pk.label ? '<p class="sub">' + esc(pk.label) + '</p>' : '') + '<div class="packs" role="radiogroup" aria-label="' + esc(pk.label || 'Packages') + '" style="--n:' + packs.length + '">' + packs.map(function (x, i) {
          var dl = String(x.deliverables || '').split(/\n/).map(function (t) { return t.trim(); }).filter(Boolean);
          return '<label class="pack"><input type="radio" name="pack" value="' + i + '"' + (i === S.pack ? ' checked' : '') + '><span class="pk"><span class="pn">' + esc(x.name) + (x.recommended ? ' <span class="tag">Recommended</span>' : '') + '</span><span class="pp" data-pp="' + i + '"></span>' +
            '<span class="pd">' + (dl.length ? '<ul>' + dl.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') + '</span><span class="pnote">' + esc(x.note || '') + '</span></span></label>';
        }).join('') + '</div>' + (items.length ? '<p class="sub">' + esc(d.picks.addLabel || 'Add to the year') + '</p>' : ''));
      }
      h.push('<ul class="pick" id="pick">');
      items.forEach(function (it) {
        var ctl = it.type === 'fixed' ? '<span class="inc">Included</span>'
          : it.type === 'qty' ? '<span class="step"><button type="button" data-d="-1" aria-label="Fewer: ' + esc(it.name) + '">&minus;</button><output aria-live="polite">' + it.val + '</output><button type="button" data-d="1" aria-label="More: ' + esc(it.name) + '">+</button></span>'
          : '<input class="sw" type="checkbox" role="switch" aria-label="' + esc(it.name) + '"' + (it.val ? ' checked' : '') + '>';
        h.push('<li id="r-' + esc(it.id) + '" data-id="' + esc(it.id) + '"><div class="txt"><h3>' + esc(it.name) + '</h3>' + (it.desc || it.type === 'qty' ? '<p class="d">' + esc(it.desc || '') + (it.type === 'qty' ? ' <span class="each"></span>' : '') + '</p>' : '') + '</div><div class="ctl">' + ctl + '</div><div class="amt"></div></li>');
      });
      h.push('</ul></div><aside class="total" aria-live="polite"><div><div class="k">' + esc(d.picks.totalLabel || 'Your total') + '</div><p class="what" id="what"></p></div><div><div class="sum" id="sum"></div><span class="mo" id="mo"></span></div><p class="notes" id="pay"></p></aside></div>');
      h.push(sendForm(d, qs));
      h.push('</section>');
    } else if (qs.length) {
      h.push('<section class="sec" id="build">' + sendForm(d, qs) + '</section>');
    }

    if (films.length) {
      h.push('<section class="sec" id="films"><p class="label">' + esc(d.filmsLabel || 'Films we made') + '</p><div class="films">' + films.map(function (x) {
        var v = vimeo(x.vimeo), href = v ? v.page : x.vimeo;
        /* a film with no link yet (not on Vimeo) shows its still and words, with nothing to click (Jumbo's 2027, Nov 30) */
        if (!href) return '<figure><span class="v">' + '<img src="' + esc(x.thumb || '') + '" alt="' + esc(x.alt || x.title || '') + '" loading="lazy"></span>' +
          '<figcaption><h3>' + esc(x.title || '') + '</h3>' + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '</figcaption></figure>';
        return '<figure><a class="v" ' + (v ? 'data-embed="' + esc(v.player) + '" data-vid="' + esc(v.id) + '" ' : '') + 'href="' + esc(href) + '" target="_blank" rel="noopener">' +
          '<img src="' + esc(x.thumb || '') + '" alt="' + esc(x.alt || x.title || '') + '" loading="lazy"' + (x.thumb ? '' : ' data-auto="1"') + '></a>' +
          '<figcaption><h3>' + esc(x.title || '') + '</h3>' + (x.text ? '<p>' + esc(x.text) + '</p>' : '') + '<a class="watch" href="' + esc(href) + '" target="_blank" rel="noopener">Watch the film</a></figcaption></figure>';
      }).join('') + '</div></section>');
    }
    if (d.delivery) h.push('<section class="sec"><p class="label">' + esc(d.deliveryLabel || 'How you get everything') + '</p><p class="terms">' + esc(d.delivery) + '</p></section>');
    h.push('</article></main>');

    var c = d.close, phone = c.phone || '(503) 568-1199', mail = c.email || 'cody@macfilmproductions.com';
    h.push('<section class="close" id="talk"><div class="wrap"><div><h2>' + em(c.heading || 'Let’s grab a coffee and talk through the year') + '</h2>' + (c.text ? '<p>' + esc(c.text) + '</p>' : '') + '</div>' +
      '<div class="contact">' + (c.calendly ? '<a class="btn" href="' + esc(c.calendly) + '" target="_blank" rel="noopener">Book a time to talk</a>' : '') +
      '<span class="line2">' + esc(c.name || 'Cody McDonald') + ', ' + esc(phone) + '</span><span class="line2"><a href="mailto:' + esc(mail) + '">' + esc(mail) + '</a></span></div>' +
      (c.calendly ? '<div class="cal" id="calendly"></div>' : '') + '</div></section>');
    h.push('<footer class="wrap foot"><span>' + esc(d.studio || 'Portland Content') + ', Portland, Oregon</span><span>' + esc(d.studioSite || 'portlandcontent.com') + '</span></footer>');

    el.innerHTML = h.join('');
    el.classList.add('pcp'); [].slice.call(el.classList).forEach(function (c) { if (/^d-/.test(c)) el.classList.remove(c); }); el.classList.add('d-' + (DESIGNS[d.design] ? d.design : 'hardstyle'));
    wire(el, d, items, BY, plans, calItems, cal, qs, mail, S, packs);
  }

  function sendForm(d, qs) {
    return '<form class="send" id="send" novalidate>' + (qs.length ? '<p class="qhead">' + esc(d.questionsLabel || 'Questions that shape the plan') + '</p>' : '') +
      qs.map(function (q, i) { return '<label class="q">' + esc(q) + '<textarea name="q' + (i + 1) + '" rows="2"></textarea></label>'; }).join('') +
      '<div class="who"><label>Your name<input type="text" name="name" autocomplete="name" required></label><label>Your email<input type="email" name="email" autocomplete="email" required></label></div>' +
      '<button class="btn" type="submit">' + esc(d.send.button || 'Send me your picks') + '</button><p class="sent" id="sent" aria-live="polite"></p></form>';
  }

  /* ---------- what moves ---------- */
  function wire(el, d, items, BY, plans, calItems, cal, qs, mail, S, packs) {
    function $(id) { return el.querySelector('#' + id); }
    function getPlan() { return S.plan; }
    function plan() { return plans[S.plan] || plans[0]; }
    function pack() { return S.pack > -1 ? packs[S.pack] : null; }
    function total(p) { var k = pack(); return (k ? priced(k, p) : 0) + items.reduce(function (s, it) { return s + count(it) * priced(it, p); }, 0); }
    function fill(s, t, p) {
      return String(s || '').replace(/\{total\}/g, money(t)).replace(/\{month\}/g, money(ten(t / (Number(p.months) || 12)))).replace(/\{hold\}/g, d.picks.hold || '');
    }

    function paint() {
      var p = plan(), t = total(p);
      items.forEach(function (it) {
        var li = $('r-' + it.id); if (!li) return;
        var n = count(it), u = priced(it, p);
        li.classList.toggle('off', n === 0);
        li.querySelector('.amt').textContent = n ? money(n * u) : money(0);
        if (it.type === 'qty') {
          li.querySelector('output').textContent = it.val;
          li.querySelector('[data-d="-1"]').disabled = it.val <= it.min;
          li.querySelector('[data-d="1"]').disabled = it.val >= it.max;
          var e = li.querySelector('.each'); if (e) e.textContent = money(u) + ' ' + (it.unit ? 'per ' + it.unit : 'each') + '.';
        }
        var sw = li.querySelector('.sw'); if (sw) sw.checked = !!it.val;
      });
      [].forEach.call(el.querySelectorAll('[data-pp]'), function (x) { x.textContent = money(priced(packs[Number(x.getAttribute('data-pp'))], p)); });
      /* only the first letter drops, so names like Jumbo’s, January or Park Play keep their capitals (Nov 30) */
      var lc = function (n) { return /^[A-Z][a-z’']/.test(n) ? n.charAt(0).toLowerCase() + n.slice(1) : n; };
      /* a single thing reads "the shoot day in January"; names that open with your, the, a or our keep theirs */
      var the = function (n) { n = lc(n); return /^(the|your|a|an|our)\s/i.test(n) ? n : 'the ' + n; };
      var names = items.filter(function (it) { return count(it) > 0; }).map(function (it) { return it.type === 'qty' ? it.val + ' × ' + (it.val === 1 ? one(lc(it.name)) : lc(it.name)) : the(it.name); });
      if (pack()) names.unshift(the(pack().name));
      (d._live || []).forEach(function (s) { var x = $('sec' + s.i); if (x) x.innerHTML = prose(follow(s.text, d._nOf)); });
      if ($('what')) $('what').textContent = names.length ? 'This includes ' + joinAnd(names) + '.' : 'Pick anything above to build the plan.';
      /* the Reel total counts to its new figure */
      if ($('sum')) {
        var se = $('sum'), from = Number(se.getAttribute('data-v')), reelOn = el.classList.contains('d-reel') && !(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
        se.setAttribute('data-v', t);
        if (reelOn && !isNaN(from) && se.textContent && from !== t) {
          var t0 = performance.now(), go = function (now) { var k = Math.min(1, (now - t0) / 450), e = 1 - Math.pow(1 - k, 3), v = from + (t - from) * e; se.textContent = money(k < 1 ? Math.round(v) : t); if (k < 1) requestAnimationFrame(go); };
          requestAnimationFrame(go);
        } else se.textContent = money(t);
      }
      if ($('fsum')) $('fsum').textContent = money(t);
      var mo = Number(p.months) > 1 ? 'About ' + money(ten(t / Number(p.months))) + ' a month' : '';
      if ($('mo')) $('mo').textContent = mo;
      if ($('fmo')) $('fmo').textContent = mo;
      if ($('pay')) $('pay').textContent = fill(p.note, t, p);
      if ($('save')) {
        var best = total(plans[0]), cur = t;
        $('save').textContent = getPlan() === 0 && plans.length > 1 ? (total(plans[1]) > best ? 'You save ' + money(total(plans[1]) - best) + ' with the ' + plans[0].label.toLowerCase() + '.' : '') : (cur > best ? 'The ' + plans[0].label.toLowerCase() + ' saves ' + money(cur - best) + '.' : '');
      }
      calendar();
    }

    function inPlan(c) { var it = c.pick && BY[c.pick]; return !it || count(it) > 0; }
    function calendar() {
      var box = $('cal12');
      if (box) {
        var out = '';
        for (var m = 1; m <= 12; m++) {
          var here = calItems.filter(function (c) { return Number(c.month) === m; });
          var s = '', dl = '', po = '';
          here.forEach(function (c) {
            var on = inPlan(c), it = c.pick && BY[c.pick], tap = it && it.type !== 'fixed';
            var label = esc(c.title), cls;
            if (c.kind === 'post') { cls = on ? 'p' : 'p out'; label = on ? '<i></i>' + label : label; }
            else if (c.kind === 'delivery') cls = on ? 'bi' : 'e out';
            else cls = on ? 'e shoot' : 'e out';
            var tag = tap ? '<button type="button" class="' + cls + ' tog" data-tog="' + esc(c.pick) + '">' + label + '</button>' : '<span class="' + cls + '">' + label + '</span>';
            if (c.kind === 'post') po += tag; else if (c.kind === 'delivery' && on) dl += tag; else s += tag;
          });
          out += '<div class="m"><span class="mn">' + MONTHS[m - 1] + '</span>' + s + (dl ? '<span class="e batch">' + dl + '</span>' : '') + (po ? '<span class="posts">' + po + '</span>' : '') + '</div>';
        }
        box.innerHTML = out;
      }
      var line = $('line');
      if (line) {
        line.innerHTML = calItems.filter(inPlan).map(function (c) {
          return '<li' + (c.kind === 'shoot' || c.key ? ' class="key"' : '') + '><span class="d">' + esc(c.when || '') + '</span><span class="t">' + esc(c.title) + '</span>' + (c.text ? '<span class="x">' + esc(c.text) + '</span>' : '') + '</li>';
        }).join('');
      }
    }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !el.contains(b)) return;
      var li = b.closest('#pick > li');
      if (li && b.hasAttribute('data-d')) { var it = BY[li.getAttribute('data-id')]; it.val = Math.min(it.max, Math.max(it.min, it.val + Number(b.getAttribute('data-d')))); paint(); return; }
      if (b.hasAttribute('data-tog')) {
        var t = BY[b.getAttribute('data-tog')]; if (!t) return;
        var was = count(t) > 0;
        if (t.type === 'qty') t.val = was ? t.min : Math.max(t.def, t.min || 1); else t.val = !was;
        paint();
        var note = $('caladd');
        if (note) note.innerHTML = (was ? 'Took out ' : 'Added ') + esc(t.name) + '. Your total is now ' + money(total(plan())) + '. <a href="#build">See your picks</a>';
      }
    });
    el.addEventListener('change', function (e) {
      var x = e.target;
      if (x.classList.contains('sw')) { BY[x.closest('li').getAttribute('data-id')].val = x.checked; paint(); }
      if (x.name === 'plan') { S.plan = Number(x.value); paint(); }
      if (x.name === 'pack') { S.pack = Number(x.value); paint(); }
    });

    var form = $('send');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form), p = plan();
      if (!fd.get('name') || !fd.get('email')) { $('sent').textContent = 'Add your name and email, and I’ll write back.'; return; }
      var lines = ['Hi Cody,', '', 'Here are my picks' + (p.label ? ' (' + p.label + ')' : '') + ':'];
      if (pack()) lines.push('- ' + pack().name + ': ' + money(priced(pack(), p)));
      items.forEach(function (it) { var n = count(it); if (n) lines.push('- ' + (it.type === 'qty' ? n + ' × ' : '') + it.name + ': ' + money(n * priced(it, p))); });
      if (items.length) lines.push('', 'Total: ' + money(total(p)));
      qs.forEach(function (q, i) { var a = String(fd.get('q' + (i + 1)) || '').trim(); if (a) lines.push('', q, a); });
      lines.push('', fd.get('name') + ', ' + fd.get('email'));
      location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent((d.client.name || 'Proposal') + ' | My picks') + '&body=' + encodeURIComponent(lines.join('\n'));
      $('sent').textContent = 'Your email app should open with your picks. If it doesn’t, write to ' + mail + ' and they’ll come straight to me.';
    });

    /* thumbnails: Vimeo's own still when none is set, and a muted preview on hover or in view on touch */
    [].forEach.call(el.querySelectorAll('.films img[data-auto]'), function (img) {
      var a = img.closest('a'); if (!a || !a.getAttribute('data-vid')) return;
      fetch('https://vimeo.com/api/oembed.json?width=1280&url=' + encodeURIComponent(a.href)).then(function (r) { return r.json(); }).then(function (j) { if (j.thumbnail_url) img.src = j.thumbnail_url; }).catch(function () {});
    });
    /* Reel motion (Cody's artifact comment, Nov 30: "an interactive animated polish with more substantial imagery").
       Sections rise in as they enter, the hero film loops muted over its still on the live sites, and none of it runs with reduced motion. */
    var calm = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el.classList.contains('d-reel')) {
      /* strip stills can be Frameset links (Cody, Nov 30: "you don't need to download if you can copy the page urls of the image");
         one that won't load (the claude.ai artifact blocks outside images) drops out instead of showing a broken frame */
      [].forEach.call(el.querySelectorAll('.reel img, .loops img'), function (im) {
        var gone = function () { im.remove(); };
        if (im.complete && !im.naturalWidth) gone(); else im.addEventListener('error', gone);
      });
      var loopEl = el.querySelector('.art .loop');
      if (loopEl && !calm && /(^|\.)(portlandcontent\.com|macfilmproductions\.com|localhost|127\.0\.0\.1)$/.test(location.hostname)) {
        var lf = document.createElement('iframe'); lf.src = loopEl.getAttribute('data-loop') + 'background=1&muted=1&loop=1&dnt=1'; lf.title = 'Film loop'; lf.allow = 'autoplay'; lf.setAttribute('tabindex', '-1');
        lf.onload = function () { setTimeout(function () { lf.classList.add('on'); }, 900); }; loopEl.appendChild(lf);
        /* cover the frame at the film's own shape, so a 9:16 film fills a 4:5 box with no still at its sides */
        fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(loopEl.getAttribute('data-page'))).then(function (r) { return r.json(); }).then(function (j) { if (j.width && j.height) loopEl.style.setProperty('--ar', j.width / j.height); }).catch(function () {});
      }
      if (!calm && 'IntersectionObserver' in root) {
        var rv = [].slice.call(el.querySelectorAll('.lede, .sec, .ideas li, .films figure, .close'));
        rv.forEach(function (x) { x.classList.add('rv'); });
        var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        rv.forEach(function (x) { io.observe(x); });
        setTimeout(function () { rv.forEach(function (x) { if (x.getBoundingClientRect().top < innerHeight) x.classList.add('in'); }); }, 1200);
      }
    }
    /* a vertical still gives up the wide first slot, so a 9:16 film isn't a screen and a half tall (Jumbo's, Nov 30) */
    [].forEach.call(el.querySelectorAll('.films figure img'), function (img) {
      var t = function () { if (img.naturalHeight > img.naturalWidth) img.closest('figure').classList.add('tall'); };
      if (img.complete && img.naturalWidth) t(); else img.addEventListener('load', t);
    });
    var touch = root.matchMedia && root.matchMedia('(hover: none)').matches;
    [].forEach.call(el.querySelectorAll('.films a.v[data-embed]'), function (a) {
      function on() { if (a.querySelector('iframe')) return; var f = document.createElement('iframe'); f.src = a.getAttribute('data-embed') + 'background=1&muted=1&dnt=1'; f.title = 'Preview'; f.allow = 'autoplay'; f.onload = function () { f.classList.add('on'); }; a.appendChild(f); }
      function off() { var f = a.querySelector('iframe'); if (f) f.remove(); }
      if (touch && 'IntersectionObserver' in root) new IntersectionObserver(function (es) { es.forEach(function (x) { x.isIntersecting ? on() : off(); }); }, { threshold: 0.6 }).observe(a);
      else { a.addEventListener('mouseenter', on); a.addEventListener('mouseleave', off); }
    });

    /* the booking calendar shows inline where Calendly can load (MOCKUP-RULES) */
    var cbox = $('calendly');
    if (cbox && d.close.calendly) {
      var url = d.close.calendly + (d.close.calendly.indexOf('?') < 0 ? '?' : '&') + 'hide_gdpr_banner=1';
      var go = function () { try { root.Calendly.initInlineWidget({ url: url, parentElement: cbox }); el.querySelector('.close').classList.add('cal-on'); } catch (x) {} };
      if (root.Calendly) go();
      else { var s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true; s.onload = go; document.head.appendChild(s); }
    }

    paint();
  }

  /* ---------- the page the builder publishes ---------- */
  function shell(data) {
    var d = defaults(JSON.parse(JSON.stringify(data)));
    var f = FONTS[d.brand.fonts] || FONTS.serif, name = d.client.name || 'Proposal';
    var title = d.pageTitle || name, desc = d.description || ('A plan for ' + name + ' from ' + (d.studio || 'Portland Content') + '.');
    /* brand sites (proposals.macfilmproductions.com and the wedding one) load the one copy of these from portlandcontent.com */
    var base = /^https:\/\/[a-z0-9.-]+\/$/.test(d.assetBase || '') ? d.assetBase : '/';
    var json = JSON.stringify(data, null, 1).replace(/</g, '\\u003c');
    var img = d.brand.image && /^https?:/.test(d.brand.image) ? d.brand.image : (d.brand.image ? 'https://portlandcontent.com/' + d.brand.image.replace(/^\//, '') : '');
    return '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' +
      '<title>' + esc(title) + '</title>\n<meta name="robots" content="noindex,nofollow">\n<meta name="description" content="' + esc(desc) + '">\n' +
      '<meta property="og:title" content="' + esc(title) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n<meta property="og:type" content="website">\n' +
      (img ? '<meta property="og:image" content="' + esc(img) + '">\n<meta name="twitter:card" content="summary_large_image">\n' : '') +
      '<meta name="theme-color" content="' + esc(hex(d.brand.bg, '#0B0B0B')) + '">\n<meta name="generator" content="Portland Content proposal builder">\n' +
      '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + f.link + '&display=swap">\n<link rel="stylesheet" href="' + base + 'proposal.css">\n</head>\n<body>\n' +
      '<div id="proposal"><noscript><p style="padding:24px">This proposal needs JavaScript. Write to cody@macfilmproductions.com and I’ll send it another way.</p></noscript></div>\n' +
      '<script type="application/json" id="proposal-data">\n' + json + '\n</script>\n<script src="' + base + 'proposal.js"></script>\n</body>\n</html>\n';
  }

  /* the code block for a brand site's own page (Cody, comment 10557395626, Nov 30: Mac Films proposals live on macfilmproductions.com
     like the wedding guides on macweddingfilms.com). The page keeps the site's header; the proposal draws itself from the data below
     with the one copy of proposal.js and proposal.css on portlandcontent.com. */
  function squarespace(data) {
    var d = defaults(JSON.parse(JSON.stringify(data)));
    var f = FONTS[d.brand.fonts] || FONTS.serif, bg = hex(d.brand.bg, '#000000');
    var json = JSON.stringify(data, null, 1).replace(/</g, '\\u003c');
    return '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + f.link + '&display=swap">\n<link rel="stylesheet" href="https://portlandcontent.com/proposal.css">\n' +
      '<style>html,body{background:' + bg + '} #proposal.pcp .foot{display:none} #proposal.pcp{min-height:0}</style>\n' +
      '<div id="proposal"><noscript><p style="padding:24px">This proposal needs JavaScript. Write to cody@macfilmproductions.com and I’ll send it another way.</p></noscript></div>\n' +
      '<script type="application/json" id="proposal-data">\n' + json + '\n</script>\n<script src="https://portlandcontent.com/proposal.js"></script>\n';
  }

  root.PCProposal = { render: render, shell: shell, squarespace: squarespace, vimeo: vimeo, fonts: FONTS, banned: BANNED, designs: DESIGNS };

  /* a published page draws itself */
  if (typeof document !== 'undefined') {
    var go = function () {
      var host = document.getElementById('proposal'), src = document.getElementById('proposal-data');
      if (host && src) { try { render(JSON.parse(src.textContent), host); } catch (e) { host.textContent = 'This proposal could not load. Write to cody@macfilmproductions.com.'; } }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  }
})(typeof window !== 'undefined' ? window : this);
