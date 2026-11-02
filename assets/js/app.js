/* Ligne vitale — site de révision du chapitre 2 (4e) : les circulations au sein des êtres vivants.
   JavaScript sans dépendance. La progression est gardée dans le navigateur (localStorage). */
(function () {
  'use strict';

  var D = window.LV_DATA;
  var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var app = document.getElementById('app');

  /* ================================================================ outils */
  // typographie française : espace fine insécable avant ? ! ; : et après «
  function fr(s) { return String(s).replace(/ ([?!;:»])/g, ' $1').replace(/« /g, '« '); }

  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(fr(c)) : c);
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function starsOf(r) { return r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0; }
  function pct(r) { return Math.round(r * 100) + ' %'; }
  function station(id) { return D.stations.filter(function (s) { return s.id === id; })[0]; }
  function img(src) { return 'assets/img/' + src; }

  var ICON = {
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'
  };
  function icon(name, cls) { return h('span', { class: 'ico ' + (cls || ''), html: ICON[name] }); }
  function starRow(n, big) {
    var w = h('span', { class: 'stars' + (big ? ' big' : ''), 'aria-label': n + ' étoile' + (n > 1 ? 's' : '') + ' sur 3' });
    for (var i = 0; i < 3; i++) w.appendChild(h('span', { class: 'st' + (i < n ? ' on' : ''), html: ICON.star }));
    return w;
  }

  /* ================================================================ progression */
  var KEY = 'ligne-vitale-ch2-v1';
  function blank() { return { st: {}, pts: 0, exam: null, known: [] }; }
  var S = (function () {
    try { var x = JSON.parse(localStorage.getItem(KEY) || 'null'); return x && x.st ? x : blank(); }
    catch (e) { return blank(); }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* navigation privée */ } }
  function best(id) { return (S.st[id] && S.st[id].best) || 0; }
  function addPts(n) {
    S.pts += n; save();
    var el = document.querySelector('[data-pts]');
    if (el) { el.textContent = S.pts; el.parentNode.classList.remove('bump'); void el.offsetWidth; el.parentNode.classList.add('bump'); }
  }

  /* ================================================================ routes */
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/');
    stopMap();
    app.innerHTML = '';
    if (p[0] === 'station' && station(p[1])) renderStation(station(p[1]), p[2] === 'entrainement' ? 'train' : 'essentiel');
    else if (p[0] === 'examen') renderExam();
    else if (p[0] === 'mots') renderMots(p[1] === 'associer' ? 'match' : 'cards');
    else renderHub();
    window.scrollTo(0, 0);
    var h1 = app.querySelector('h1');
    if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  }

  function topbar(back) {
    return h('header', { class: 'topbar' },
      back ? h('a', { class: 'back', href: '#/' }, icon('back'), 'Plan du réseau') : h('span', { class: 'brand-mini' }, 'SVT 4e, chapitre 2'),
      h('span', { class: 'pts', title: 'Tes points' }, h('b', { 'data-pts': '' }, String(S.pts)), ' points'));
  }

  /* ================================================================ plan du réseau */
  var mapTimer = null;
  function stopMap() { if (mapTimer) cancelAnimationFrame(mapTimer); mapTimer = null; }

  var MAP = {
    pulmo: 'M385 290 V185 Q385 140 430 140 H470 Q515 140 515 185 V290',
    pulmoBlue: 'M385 290 V185 Q385 140 430 140 H450',
    pulmoRed: 'M450 140 H470 Q515 140 515 185 V290',
    syst: 'M540 312 H740 Q780 312 780 352 V430 Q780 470 740 470 H220 Q180 470 180 430 V352 Q180 312 220 312 H360',
    systRed: 'M540 312 H740 Q780 312 780 352 V430 Q780 470 740 470 H450',
    systBlue: 'M450 470 H220 Q180 470 180 430 V352 Q180 312 220 312 H360',
    brute: 'M838 470 V150',
    elab: 'M862 150 V470'
  };
  var STN = {   // position et étiquette de chaque station sur le plan
    echanges: { x: 450, y: 140, lx: 450, ly: 82, anchor: 'middle' },
    coeur: { pill: [360, 290, 180, 44], x: 450, y: 312, lx: 450, ly: 372, anchor: 'middle' },
    dissection: { x: 650, y: 312, lx: 650, ly: 268, anchor: 'middle' },
    circulation: { x: 450, y: 470, lx: 450, ly: 512, anchor: 'middle' },
    effort: { x: 640, y: 470, lx: 640, ly: 512, anchor: 'middle' },
    plante: { pill: [822, 290, 56, 44], x: 850, y: 312, lx: 892, ly: 302, anchor: 'start' }
  };

  function mapSVG() {
    var s = '<svg class="map" viewBox="0 0 1000 628" role="group" aria-label="Plan du réseau : choisis une station">';
    s += '<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#14213D" flood-opacity=".18"/></filter></defs>';
    // grandes zones : le corps, la plante
    s += '<text class="zone" x="150" y="40">Chez l’Homme</text><text class="zone" x="818" y="40">Chez la plante</text>';
    s += '<line class="sep" x1="802" y1="30" x2="802" y2="530"/>';
    // lignes
    s += '<path class="ln blue" d="' + MAP.pulmoBlue + '"/><path class="ln red" d="' + MAP.pulmoRed + '"/>';
    s += '<path class="ln red" d="' + MAP.systRed + '"/><path class="ln blue" d="' + MAP.systBlue + '"/>';
    s += '<path class="ln teal" d="' + MAP.brute + '"/><path class="ln orange" d="' + MAP.elab + '"/>';
    s += '<g id="chev"></g><g id="cells"></g>';
    // ligne révision
    s += '<path class="ln rev" d="M200 576 H800"/>';
    s += '<text class="rev-t" x="500" y="562">Ligne révision</text>';
    // termini de la plante
    s += '<rect class="term" x="824" y="136" width="52" height="28" rx="14"/><text class="lbl s" x="888" y="156">Feuilles</text>';
    s += '<rect class="term" x="824" y="456" width="52" height="28" rx="14"/><text class="lbl s" x="888" y="476">Racines</text>';
    // repères pédagogiques
    s += '<text class="note" x="560" y="150">dioxygène</text><text class="note" x="560" y="170">↓ le sang se recharge</text>';
    s += '<text class="note" x="300" y="440" text-anchor="middle">capillaires des organes</text>';
    // stations
    D.stations.forEach(function (st) {
      var p = STN[st.id], done = best(st.id) >= 0.5;
      s += '<g class="stn' + (done ? ' done' : '') + '" data-id="' + st.id + '" tabindex="0" role="link" aria-label="Station ' +
        st.name + ', ' + st.theme + ', activité ' + st.act + (done ? ', validée' : '') + '">';
      if (p.pill) s += '<rect class="dot" filter="url(#sh)" x="' + p.pill[0] + '" y="' + p.pill[1] + '" width="' + p.pill[2] + '" height="' + p.pill[3] + '" rx="22"/>';
      else s += '<circle class="dot" filter="url(#sh)" cx="' + p.x + '" cy="' + p.y + '" r="21"/>';
      s += '<text class="num" x="' + p.x + '" y="' + (p.y + 7) + '" text-anchor="middle">' + st.act + '</text>';
      s += '<text class="lbl" x="' + p.lx + '" y="' + p.ly + '" text-anchor="' + p.anchor + '">' + st.name + '</text>';
      s += '<text class="sub" x="' + p.lx + '" y="' + (p.ly + 22) + '" text-anchor="' + p.anchor + '">' + fr(st.theme) + '</text>';
      s += '</g>';
    });
    // stations de révision
    s += '<g class="stn rev-stn" data-go="#/mots" tabindex="0" role="link" aria-label="Les mots du chapitre"><rect class="dot" x="168" y="560" width="64" height="32" rx="8"/><text class="num sm" x="200" y="582" text-anchor="middle">Aa</text><text class="lbl" x="246" y="618">Les mots</text></g>';
    s += '<g class="stn rev-stn" data-go="#/examen" tabindex="0" role="link" aria-label="Contrôle blanc"><rect class="dot" x="768" y="560" width="64" height="32" rx="8"/><text class="num sm" x="800" y="582" text-anchor="middle">15</text><text class="lbl" x="754" y="618" text-anchor="end">Contrôle blanc</text></g>';
    s += '</svg>';
    return s;
  }

  function animateMap(svg) {
    // chevrons qui indiquent le sens de circulation
    var chev = svg.querySelector('#chev'), NS = 'http://www.w3.org/2000/svg';
    function measure(d) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); svg.appendChild(p); var L = p.getTotalLength(); return { p: p, L: L }; }
    [[MAP.pulmo, 70], [MAP.syst, 90], [MAP.brute, 80], [MAP.elab, 80]].forEach(function (a) {
      var m = measure(a[0]);
      for (var l = a[1] / 2 + 30; l < m.L - 20; l += a[1]) {
        var p1 = m.p.getPointAtLength(l), p2 = m.p.getPointAtLength(l + 1);
        var ang = Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180 / Math.PI;
        var c = document.createElementNS(NS, 'path');
        c.setAttribute('d', 'M-4 -5 L3 0 L-4 5'); c.setAttribute('class', 'chev');
        c.setAttribute('transform', 'translate(' + p1.x + ' ' + p1.y + ') rotate(' + ang + ')');
        chev.appendChild(c);
      }
      m.p.remove();
    });
    if (REDUCED) return;
    // globules et sèves qui circulent
    var layer = svg.querySelector('#cells');
    var tracks = [
      { d: MAP.pulmo, n: 2, sw: measure(MAP.pulmoBlue).L, a: 'blue', b: 'red', speed: 55 },
      { d: MAP.syst, n: 4, sw: measure(MAP.systRed).L, a: 'red', b: 'blue', speed: 55 },
      { d: MAP.brute, n: 2, sw: 1e9, a: 'teal', b: 'teal', speed: 40 },
      { d: MAP.elab, n: 2, sw: 1e9, a: 'orange', b: 'orange', speed: 40 }
    ];
    svg.querySelectorAll('path:not([class])').forEach(function (p) { p.remove(); });
    var dots = [];
    tracks.forEach(function (t) {
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', t.d); p.setAttribute('class', 'ghost'); layer.appendChild(p);
      var L = p.getTotalLength();
      for (var i = 0; i < t.n; i++) {
        var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 7.5); layer.appendChild(c);
        dots.push({ c: c, p: p, L: L, t: t, off: L * i / t.n });
      }
    });
    var t0 = null;
    function frame(ts) {
      if (!t0) t0 = ts;
      var sec = (ts - t0) / 1000;
      dots.forEach(function (d) {
        var l = (d.off + sec * d.t.speed) % d.L, pt = d.p.getPointAtLength(l);
        d.c.setAttribute('cx', pt.x); d.c.setAttribute('cy', pt.y);
        d.c.setAttribute('class', 'cell ' + (l < d.t.sw ? d.t.a : d.t.b));
      });
      mapTimer = requestAnimationFrame(frame);
    }
    mapTimer = requestAnimationFrame(frame);
  }

  function renderHub() {
    var done = D.stations.filter(function (s) { return best(s.id) >= 0.5; }).length;
    var mapBox = h('div', { class: 'map-scroll' });
    mapBox.innerHTML = mapSVG();
    var svg = mapBox.querySelector('svg');
    svg.querySelectorAll('.stn').forEach(function (g) {
      var target = g.getAttribute('data-go') || '#/station/' + g.getAttribute('data-id');
      g.addEventListener('click', function () { go(target); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(target); } });
    });

    var list = h('ol', { class: 'strip' });
    D.stations.forEach(function (st) {
      var b = best(st.id);
      list.appendChild(h('li', { style: '--c:' + st.color },
        h('a', { href: '#/station/' + st.id, class: 'strip-item' + (b >= 0.5 ? ' done' : '') },
          h('span', { class: 'strip-dot' }, String(st.act)),
          h('span', { class: 'strip-txt' }, h('b', null, st.name), h('span', null, st.theme)),
          h('span', { class: 'strip-score' }, starRow(starsOf(b)), b ? h('small', null, 'record ' + pct(b)) : h('small', null, 'à faire')))));
    });

    var stamps = h('div', { class: 'stamps' });
    D.stations.forEach(function (st) {
      var ok = best(st.id) >= 0.5;
      stamps.appendChild(h('span', { class: 'stamp' + (ok ? ' on' : ''), style: '--c:' + st.color, title: st.name }, ok ? 'OK' : String(st.act)));
    });

    app.appendChild(h('div', { class: 'page hub' },
      topbar(false),
      h('section', { class: 'hero' },
        h('div', { class: 'hero-head' },
          h('h1', { class: 'plaque big' }, 'Ligne vitale'),
          h('p', { class: 'lede' }, 'Révise le chapitre 2 : les circulations au sein des êtres vivants. Chaque station reprend une activité du chapitre. Lis l’essentiel, puis entraîne-toi.')),
        h('div', { class: 'map-card' }, mapBox,
          h('p', { class: 'swipe-hint' }, 'Fais glisser le plan pour tout voir.'),
          h('ul', { class: 'legend' },
            h('li', null, h('i', { class: 'red' }), 'sang riche en dioxygène'),
            h('li', null, h('i', { class: 'blue' }), 'sang pauvre en dioxygène'),
            h('li', null, h('i', { class: 'teal' }), 'sève brute'),
            h('li', null, h('i', { class: 'orange' }), 'sève élaborée')))),
      h('section', { class: 'hub-grid' },
        h('div', null, h('h2', { class: 'h2' }, 'Les stations'), list),
        h('aside', { class: 'pass' },
          h('div', { class: 'ticket' },
            h('p', { class: 'ticket-t' }, 'Mon pass'),
            h('p', { class: 'ticket-n' }, done + ' station' + (done > 1 ? 's' : '') + ' validée' + (done > 1 ? 's' : '') + ' sur 6'),
            stamps,
            h('p', { class: 'ticket-x' }, S.exam ? 'Meilleur contrôle blanc : ' + S.exam + ' / 15' : 'Contrôle blanc : pas encore tenté'),
            h('p', { class: 'ticket-tip' }, 'Une station est validée à partir de 50 % de réussite.')),
          h('a', { class: 'btn primary wide', href: '#/examen' }, 'Passer le contrôle blanc'),
          h('a', { class: 'btn wide', href: '#/mots' }, 'Réviser les mots du chapitre'),
          h('button', { class: 'btn wide', type: 'button', onclick: function () { zoom(img('schema-chapitre.webp'), 'Le schéma bilan du chapitre'); } }, 'Voir le schéma du chapitre'),
          h('button', { class: 'linkish', type: 'button', onclick: function () {
            if (confirm('Effacer toute ta progression (étoiles, points, mots sus) ?')) { S = blank(); save(); route(); }
          } }, 'Effacer ma progression')))));
    animateMap(svg);
    requestAnimationFrame(function () { mapBox.scrollLeft = (mapBox.scrollWidth - mapBox.clientWidth) * 0.42; });
  }

  /* ================================================================ zoom d'image */
  function zoom(src, alt) {
    var box = h('div', { class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': alt },
      h('button', { class: 'modal-x', type: 'button', 'aria-label': 'Fermer' }, icon('cross')),
      h('img', { src: src, alt: alt }));
    function close() { box.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.modal-x')) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(box);
    box.querySelector('.modal-x').focus();
  }
  function figure(src, alt, cap) {
    return h('figure', { class: 'fig' },
      h('button', { class: 'fig-btn', type: 'button', 'aria-label': 'Agrandir : ' + alt, onclick: function () { zoom(src, alt); } },
        h('img', { src: src, alt: alt, loading: 'lazy' }), icon('zoom', 'fig-zoom')),
      cap ? h('figcaption', null, cap) : null);
  }

  /* ================================================================ station */
  function plaque(st) {
    return h('div', { class: 'st-head', style: '--c:' + st.color },
      h('span', { class: 'st-num' }, String(st.act)),
      h('div', null, h('h1', { class: 'plaque' }, st.name), h('p', { class: 'st-theme' }, st.theme + ' — activité ' + st.act)));
  }

  function renderStation(st, tab) {
    var tabs = h('div', { class: 'tabs', role: 'tablist' },
      h('a', { role: 'tab', href: '#/station/' + st.id, 'aria-selected': tab === 'essentiel' ? 'true' : 'false', class: 'tab' }, 'L’essentiel'),
      h('a', { role: 'tab', href: '#/station/' + st.id + '/entrainement', 'aria-selected': tab === 'train' ? 'true' : 'false', class: 'tab' }, 'Je m’entraîne'));
    var body = h('div', { class: 'st-body' });
    app.appendChild(h('div', { class: 'page station', style: '--c:' + st.color }, topbar(true), plaque(st), tabs, body));
    if (tab === 'essentiel') essentiel(st, body); else train(st, body);
  }

  function motsChips(list) {
    var wrap = h('div', { class: 'mots-chips' });
    var def = h('p', { class: 'mot-def', 'aria-live': 'polite' }, 'Touche un mot pour revoir sa définition.');
    list.forEach(function (m) {
      var entry = D.mots.filter(function (x) { return x[0] === m; })[0];
      wrap.appendChild(h('button', { type: 'button', class: 'chip sm', onclick: function (e) {
        wrap.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        e.currentTarget.setAttribute('aria-pressed', 'true');
        def.innerHTML = ''; add(def, [h('b', null, m + ' : '), entry ? entry[1] : '']);
      } }, m));
    });
    return h('div', { class: 'mots-box' }, h('h2', { class: 'h3' }, 'Les mots à retenir'), wrap, def);
  }

  function essentiel(st, body) {
    var E = st.essentiel;
    var pts = h('ul', { class: 'ess-list' });
    E.points.forEach(function (t) { pts.appendChild(h('li', null, t)); });
    var fig = E.fig.chart ? h('figure', { class: 'fig' }, chartBox(D.charts[E.fig.chart]), h('figcaption', null, E.fig.cap))
      : figure(img(E.fig.img), E.fig.alt, E.fig.cap);
    body.appendChild(h('div', { class: 'ess' },
      h('div', { class: 'ess-text' }, h('h2', { class: 'h2' }, 'À retenir'), pts, motsChips(E.mots)),
      h('div', { class: 'ess-fig' }, fig)));
    if (E.extra) {
      if (E.extra.indexOf('poireau') > -1) body.appendChild(leekLab());
      if (E.extra.indexOf('annelation') > -1) body.appendChild(h('section', { class: 'card lab' },
        h('h2', { class: 'h3' }, 'L’expérience de l’annélation'),
        h('p', null, 'On retire un anneau d’écorce tout autour du tronc, sans toucher au bois. Quelques semaines plus tard, un bourrelet riche en sucres s’est formé au-dessus de l’anneau.'),
        figure(img('annelation.webp'), 'Un tronc avant et quelques semaines après une annélation : un bourrelet se forme au-dessus de l’anneau.', null)));
    }
    body.appendChild(h('div', { class: 'cta-row' },
      h('a', { class: 'btn primary', href: '#/station/' + st.id + '/entrainement' }, 'Je m’entraîne : ' + st.exos.length + ' exercices')));
  }

  /* ----- le poireau dans l'eau colorée, en version interactive ----- */
  function leekLab() {
    var view = h('div', { class: 'leek-view', 'aria-live': 'polite' });
    var cap = h('p', { class: 'leek-cap' });
    var leek = '<svg viewBox="0 0 160 300" class="leek-svg" aria-hidden="true">' +
      '<path d="M40 128 L52 300 L108 300 L120 128 Z" fill="#E7F0FA" stroke="#8C99A8" stroke-width="3"/>' +
      '<path d="M42 210 L48 296 L112 296 L118 210 Z" fill="#3B6FD8" opacity=".55"/>' +
      '<rect x="66" y="96" width="28" height="196" rx="8" fill="#FBFAF2" stroke="#8C8A70" stroke-width="2.5"/>' +
      '<rect x="66" y="96" width="28" height="34" fill="#CFE3A6"/>' +
      '<path d="M70 100 L36 8 L54 2 L78 98 Z M78 98 L80 2 L94 2 L88 98 Z M86 100 L118 6 L134 14 L92 102 Z" fill="#4E9B47" stroke="#2E6B2B" stroke-width="2"/>' +
      '</svg>';
    var cuts = [['A', 'au-dessus de l’eau', 250], ['B', 'dans la partie blanche', 150], ['C', 'dans les feuilles', 55]];
    var left = h('div', { class: 'leek-left' });
    left.innerHTML = leek;
    var btns = h('div', { class: 'leek-btns' });
    function show(k) {
      btns.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-pressed', i === k ? 'true' : 'false'); });
      view.innerHTML = k === 3 ? longCut() : crossCut(k);
      cap.textContent = fr(k === 3 ? 'Une feuille coupée dans la longueur : le colorant dessine de fines lignes. Les points colorés des coupes en travers sont donc des tubes : les vaisseaux conducteurs.'
        : 'Coupe ' + cuts[k][0] + ', ' + cuts[k][1] + ' : le colorant forme de petits points dans chaque feuille. L’eau colorée est montée jusque-là.');
    }
    cuts.forEach(function (c, k) {
      btns.appendChild(h('button', { type: 'button', class: 'chip', onclick: function () { show(k); } }, 'Couper en ' + c[0]));
    });
    btns.appendChild(h('button', { type: 'button', class: 'chip', onclick: function () { show(3); } }, 'Couper une feuille en long'));
    function crossCut(k) {
      var s = '<svg viewBox="0 0 220 220" class="cut-svg" role="img" aria-label="Coupe en travers du poireau avec des points colorés">';
      if (k < 2) {
        for (var r = 98; r > 14; r -= 14) {
          s += '<circle cx="110" cy="110" r="' + r + '" fill="' + (k === 0 ? '#F7F5E8' : '#EEF4DE') + '" stroke="#9A9A78" stroke-width="2"/>';
          var n = Math.max(4, Math.round(r / 6));
          for (var i = 0; i < n; i++) {
            var a = 2 * Math.PI * i / n + r;
            s += '<circle cx="' + (110 + (r - 7) * Math.cos(a)).toFixed(1) + '" cy="' + (110 + (r - 7) * Math.sin(a)).toFixed(1) + '" r="2.6" fill="#2F5BC4"/>';
          }
        }
      } else {
        [[-35, 70], [0, 82], [35, 70]].forEach(function (l) {
          s += '<g transform="rotate(' + l[0] + ' 110 200)"><path d="M110 200 Q60 120 110 ' + (200 - l[1] * 2) + ' Q160 120 110 200 Z" fill="#7CC36A" stroke="#2E6B2B" stroke-width="2"/>';
          for (var j = 1; j < 7; j++) s += '<circle cx="110" cy="' + (200 - j * l[1] * 0.27) + '" r="2.6" fill="#2F5BC4"/>';
          s += '</g>';
        });
      }
      return s + '</svg>';
    }
    function longCut() {
      var s = '<svg viewBox="0 0 220 220" class="cut-svg" role="img" aria-label="Feuille coupée en long avec des lignes colorées">';
      s += '<rect x="40" y="10" width="140" height="200" rx="20" fill="#9FD18C" stroke="#2E6B2B" stroke-width="2"/>';
      for (var x = 58; x < 170; x += 14) s += '<line x1="' + x + '" y1="18" x2="' + x + '" y2="202" stroke="#2F5BC4" stroke-width="2.4"/>';
      return s + '</svg>';
    }
    var sec = h('section', { class: 'card lab' },
      h('h2', { class: 'h3' }, 'Le poireau dans l’eau colorée'),
      h('p', null, 'Un poireau a passé 24 heures dans de l’eau mélangée à un colorant. Coupe-le à différentes hauteurs pour voir où l’eau est montée.'),
      h('div', { class: 'leek' }, h('div', { class: 'leek-side' }, left, btns), h('div', { class: 'leek-out' }, view, cap)));
    show(1);
    return sec;
  }

  /* ----- graphique de fréquence cardiaque ----- */
  function chartBox(c) {
    var W = 640, H = 300, L = 56, R = 18, T = 20, B = 46, n = c.values.length - 1;
    var X = function (i) { return L + (W - L - R) * i / n; }, Y = function (v) { return T + (H - T - B) * (1 - (v - 40) / 160); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img" aria-label="' + c.title + ' : environ 72 battements par minute au repos, jusqu’à 165 pendant la course, de la 4e à la 10e minute, puis redescend.">';
    s += '<rect x="' + X(c.effort[0]) + '" y="' + T + '" width="' + (X(c.effort[1]) - X(c.effort[0])) + '" height="' + (H - T - B) + '" class="band"/>';
    s += '<text class="band-t" x="' + (X(c.effort[0]) + X(c.effort[1])) / 2 + '" y="' + (T + 18) + '" text-anchor="middle">course</text>';
    for (var v = 40; v <= 200; v += 40) s += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '"/><text class="ax" x="' + (L - 8) + '" y="' + (Y(v) + 5) + '" text-anchor="end">' + v + '</text>';
    for (var i = 0; i <= n; i += 2) s += '<text class="ax" x="' + X(i) + '" y="' + (H - B + 20) + '" text-anchor="middle">' + i + '</text>';
    s += '<text class="ax t" x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end">' + c.xlabel + '</text>';
    s += '<text class="ax t" x="' + L + '" y="12">' + c.unit + '</text>';
    var d = c.values.map(function (v, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' ');
    s += '<path class="curve" d="' + d + '"/>';
    c.values.forEach(function (v, i) { s += '<circle class="pt" cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="4"><title>minute ' + i + ' : ' + v + '</title></circle>'; });
    return h('div', { class: 'chart-box', html: s + '</svg>' });
  }

  /* ================================================================ entraînement */
  function train(st, body) {
    var list = st.exos, i = 0, scores = [], gained = 0;
    var rail = h('ol', { class: 'rail', 'aria-label': 'Progression' });
    list.forEach(function () { rail.appendChild(h('li', null)); });
    var stage = h('div', { class: 'stage' });
    body.appendChild(h('div', { class: 'trainer' }, rail, stage));

    function paintRail() {
      rail.querySelectorAll('li').forEach(function (li, k) {
        li.className = k < i ? (scores[k] >= 0.75 ? 'ok' : 'meh') : k === i ? 'now' : '';
      });
    }
    function next() {
      paintRail();
      stage.innerHTML = '';
      if (i >= list.length) return finish();
      var ex = list[i];
      var fb = h('div', { class: 'fb', 'aria-live': 'polite' });
      var cont = h('button', { class: 'btn primary', type: 'button', disabled: true, onclick: function () { i++; next(); stage.scrollIntoView({ block: 'start', behavior: REDUCED ? 'auto' : 'smooth' }); } },
        i === list.length - 1 ? 'Voir mon résultat' : 'Exercice suivant');
      var ctx = {
        fb: function (kind, msg) { fb.className = 'fb ' + kind; fb.innerHTML = ''; add(fb, [icon(kind === 'ok' ? 'check' : kind === 'ko' ? 'cross' : 'zoom'), h('span', null, msg)]); },
        point: function () { gained += 10; addPts(10); },
        done: function (ratio) { scores[i] = ratio; cont.disabled = false; cont.classList.add('ready'); }
      };
      stage.appendChild(h('article', { class: 'card exo' },
        h('p', { class: 'exo-n' }, h('span', null, 'Exercice ' + (i + 1) + ' sur ' + list.length), h('span', { class: 'tag' }, TYPE_NAME[ex.t])),
        h('h2', { class: 'exo-q' }, ex.q),
        RENDER[ex.t](ex, ctx), fb, h('div', { class: 'exo-foot' }, cont)));
    }
    function finish() {
      var ratio = scores.reduce(function (a, b) { return a + b; }, 0) / list.length;
      var prev = best(st.id);
      S.st[st.id] = { best: Math.max(prev, ratio) }; save();
      var n = starsOf(ratio);
      var idx = D.stations.indexOf(st), nextSt = D.stations[idx + 1];
      stage.appendChild(h('article', { class: 'card result' },
        h('p', { class: 'result-k' }, ratio >= 0.5 ? 'Station validée' : 'Station à retravailler'),
        h('p', { class: 'result-big' }, pct(ratio)),
        starRow(n, true),
        h('p', null, 'Tu as gagné ' + gained + ' points. ' + (ratio > prev && prev ? 'Nouveau record !' : prev && ratio <= prev ? 'Ton record reste ' + pct(prev) + '.' : '')),
        h('p', { class: 'result-tip' }, ratio >= 0.9 ? 'Excellent : tu maîtrises cette station.' : ratio >= 0.5 ? 'Bien. Relis l’essentiel et recommence pour viser les trois étoiles.' : 'Relis l’essentiel de la station, puis recommence : la deuxième fois va mieux.'),
        h('div', { class: 'result-btns' },
          h('button', { class: 'btn', type: 'button', onclick: function () { go('#/station/' + st.id + '/entrainement'); } }, 'Recommencer'),
          h('a', { class: 'btn', href: '#/station/' + st.id }, 'Relire l’essentiel'),
          nextSt ? h('a', { class: 'btn primary', href: '#/station/' + nextSt.id }, 'Station suivante : ' + nextSt.name)
            : h('a', { class: 'btn primary', href: '#/examen' }, 'Passer le contrôle blanc'))));
      if (ratio >= 0.7) confetti(st.color);
    }
    next();
  }

  var TYPE_NAME = { qcm: 'une seule bonne réponse', vf: 'vrai ou faux', label: 'légende', order: 'remets dans l’ordre', sort: 'trie',
    fill: 'texte à trous', match: 'associe', path: 'parcours', hotspot: 'touche la photo', chart: 'lis le graphique' };

  /* ---------- briques communes ---------- */
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function hintTap() { return h('p', { class: 'how' }, 'Touche une étiquette, puis l’endroit où elle va.'); }

  // système « choisir une étiquette, puis une place »
  function picker(onPlace) {
    var sel = null, api = {
      chip: function (label, data) {
        var b = h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false' }, label);
        b._data = data;
        b.addEventListener('click', function () {
          if (b.disabled) return;
          if (sel === b) { b.setAttribute('aria-pressed', 'false'); sel = null; return; }
          if (sel) sel.setAttribute('aria-pressed', 'false');
          sel = b; b.setAttribute('aria-pressed', 'true');
          if (api.pendingTarget) { var t = api.pendingTarget; api.pendingTarget = null; t.classList.remove('waiting'); onPlace(b, t); }
        });
        return b;
      },
      target: function (el) {
        el.addEventListener('click', function () {
          if (el.classList.contains('filled')) return;
          if (sel) { var b = sel; onPlace(b, el); }
          else {
            if (api.pendingTarget) api.pendingTarget.classList.remove('waiting');
            api.pendingTarget = el; el.classList.add('waiting');
          }
        });
        return el;
      },
      clear: function () { if (sel) sel.setAttribute('aria-pressed', 'false'); sel = null; },
      pendingTarget: null
    };
    return api;
  }

  /* ---------- QCM ---------- */
  function qcmBlock(item, ctx, onEnd) {
    var good = item.o[0], opts = shuffle(item.o), wrap = h('div', { class: 'opts' });
    opts.forEach(function (o) {
      wrap.appendChild(h('button', { type: 'button', class: 'opt', onclick: function (e) {
        var ok = o === good;
        wrap.querySelectorAll('.opt').forEach(function (b) {
          b.disabled = true;
          if (b._v === good) b.classList.add('good');
        });
        if (!ok) e.currentTarget.classList.add('bad');
        if (ok) ctx.point();
        ctx.fb(ok ? 'ok' : 'ko', (ok ? 'Bonne réponse. ' : 'Ce n’était pas ça. ') + (item.ex || ''));
        onEnd(ok ? 1 : 0);
      } }, o));
      wrap.lastChild._v = o;
    });
    return wrap;
  }

  var RENDER = {
    qcm: function (ex, ctx) { return qcmBlock(ex, ctx, ctx.done); },

    vf: function (ex, ctx) {
      var list = h('ol', { class: 'vf' }), left = ex.items.length, good = 0;
      shuffle(ex.items).forEach(function (it) {
        var expl = h('p', { class: 'vf-ex' });
        var row = h('li', { class: 'vf-row' }, h('p', { class: 'vf-q' }, it[0]));
        var btns = h('div', { class: 'vf-btns' });
        [['Vrai', true], ['Faux', false]].forEach(function (c) {
          btns.appendChild(h('button', { type: 'button', class: 'opt sm', onclick: function (e) {
            var ok = c[1] === it[1];
            btns.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
            e.currentTarget.classList.add(ok ? 'good' : 'bad');
            if (!ok) btns.querySelectorAll('button')[it[1] ? 0 : 1].classList.add('good');
            row.classList.add(ok ? 'is-ok' : 'is-ko');
            expl.textContent = fr((ok ? 'Exact. ' : (it[1] ? 'C’est vrai. ' : 'C’est faux. ')) + it[2]);
            if (ok) { good++; ctx.point(); }
            if (--left === 0) { ctx.fb(good === ex.items.length ? 'ok' : 'info', good + ' bonne' + (good > 1 ? 's' : '') + ' réponse' + (good > 1 ? 's' : '') + ' sur ' + ex.items.length + '.'); ctx.done(good / ex.items.length); }
          } }, c[0]));
        });
        row.appendChild(btns); row.appendChild(expl);
        list.appendChild(row);
      });
      return list;
    },

    label: function (ex, ctx) {
      var n = ex.chips.length, placed = 0, firstTry = 0, missed = {};
      var slots = h('ol', { class: 'slots' });
      var bank = h('div', { class: 'bank' });
      var P = picker(function (chip, slot) {
        var want = slot._n, got = chip._data;
        if (ex.chips[want] === ex.chips[got]) {
          slot.classList.add('filled'); slot.querySelector('.slot-in').textContent = fr(ex.chips[want]);
          chip.disabled = true; chip.classList.add('gone'); P.clear();
          if (!missed[got]) { firstTry++; ctx.point(); }
          ctx.fb('ok', ex.chips[want] + ' : c’est bien le n° ' + (want + 1) + '.');
          if (++placed === n) { ctx.fb('ok', 'Schéma complet : ' + firstTry + ' légende' + (firstTry > 1 ? 's' : '') + ' placée' + (firstTry > 1 ? 's' : '') + ' du premier coup sur ' + n + '.'); ctx.done(firstTry / n); }
        } else {
          missed[got] = true; shake(slot); P.clear();
          ctx.fb('ko', ex.chips[got] + ' ne va pas au n° ' + (want + 1) + '. Regarde où pointe le trait.');
        }
      });
      ex.chips.forEach(function (c, k) {
        var slot = h('li', { class: 'slot', tabindex: '0', role: 'button', 'aria-label': 'Emplacement ' + (k + 1) },
          h('span', { class: 'slot-n' }, String(k + 1)), h('span', { class: 'slot-in' }, '…'));
        slot._n = k; P.target(slot);
        slot.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); slot.click(); } });
        slots.appendChild(slot);
      });
      shuffle(ex.chips.map(function (c, k) { return k; })).forEach(function (k) { bank.appendChild(P.chip(ex.chips[k], k)); });
      return h('div', { class: 'label-ex' },
        h('div', { class: 'label-img' }, figure(img(ex.img), ex.alt, null)),
        h('div', { class: 'label-side' }, hintTap(), bank, slots));
    },

    order: function (ex, ctx) {
      var n = ex.items.length, k = 0, firstTry = 0, missed = false;
      var seq = h('ol', { class: 'seq' });
      for (var j = 0; j < n; j++) seq.appendChild(h('li', { class: 'seq-slot' }, h('span', { class: 'slot-n' }, String(j + 1)), h('span', { class: 'slot-in' }, '…')));
      var bank = h('div', { class: 'bank' });
      shuffle(ex.items).forEach(function (it) {
        bank.appendChild(h('button', { type: 'button', class: 'chip', onclick: function (e) {
          var b = e.currentTarget;
          if (it === ex.items[k]) {
            var slot = seq.children[k]; slot.classList.add('filled'); slot.querySelector('.slot-in').textContent = fr(it);
            b.disabled = true; b.classList.add('gone');
            if (!missed) { firstTry++; ctx.point(); }
            missed = false; k++;
            if (k === n) { ctx.fb(firstTry === n ? 'ok' : 'info', (firstTry === n ? 'Parfait, tout est dans l’ordre. ' : 'C’est dans l’ordre. ') + (ex.ex || '')); ctx.done(firstTry / n); }
            else ctx.fb('ok', 'Oui. Et ensuite ?');
          } else { missed = true; shake(b); ctx.fb('ko', '« ' + it + ' » ne vient pas maintenant. Qu’est-ce qui vient juste après ?'); }
        } }, it));
      });
      return h('div', { class: 'order-ex' }, h('p', { class: 'how' }, 'Touche les étiquettes dans le bon ordre.'), bank, seq);
    },

    sort: function (ex, ctx) {
      var n = ex.items.length, placed = 0, firstTry = 0, missed = {};
      var bins = h('div', { class: 'bins', style: '--n:' + ex.bins.length });
      var bank = h('div', { class: 'bank' });
      var P = picker(function (chip, bin) {
        var it = chip._data;
        if (it[1] === bin._k) {
          chip.disabled = true; chip.classList.add('gone'); P.clear();
          bin.querySelector('.bin-in').appendChild(h('span', { class: 'chip done' }, it[0]));
          if (!missed[it[0]]) { firstTry++; ctx.point(); }
          ctx.fb('ok', '« ' + it[0] + ' » : bien rangé.');
          if (++placed === n) { ctx.fb('ok', 'Tout est rangé : ' + firstTry + ' sur ' + n + ' du premier coup.'); ctx.done(firstTry / n); }
        } else { missed[it[0]] = true; shake(bin); P.clear(); ctx.fb('ko', '« ' + it[0] + ' » ne va pas dans « ' + ex.bins[bin._k] + ' ».'); }
      });
      ex.bins.forEach(function (b, k) {
        var bin = h('div', { class: 'bin', tabindex: '0', role: 'button', 'aria-label': 'Ranger dans : ' + b }, h('p', { class: 'bin-t' }, b), h('div', { class: 'bin-in' }));
        bin._k = k; P.target(bin);
        bin.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bin.click(); } });
        bins.appendChild(bin);
      });
      shuffle(ex.items).forEach(function (it) { bank.appendChild(P.chip(it[0], it)); });
      return h('div', { class: 'sort-ex' }, h('p', { class: 'how' }, 'Touche une étiquette, puis la colonne où elle va.'), bank, bins);
    },

    fill: function (ex, ctx) {
      var parts = ex.text.split(/\[\[(.+?)\]\]/), answers = [], text = h('p', { class: 'fill-txt' }), bank = h('div', { class: 'bank' });
      var placed = 0, firstTry = 0, missedBlank = {};
      var P = picker(function (chip, blankEl) {
        var w = chip._data;
        if (w === answers[blankEl._k]) {
          blankEl.classList.add('filled'); blankEl.textContent = fr(w); chip.disabled = true; chip.classList.add('gone'); P.clear();
          if (!missedBlank[blankEl._k]) { firstTry++; ctx.point(); }
          ctx.fb('ok', 'Oui : « ' + w + ' ».');
          if (++placed === answers.length) { ctx.fb('ok', 'Bilan complet : ' + firstTry + ' sur ' + answers.length + ' du premier coup.'); ctx.done(firstTry / answers.length); }
        } else { missedBlank[blankEl._k] = true; shake(blankEl); P.clear(); ctx.fb('ko', '« ' + w + ' » ne convient pas ici. Relis toute la phrase.'); }
      });
      parts.forEach(function (p, k) {
        if (k % 2 === 0) { add(text, p); return; }
        var b = h('button', { type: 'button', class: 'blank' }, ' ? '); b._k = answers.length; answers.push(p);
        P.target(b); text.appendChild(b);
      });
      shuffle(answers.concat(ex.extra || [])).forEach(function (w) { bank.appendChild(P.chip(w, w)); });
      return h('div', { class: 'fill-ex' }, h('p', { class: 'how' }, 'Touche un mot, puis le trou où il va. Attention aux intrus.'), bank, text);
    },

    match: function (ex, ctx) {
      var n = ex.pairs.length, done = 0, firstTry = 0, missed = {}, selL = null;
      var colL = h('div', { class: 'm-col' }), colR = h('div', { class: 'm-col' });
      shuffle(ex.pairs).forEach(function (p) {
        var b = h('button', { type: 'button', class: 'chip m-l', 'aria-pressed': 'false' }, p[0]); b._p = p;
        b.addEventListener('click', function () {
          if (b.disabled) return;
          if (selL) selL.setAttribute('aria-pressed', 'false');
          selL = b; b.setAttribute('aria-pressed', 'true');
        });
        colL.appendChild(b);
      });
      shuffle(ex.pairs).forEach(function (p) {
        var b = h('button', { type: 'button', class: 'chip m-r' }, p[1]);
        b.addEventListener('click', function () {
          if (!selL) { ctx.fb('info', 'Touche d’abord un mot à gauche.'); return; }
          if (selL._p === p) {
            selL.disabled = true; b.disabled = true; selL.classList.add('done'); b.classList.add('done'); selL.setAttribute('aria-pressed', 'false');
            if (!missed[p[0]]) { firstTry++; ctx.point(); }
            selL = null; ctx.fb('ok', '« ' + p[0] + ' » : c’est la bonne définition.');
            if (++done === n) { ctx.fb('ok', 'Toutes les paires sont trouvées : ' + firstTry + ' sur ' + n + ' du premier coup.'); ctx.done(firstTry / n); }
          } else { missed[selL._p[0]] = true; shake(b); ctx.fb('ko', 'Ce n’est pas la définition de « ' + selL._p[0] + ' ».'); }
        });
        colR.appendChild(b);
      });
      return h('div', { class: 'match-ex' }, h('p', { class: 'how' }, 'Touche un mot, puis sa définition.'), h('div', { class: 'm-grid' }, colL, colR));
    },

    path: function (ex, ctx) {
      var k = 0, firstTry = 0, missed = false, state = ex.startState;
      var trail = h('ol', { class: 'trail' });
      var here = h('p', { class: 'here' });
      var opts = h('div', { class: 'opts row' });
      function stop(name, st) { trail.appendChild(h('li', { class: 'stop ' + st }, h('span', { class: 'rbc ' + st, 'aria-hidden': 'true' }), name)); }
      stop(ex.start, state);
      function step() {
        opts.innerHTML = '';
        if (k === ex.steps.length) {
          here.innerHTML = ''; add(here, ['Retour au ventricule gauche : le tour est bouclé, en passant ', h('b', null, 'deux fois par le cœur'), '.']);
          ctx.fb(firstTry === ex.steps.length ? 'ok' : 'info', 'Voyage terminé : ' + firstTry + ' bons choix du premier coup sur ' + ex.steps.length + '.');
          ctx.done(firstTry / ex.steps.length); return;
        }
        var s = ex.steps[k];
        here.innerHTML = ''; add(here, ['Le globule rouge est dans : ', h('b', null, trail.lastChild.textContent), '. Où va-t-il ensuite ?']);
        shuffle(s.o).forEach(function (o) {
          opts.appendChild(h('button', { type: 'button', class: 'opt', onclick: function (e) {
            if (o === s.o[0]) {
              if (s.state) state = s.state;
              stop(o, state);
              if (!missed) { firstTry++; ctx.point(); }
              missed = false; k++;
              ctx.fb('ok', s.state === 'riche' ? 'Dans les poumons, le sang se recharge en dioxygène.' : s.state === 'pauvre' ? 'Dans l’organe, le sang cède son dioxygène aux cellules.' : 'Bien vu.');
              step();
            } else { missed = true; shake(e.currentTarget); e.currentTarget.disabled = true; ctx.fb('ko', s.hint); }
          } }, o));
        });
      }
      step();
      return h('div', { class: 'path-ex' },
        h('div', { class: 'trail-wrap' }, trail),
        h('p', { class: 'trail-key' }, h('span', { class: 'rbc riche' }), 'riche en dioxygène', h('span', { class: 'rbc pauvre' }), 'pauvre en dioxygène'),
        here, opts);
    },

    hotspot: function (ex, ctx) {
      var k = 0, firstTry = 0, missed = false;
      var ask = h('p', { class: 'here' });
      var pic = h('div', { class: 'hot', role: 'button', tabindex: '0', 'aria-label': ex.alt }, h('img', { src: img(ex.img), alt: ex.alt, draggable: 'false' }));
      function askNext() { ask.innerHTML = ''; if (k < ex.targets.length) add(ask, h('b', null, ex.targets[k].q)); }
      pic.addEventListener('click', function (e) {
        if (k >= ex.targets.length) return;
        var r = pic.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
        var t = ex.targets[k];
        var hit = t.zones.some(function (z) { return Math.pow((x - z[0]) / z[2], 2) + Math.pow((y - z[1]) / z[3], 2) <= 1; });
        var pin = h('span', { class: 'pin ' + (hit ? 'ok' : 'ko'), style: 'left:' + x + '%;top:' + y + '%' }, hit ? String(k + 1) : '');
        pic.appendChild(pin);
        if (hit) {
          if (!missed) { firstTry++; ctx.point(); }
          missed = false; ctx.fb('ok', t.ok); k++; askNext();
          if (k === ex.targets.length) ctx.done(firstTry / ex.targets.length);
        } else { missed = true; ctx.fb('ko', t.ko); setTimeout(function () { pin.remove(); }, 1400); }
      });
      askNext();
      return h('div', { class: 'hot-ex' }, ask, pic);
    },

    chart: function (ex, ctx) {
      var wrap = h('div', { class: 'chart-ex' }, chartBox(D.charts[ex.chart]));
      var k = 0, good = 0, zone = h('div');
      function sub() {
        zone.innerHTML = '';
        if (k === ex.qs.length) { ctx.done(good / ex.qs.length); return; }
        var q = ex.qs[k];
        zone.appendChild(h('p', { class: 'here' }, h('b', null, (k + 1) + '. ' + q.q)));
        zone.appendChild(qcmBlock(q, ctx, function (r) {
          good += r; k++;
          if (k < ex.qs.length) zone.appendChild(h('button', { class: 'btn small', type: 'button', onclick: sub }, 'Question suivante'));
          else ctx.done(good / ex.qs.length);
        }));
      }
      sub();
      wrap.appendChild(zone);
      return wrap;
    }
  };

  /* ================================================================ contrôle blanc */
  function examPool() {
    var pool = [];
    D.stations.forEach(function (st) {
      st.exos.forEach(function (ex) {
        if (ex.t === 'qcm') pool.push({ st: st, q: ex.q, o: ex.o, ex: ex.ex });
        if (ex.t === 'vf') ex.items.forEach(function (it) {
          pool.push({ st: st, q: 'Vrai ou faux : ' + it[0], o: it[1] ? ['Vrai', 'Faux'] : ['Faux', 'Vrai'], ex: it[2], fixed: true });
        });
        if (ex.t === 'chart') ex.qs.forEach(function (q) { pool.push({ st: st, q: q.q, o: q.o, ex: q.ex, chart: ex.chart }); });
      });
    });
    return pool;
  }
  function pickExam() {
    var pool = shuffle(examPool()), chosen = [], per = {};
    D.stations.forEach(function (st) { per[st.id] = 0; });
    pool.forEach(function (q) { if (per[q.st.id] < 2) { chosen.push(q); per[q.st.id]++; } });
    pool.forEach(function (q) { if (chosen.length < 15 && chosen.indexOf(q) < 0) chosen.push(q); });
    return shuffle(chosen.slice(0, 15));
  }

  function renderExam() {
    var page = h('div', { class: 'page exam' }, topbar(true));
    app.appendChild(page);
    page.appendChild(h('div', { class: 'st-head', style: '--c:#14213D' }, h('span', { class: 'st-num' }, '15'),
      h('div', null, h('h1', { class: 'plaque' }, 'Contrôle blanc'), h('p', { class: 'st-theme' }, '15 questions tirées au hasard dans tout le chapitre'))));
    var stage = h('div', { class: 'stage' });
    page.appendChild(stage);
    stage.appendChild(h('article', { class: 'card intro' },
      h('p', null, 'Les questions viennent des six stations. Après chaque réponse, tu vois la correction. À la fin, tu sais quelles stations revoir.'),
      S.exam ? h('p', null, 'Ton meilleur score : ', h('b', null, S.exam + ' / 15'), '.') : null,
      h('button', { class: 'btn primary', type: 'button', onclick: start }, 'Commencer le contrôle')));

    function start() {
      var qs = pickExam(), i = 0, score = 0, per = {};
      var rail = h('ol', { class: 'rail' }); qs.forEach(function () { rail.appendChild(h('li')); });
      function ask() {
        stage.innerHTML = '';
        rail.querySelectorAll('li').forEach(function (li, k) { li.className = k < i ? (qs[k]._ok ? 'ok' : 'meh') : k === i ? 'now' : ''; });
        stage.appendChild(rail);
        if (i === qs.length) return end();
        var q = qs[i], fb = h('div', { class: 'fb', 'aria-live': 'polite' });
        var next = h('button', { class: 'btn primary', type: 'button', disabled: true, onclick: function () { i++; ask(); } }, i === qs.length - 1 ? 'Voir mon résultat' : 'Question suivante');
        var ctx = { fb: function (kind, msg) { fb.className = 'fb ' + kind; fb.innerHTML = ''; add(fb, [icon(kind === 'ok' ? 'check' : 'cross'), h('span', null, msg)]); }, point: function () { addPts(5); } };
        var item = q.fixed ? { o: q.o, ex: q.ex } : q;
        var opts = q.fixed ? (function () {
          var w = h('div', { class: 'opts row' });
          ['Vrai', 'Faux'].forEach(function (lab) {
            w.appendChild(h('button', { type: 'button', class: 'opt', onclick: function (e) {
              var ok = lab === q.o[0];
              w.querySelectorAll('.opt').forEach(function (b) { b.disabled = true; if (b.textContent === q.o[0]) b.classList.add('good'); });
              if (!ok) e.currentTarget.classList.add('bad'); else ctx.point();
              ctx.fb(ok ? 'ok' : 'ko', (ok ? 'Bonne réponse. ' : 'Ce n’était pas ça. ') + q.ex);
              done(ok);
            } }, lab));
          });
          return w;
        })() : qcmBlock(item, ctx, function (r) { done(r === 1); });
        function done(ok) { q._ok = ok; if (ok) score++; per[q.st.id] = per[q.st.id] || [0, 0]; per[q.st.id][1]++; if (ok) per[q.st.id][0]++; next.disabled = false; next.classList.add('ready'); }
        stage.appendChild(h('article', { class: 'card exo' },
          h('p', { class: 'exo-n' }, h('span', null, 'Question ' + (i + 1) + ' sur 15'), h('span', { class: 'tag', style: '--c:' + q.st.color }, 'station ' + q.st.name)),
          h('h2', { class: 'exo-q' }, q.q), q.chart ? chartBox(D.charts[q.chart]) : null, opts, fb, h('div', { class: 'exo-foot' }, next)));
      }
      function end() {
        S.exam = Math.max(S.exam || 0, score); save();
        var rows = h('ul', { class: 'bars' });
        D.stations.forEach(function (st) {
          var p = per[st.id]; if (!p) return;
          var r = p[0] / p[1];
          rows.appendChild(h('li', { style: '--c:' + st.color + ';--w:' + Math.round(r * 100) + '%' },
            h('a', { href: '#/station/' + st.id }, st.name), h('span', { class: 'bar' }, h('i')), h('b', null, p[0] + ' / ' + p[1])));
        });
        var weak = D.stations.filter(function (st) { var p = per[st.id]; return p && p[0] / p[1] < 0.6; });
        stage.appendChild(h('article', { class: 'card result' },
          h('p', { class: 'result-k' }, 'Résultat du contrôle blanc'),
          h('p', { class: 'result-big' }, score + ' / 15'),
          h('p', null, score >= 13 ? 'Excellent : tu es prêt pour l’évaluation.' : score >= 10 ? 'Bien. Revois les stations où tu as fait des erreurs.' : 'Revois les stations ci-dessous, puis retente le contrôle.'),
          rows,
          weak.length ? h('p', { class: 'result-tip' }, 'À revoir en priorité : ' + weak.map(function (s) { return s.name; }).join(', ') + '.') : null,
          h('div', { class: 'result-btns' },
            h('button', { class: 'btn primary', type: 'button', onclick: start }, 'Nouveau contrôle'),
            h('a', { class: 'btn', href: '#/' }, 'Plan du réseau'))));
        if (score >= 11) confetti('#FFC531');
      }
      ask();
    }
  }

  /* ================================================================ les mots */
  function renderMots(tab) {
    var page = h('div', { class: 'page mots' }, topbar(true),
      h('div', { class: 'st-head', style: '--c:#0B8FB0' }, h('span', { class: 'st-num' }, 'Aa'),
        h('div', null, h('h1', { class: 'plaque' }, 'Les mots du chapitre'), h('p', { class: 'st-theme' }, D.mots.length + ' mots à savoir définir'))),
      h('div', { class: 'tabs', role: 'tablist' },
        h('a', { role: 'tab', class: 'tab', href: '#/mots', 'aria-selected': tab === 'cards' ? 'true' : 'false' }, 'Cartes mémoire'),
        h('a', { role: 'tab', class: 'tab', href: '#/mots/associer', 'aria-selected': tab === 'match' ? 'true' : 'false' }, 'Associer')));
    app.appendChild(page);
    var body = h('div', { class: 'st-body' }); page.appendChild(body);
    if (tab === 'match') return motsMatch(body);

    var onlyLeft = false;
    var count = h('p', { class: 'mots-count' });
    var grid = h('div', { class: 'cards' });
    function known(w) { return S.known.indexOf(w) > -1; }
    function paint() {
      grid.innerHTML = '';
      count.textContent = fr(S.known.length + ' mot' + (S.known.length > 1 ? 's' : '') + ' sur ' + D.mots.length + ' marqué' + (S.known.length > 1 ? 's' : '') + ' « je savais ».');
      D.mots.filter(function (m) { return !onlyLeft || !known(m[0]); }).forEach(function (m) {
        var card = h('div', { class: 'fcard' + (known(m[0]) ? ' known' : '') });
        var flip = h('button', { type: 'button', class: 'fcard-in', 'aria-label': 'Retourner la carte : ' + m[0] },
          h('span', { class: 'face face-front' }, h('b', null, m[0]), h('small', null, 'Donne la définition, puis retourne la carte.')),
          h('span', { class: 'face face-back' }, h('span', null, m[1])));
        flip.addEventListener('click', function () { card.classList.toggle('flipped'); });
        card.appendChild(flip);
        card.appendChild(h('div', { class: 'fcard-btns' },
          h('button', { type: 'button', class: 'mini ok', onclick: function () { if (!known(m[0])) { S.known.push(m[0]); addPts(2); save(); } paint(); } }, 'Je savais'),
          h('button', { type: 'button', class: 'mini', onclick: function () { S.known = S.known.filter(function (w) { return w !== m[0]; }); save(); paint(); } }, 'À revoir')));
        grid.appendChild(card);
      });
      if (!grid.children.length) grid.appendChild(h('p', { class: 'empty' }, 'Tu as marqué tous les mots. Passe au jeu « Associer » pour vérifier.'));
    }
    body.appendChild(h('div', { class: 'mots-tools' }, count,
      h('label', { class: 'switch' }, h('input', { type: 'checkbox', onchange: function (e) { onlyLeft = e.target.checked; paint(); } }), ' Seulement les mots à revoir')));
    body.appendChild(grid);
    paint();
  }

  function motsMatch(body) {
    var stage = h('div', { class: 'stage' }); body.appendChild(stage);
    function round() {
      stage.innerHTML = '';
      var pairs = shuffle(D.mots).slice(0, 6), fb = h('div', { class: 'fb', 'aria-live': 'polite' });
      var again = h('button', { class: 'btn primary', type: 'button', disabled: true, onclick: round }, 'Nouvelle série');
      var ctx = { fb: function (kind, msg) { fb.className = 'fb ' + kind; fb.innerHTML = ''; add(fb, [icon(kind === 'ok' ? 'check' : 'cross'), h('span', null, msg)]); },
        point: function () { addPts(2); }, done: function (r) { again.disabled = false; again.classList.add('ready'); if (r === 1) confetti('#0B8FB0'); } };
      stage.appendChild(h('article', { class: 'card exo' }, h('h2', { class: 'exo-q' }, 'Associe chaque mot à sa définition.'),
        RENDER.match({ pairs: pairs }, ctx), fb, h('div', { class: 'exo-foot' }, again)));
    }
    round();
  }

  /* ================================================================ confettis */
  function confetti(color) {
    if (REDUCED) return;
    var cols = [color, '#FFC531', '#1C6FD0', '#D6336C', '#0B8FB0'];
    var box = h('div', { class: 'confetti', 'aria-hidden': 'true' });
    for (var i = 0; i < 70; i++) {
      box.appendChild(h('i', { style: 'left:' + Math.random() * 100 + '%;background:' + cols[i % cols.length] +
        ';animation-delay:' + (Math.random() * 0.4).toFixed(2) + 's;--dx:' + Math.round(Math.random() * 160 - 80) + 'px;--r:' + Math.round(Math.random() * 720) + 'deg' }));
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2600);
  }

  window.addEventListener('hashchange', route);
  route();
})();
