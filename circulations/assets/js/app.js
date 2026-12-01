/* Circulations 4e — moteur du site (pages, visionneuse, quiz).
   Le contenu (activités, documents, quiz, tips) est dans data.js. */
(function () {
  'use strict';
  var S = window.SITE;
  var app = document.getElementById('app');
  var REDUCE = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ progression (reste sur l'appareil) */
  var KEY = 'circ4e-v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* stockage indisponible : on continue sans */ } }
  var store = load();
  if (!store.best) store.best = {};

  /* ------------------------------------------------------------ outils */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  function svg(markup) { var s = document.createElement('span'); s.innerHTML = markup; return s.firstChild; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function plural(n, s, p) { return n + ' ' + (n > 1 ? (p || s + 's') : s); }
  function corrVisible(id) { return S.CORRECTIONS_VISIBLES[id] !== false; }
  function estCorrection(d) { return d.cle === 'corrige' || d.correction; }

  var I = {
    dl: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>',
    open: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
    lock: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    piege: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4"/><path d="M12 17.5v.01"/></svg>',
    memo: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4V3z"/></svg>',
    methode: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    interro: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/></svg>'
  };
  var STAR = 'M12 2.8l2.85 5.8 6.4.93-4.63 4.5 1.1 6.37L12 17.4l-5.72 3l1.1-6.37-4.63-4.5 6.4-.93z';
  function stars(n, big) {
    var s = '<span class="' + (big ? 'big-stars' : 'stars') + '" role="img" aria-label="' + n + ' étoile' + (n > 1 ? 's' : '') + ' sur 3">';
    for (var i = 0; i < 3; i++) s += '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="' + (i < n ? 'on' : 'no') + '" stroke-width="1.6" stroke-linejoin="round" d="' + STAR + '"/></svg>';
    return svg(s + '</span>');
  }
  function etoiles(ok, total) { var r = ok / total; return r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0; }

  /* ------------------------------------------------------------ navigation */
  var keyHandler = null;
  document.addEventListener('keydown', function (e) { if (keyHandler && !e.ctrlKey && !e.metaKey && !e.altKey) keyHandler(e); });
  var lastPage = null;

  var TABS = [
    { id: 'fiche', label: 'Fiche' },
    { id: 'correction', label: 'Correction' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'tips', label: 'Tips' }
  ];
  var CTABS = [
    { id: 'route', label: 'Feuille de route' },
    { id: 'schema', label: 'Schéma bilan' },
    { id: 'quiz', label: 'Grand quiz' }
  ];

  function route() {
    keyHandler = null;
    var cf = document.querySelector('.confetti'); if (cf) cf.remove();
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    var page = 'home', view = null;
    if (parts[0] === 'act') {
      var a = S.activites.filter(function (x) { return String(x.num) === parts[1]; })[0];
      if (a) {
        var tab = TABS.some(function (t) { return t.id === parts[2]; }) ? parts[2] : 'fiche';
        page = a.id; view = function () { return pageActivite(a, tab); };
      }
    } else if (parts[0] === 'chapitre') {
      var ct = CTABS.some(function (t) { return t.id === parts[1]; }) ? parts[1] : 'route';
      page = 'chapitre'; view = function () { return pageChapitre(ct); };
    }
    if (!view) view = pageAccueil;

    var samePage = page === lastPage, y = window.scrollY;
    app.innerHTML = '';
    add(app, view());
    if (samePage) {
      var head = app.querySelector('.act-head');
      var natural = head ? head.offsetTop + head.offsetHeight : 0;
      window.scrollTo(0, Math.min(y, natural));
    } else {
      window.scrollTo(0, 0);
      var h1 = app.querySelector('h1');
      if (h1 && lastPage !== null) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
    }
    lastPage = page;
  }
  window.addEventListener('hashchange', route);

  /* ------------------------------------------------------------ accueil */
  function hero() {
    var box = h('div', { class: 'pulse-box' + (REDUCE ? '' : ' anim'), 'aria-hidden': 'true' });
    box.appendChild(svg(
      '<svg class="pulse" viewBox="0 0 1200 110" preserveAspectRatio="none" focusable="false">' +
      '<defs><linearGradient id="g-pulse" x1="0" x2="1" y1="0" y2="0">' +
      '<stop offset="0" stop-color="#B42318"/><stop offset=".47" stop-color="#B42318"/><stop offset=".62" stop-color="#2A873D"/><stop offset="1" stop-color="#2A873D"/>' +
      '</linearGradient></defs>' +
      '<path stroke="url(#g-pulse)" d="M0 62H140L160 62C165 53 175 53 180 62L196 62L204 72L216 8L230 102L240 62L262 62C272 47 290 47 300 62H440' +
      'L460 62C465 53 475 53 480 62L496 62L504 72L516 8L530 102L540 62L562 62C572 47 590 47 600 62H660' +
      'Q682.5 38 705 62T750 62T795 62T840 62T885 62T930 62T975 62T1020 62T1065 62T1110 62T1155 62T1200 62"/></svg>'));
    box.appendChild(h('span', { class: 'pulse-lab l1' }, 'le sang'));
    box.appendChild(h('span', { class: 'pulse-lab l2' }, 'la sève'));
    return h('section', { class: 'hero' },
      h('div', { class: 'wrap' },
        h('p', { class: 'hero-meta' }, 'SVT 4e, chapitre 2'),
        h('h1', null, 'Les circulations au sein des êtres vivants'),
        h('p', { class: 'hero-lead' }, 'Les fiches des six activités et leurs corrections, un quiz par activité pour t’entraîner avant l’interro, et des conseils pour éviter les pièges.')),
      box);
  }

  function carte(a) {
    var best = store.best[a.id];
    var lien = function (tab, contenu, off) { return h('a', { class: 'chip' + (off ? ' off' : ''), href: '#/act/' + a.num + '/' + tab }, contenu); };
    return h('li', { class: 'card', style: '--c:' + a.couleur },
      h('a', { class: 'card-main', href: '#/act/' + a.num },
        h('span', { class: 'card-num', 'aria-hidden': 'true' }, a.num),
        h('span', null,
          h('h3', { class: 'card-title' }, h('span', { class: 'sr' }, 'Activité ' + a.num + ' : '), a.nom),
          h('span', { class: 'card-res' }, a.resume))),
      h('img', { class: 'card-thumb', src: 'docs/' + a.id + '/fiche-mini.webp', alt: '', loading: 'lazy', width: 420, height: 594 }),
      h('div', { class: 'card-links' },
        lien('fiche', 'Fiche'),
        lien('correction', corrVisible(a.id) ? 'Correction' : 'Correction bientôt', !corrVisible(a.id)),
        lien('quiz', ['Quiz', best ? stars(best.stars) : null]),
        lien('tips', 'Tips')));
  }

  function pageAccueil() {
    document.title = 'Les circulations au sein des êtres vivants · SVT 4e';
    var bestG = store.best.grand;
    return [
      hero(),
      h('section', { class: 'sec' }, h('div', { class: 'wrap' },
        h('h2', { class: 'sec-t' }, 'Les six activités'),
        h('ol', { class: 'cards' }, S.activites.map(carte)))),
      h('section', { class: 'sec' }, h('div', { class: 'wrap' },
        h('h2', { class: 'sec-t' }, 'Pour tout le chapitre'),
        h('div', { class: 'chap-grid' },
          h('a', { class: 'tile', href: '#/chapitre/route' },
            h('img', { src: 'docs/chapitre/feuille-de-route-mini.webp', alt: '', loading: 'lazy', width: 420, height: 594 }),
            h('div', null, h('h3', null, 'La feuille de route'), h('p', null, 'Tout ce qu’il faut savoir pour l’évaluation, à cocher au fur et à mesure.'))),
          h('a', { class: 'tile', href: '#/chapitre/schema' },
            h('img', { src: 'docs/chapitre/schema-bilan-mini.webp', alt: '', loading: 'lazy', width: 420, height: 594 }),
            h('div', null, h('h3', null, 'Le schéma bilan'), h('p', null, 'Le chapitre en un seul schéma, à compléter avec les bilans des activités.'))),
          h('div', { class: 'tile tile-quiz' },
            h('h3', null, 'Le grand quiz'),
            h('p', null, '15 questions tirées au hasard dans les six activités. Idéal la veille de l’évaluation.'),
            bestG ? h('p', { class: 'rec' }, 'Ton record : ' + bestG.pts + ' points', stars(bestG.stars)) : null,
            h('a', { class: 'btn btn-light', href: '#/chapitre/quiz' }, 'Lancer le grand quiz')))))
    ];
  }

  /* ------------------------------------------------------------ documents */
  function docBlock(d, couleur) {
    var base = d.pdf.replace(/\.pdf$/, '');
    var pages = [];
    for (var i = 1; i <= d.pages; i++) {
      pages.push(h('a', { class: 'page', href: base + '-' + i + '.webp', target: '_blank', rel: 'noopener', title: 'Agrandir la page ' + i },
        h('img', { src: base + '-' + i + '.webp', alt: d.label + ', page ' + i + ' sur ' + d.pages, width: 1075, height: 1521, loading: i > 1 ? 'lazy' : 'eager', decoding: 'async' })));
    }
    return h('section', { class: 'doc' },
      h('div', { class: 'doc-bar' },
        h('h2', { class: 'doc-t' }, d.label, h('small', null, plural(d.pages, 'page') + ' A4, à imprimer ou à lire ici')),
        h('a', { class: 'btn ' + (couleur ? 'btn-c' : 'btn-solid'), href: d.pdf, download: d.nom }, svg(I.dl), 'Télécharger le PDF'),
        h('a', { class: 'btn', href: d.pdf, target: '_blank', rel: 'noopener' }, svg(I.open), 'Ouvrir')),
      h('p', { class: 'page-hint' }, 'Touche une page pour l’agrandir.'),
      h('div', { class: 'pages' }, pages));
  }
  function verrou(quoi) {
    return h('div', { class: 'locked' }, svg(I.lock),
      h('h2', null, quoi + ' arrive bientôt'),
      h('p', null, 'Ton professeur la mettra en ligne après la séance. En attendant, entraîne-toi avec le quiz et les tips.'));
  }

  /* ------------------------------------------------------------ page activité */
  function tabsNav(list, base, current, label) {
    return h('nav', { class: 'tabs', 'aria-label': label },
      h('div', { class: 'wrap' }, list.map(function (t) {
        return h('a', { class: 'tab', href: base + t.id, 'aria-current': t.id === current ? 'page' : null }, t.label);
      })));
  }

  function pageActivite(a, tab) {
    var lab = TABS.filter(function (t) { return t.id === tab; })[0].label;
    document.title = lab + ' · Activité ' + a.num + ' · ' + a.nom;
    var i = S.activites.indexOf(a), prev = S.activites[i - 1], next = S.activites[i + 1];
    var panel;
    if (tab === 'fiche') panel = a.docs.filter(function (d) { return !estCorrection(d); }).map(function (d) { return docBlock(d, true); });
    else if (tab === 'correction') panel = corrVisible(a.id) ? a.docs.filter(estCorrection).map(function (d) { return docBlock(d, false); }) : verrou('La correction');
    else if (tab === 'tips') panel = tipsPanel(a);
    else panel = quizIntro({ id: a.id, titre: 'Quiz de l’activité ' + a.num, questions: a.quiz, couleur: a.couleur, retour: '#/act/' + a.num + '/tips', retourLabel: 'Lire les tips' });

    return h('div', { style: '--c:' + a.couleur },
      h('header', { class: 'act-head' }, h('div', { class: 'wrap' },
        h('a', { class: 'back', href: '#/' }, svg(I.back), 'Toutes les activités'),
        h('div', { class: 'act-row' },
          h('span', { class: 'act-num', 'aria-hidden': 'true' }, a.num),
          h('div', null,
            h('h1', null, h('span', { class: 'sr' }, 'Activité ' + a.num + ' : '), a.titre),
            h('p', { class: 'lead' }, a.resume))))),
      tabsNav(TABS, '#/act/' + a.num + '/', tab, 'Sections de l’activité ' + a.num),
      h('div', { class: 'panel' }, h('div', { class: 'wrap' + (tab === 'tips' ? '' : ' narrow') }, panel)),
      h('nav', { class: 'wrap pager' + (tab === 'tips' ? '' : ' narrow'), 'aria-label': 'Autres activités' },
        prev ? h('a', { class: 'prev', href: '#/act/' + prev.num + '/' + tab }, h('small', null, 'Activité précédente'), h('strong', null, prev.num + '. ' + prev.nom)) : null,
        next ? h('a', { class: 'next', href: '#/act/' + next.num + '/' + tab }, h('small', null, 'Activité suivante'), h('strong', null, next.num + '. ' + next.nom)) : null));
  }

  var TIP = { piege: 'Le piège', memo: 'Pour retenir', methode: 'Méthode', interro: 'Le jour de l’interro' };
  function tipsPanel(a) {
    return [
      h('div', { class: 'tips' }, a.tips.map(function (t) {
        return h('article', { class: 'tip ' + t.type },
          h('span', { class: 'tip-type' }, svg(I[t.type]), TIP[t.type]),
          h('h3', null, t.titre),
          h('p', null, t.txt));
      })),
      h('div', { class: 'tips-cta' },
        h('p', null, 'Tu as tout lu ? Vérifie que tu as retenu.'),
        h('a', { class: 'btn btn-c', href: '#/act/' + a.num + '/quiz' }, 'Faire le quiz'))
    ];
  }

  /* ------------------------------------------------------------ page chapitre */
  function pageChapitre(tab) {
    var lab = CTABS.filter(function (t) { return t.id === tab; })[0].label;
    document.title = lab + ' · Chapitre 2 · SVT 4e';
    var D = {}; S.chapitre.docs.forEach(function (d) { D[d.cle] = d; });
    var panel;
    if (tab === 'route') panel = docBlock(D.route, false);
    else if (tab === 'schema') panel = [docBlock(D.schema, false), corrVisible('chapitre') ? docBlock(D['schema-corrige'], false) : h('div', { class: 'doc' }, verrou('Le schéma complété'))];
    else panel = quizIntro({ id: 'grand', titre: 'Le grand quiz', questions: grandQuiz, couleur: '#14213D', grand: true, retour: '#/', retourLabel: 'Revoir les activités' });
    return h('div', { style: '--c:#14213D' },
      h('header', { class: 'act-head' }, h('div', { class: 'wrap' },
        h('a', { class: 'back', href: '#/' }, svg(I.back), 'Toutes les activités'),
        h('div', { class: 'act-row' }, h('div', null,
          h('h1', null, 'Tout le chapitre'),
          h('p', { class: 'lead' }, 'Les circulations au sein des êtres vivants : ce qu’il faut savoir, le schéma qui résume tout, et un quiz qui mélange les six activités.'))))),
      tabsNav(CTABS, '#/chapitre/', tab, 'Sections du chapitre'),
      h('div', { class: 'panel' }, h('div', { class: 'wrap narrow' }, panel)));
  }

  // 15 questions : 2 par activité, puis 3 de plus au hasard
  function grandQuiz() {
    var pris = [], reste = [];
    S.activites.forEach(function (a) {
      var qs = shuffle(a.quiz).map(function (q) { return Object.assign({ from: a }, q); });
      pris = pris.concat(qs.slice(0, 2)); reste = reste.concat(qs.slice(2));
    });
    return shuffle(pris.concat(shuffle(reste).slice(0, 3)));
  }

  /* ------------------------------------------------------------ quiz */
  var BRAVO = ['Bien vu !', 'Exact !', 'Bravo !', 'C’est ça !', 'Parfait !'];
  var OUPS = ['Pas tout à fait.', 'Pas cette fois.', 'Ce n’est pas ça.'];

  function quizIntro(cfg) {
    var box = h('div', { class: 'quiz', style: '--c:' + cfg.couleur });
    function intro() {
      var n = typeof cfg.questions === 'function' ? 15 : cfg.questions.length;
      var best = store.best[cfg.id];
      box.innerHTML = '';
      add(box, h('div', { class: 'q-intro' },
        h('h2', null, cfg.titre),
        h('p', null, cfg.grand ? '15 questions tirées au hasard dans tout le chapitre : à chaque partie, de nouvelles questions.' : plural(n, 'question') + ' sur ce qu’il faut savoir pour l’interro.'),
        h('ul', { class: 'rules' },
          h('li', null, h('b', null, '+10'), 'pour chaque bonne réponse'),
          h('li', null, h('b', null, '+5'), 'en bonus dès 3 bonnes réponses d’affilée'),
          h('li', null, h('b', null, '★★★'), 'si tu as au moins 9 bonnes réponses sur 10')),
        best ? h('p', { class: 'rec' }, 'Ton record : ' + best.pts + ' points', stars(best.stars)) : null,
        h('div', null, h('button', { class: 'btn btn-c', type: 'button', onclick: start }, 'Commencer le quiz'))));
    }
    function start() { runQuiz(box, cfg, intro); }
    intro();
    return box;
  }

  function prepare(q) {
    var p = Object.assign({}, q);
    if (q.t === 'qcm') p.opts = shuffle(q.o.map(function (t, k) { return { t: t, ok: k === 0 }; }));
    if (q.t === 'ordre') { do { p.melange = shuffle(q.items); } while (p.melange.join('|') === q.items.join('|')); }
    if (q.t === 'trou') {
      var seg = q.q.split(/\[\[(.+?)\]\]/);
      p.seg = seg; p.reps = seg.filter(function (s, k) { return k % 2 === 1; });
      p.pool = shuffle(p.reps.concat(q.leurres || []));
    }
    return p;
  }

  function runQuiz(box, cfg, backToIntro) {
    var list = (typeof cfg.questions === 'function' ? cfg.questions() : shuffle(cfg.questions)).map(prepare);
    var st = { i: 0, pts: 0, streak: 0, res: [] };

    function show() {
      var q = list[st.i];
      box.innerHTML = '';
      keyHandler = null;
      var dots = h('div', { class: 'dots', 'aria-hidden': 'true' }, list.map(function (x, k) {
        var r = st.res[k];
        return h('span', { class: 'dot' + (k === st.i ? ' now' : r ? (r.ok ? ' ok' : ' bad') : '') });
      }));
      var score = h('div', { class: 'score' }, h('span', { class: 'pts' }, st.pts), h('small', null, 'points'),
        st.streak >= 2 ? h('span', { class: 'streak' }, 'Série de ' + st.streak) : null);
      add(box, h('div', { class: 'q-top' }, dots, score));
      add(box, h('p', { class: 'q-meta' }, 'Question ' + (st.i + 1) + ' sur ' + list.length,
        q.from ? h('span', { class: 'q-from', style: '--qc:' + q.from.couleur }, 'Activité ' + q.from.num) : null));
      if (q.img) add(box, h('figure', { class: 'q-img' },
        h('a', { href: 'assets/img/' + q.img, target: '_blank', rel: 'noopener', title: 'Agrandir le document' },
          h('img', { src: 'assets/img/' + q.img, alt: 'Document à utiliser pour répondre' }))));
      var fb = h('div', { class: 'fb', 'aria-live': 'polite' });
      var nextRow = h('div', { class: 'next-row' });
      var zone = h('div');
      var qText = q.t === 'trou' ? h('p', { class: 'q-text' }, 'Complète la phrase.') : h('p', { class: 'q-text' }, q.q);
      if (q.t === 'vf') qText = h('p', { class: 'q-text' }, h('span', { class: 'sr' }, 'Vrai ou faux : '), q.q);
      add(box, [qText, zone, fb, nextRow]);

      function done(ok, extra) {
        keyHandler = null;
        var bonus = 0;
        if (ok) { st.streak++; st.pts += 10; if (st.streak >= 3) { bonus = 5; st.pts += 5; } } else st.streak = 0;
        st.res[st.i] = { q: q, ok: ok, extra: extra };
        var pe = box.querySelector('.score .pts'); pe.textContent = st.pts; if (ok) { pe.classList.remove('bump'); void pe.offsetWidth; pe.classList.add('bump'); }
        var sk = box.querySelector('.streak');
        if (st.streak >= 2) { if (!sk) { sk = h('span', { class: 'streak' }); box.querySelector('.score').appendChild(sk); } sk.textContent = 'Série de ' + st.streak; }
        else if (sk) sk.remove();
        box.querySelectorAll('.dot')[st.i].className = 'dot ' + (ok ? 'ok' : 'bad');
        fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
        add(fb, h('p', { class: 'fb-t' }, ok ? pick(BRAVO) : pick(OUPS), bonus ? h('span', { class: 'fb-bonus' }, '+10 et +5 de bonus') : ok ? h('span', { class: 'fb-bonus' }, '+10') : null));
        if (!ok && extra) add(fb, h('p', { class: 'fb-ans' }, extra));
        add(fb, h('p', { class: 'fb-ex' }, q.ex));
        var last = st.i === list.length - 1;
        var nb = h('button', { class: 'btn btn-c', type: 'button', onclick: function () { if (last) fin(); else { st.i++; show(); box.scrollIntoView({ block: 'start', behavior: REDUCE ? 'auto' : 'smooth' }); } } },
          last ? 'Voir mon résultat' : 'Question suivante');
        add(nextRow, nb);
        nb.focus({ preventScroll: true });
        nextRow.scrollIntoView({ block: 'nearest', behavior: REDUCE ? 'auto' : 'smooth' });
        keyHandler = function (e) { if (e.key === 'Enter' && document.activeElement === document.body) nb.click(); };
      }

      /* --- QCM et vrai/faux --- */
      if (q.t === 'qcm' || q.t === 'vf') {
        var choix = q.t === 'qcm' ? q.opts : [{ t: 'Vrai', ok: q.a === true }, { t: 'Faux', ok: q.a === false }];
        var L = 'ABCD';
        var btns = choix.map(function (c, k) {
          return h('button', { class: 'opt', type: 'button', onclick: function () { choisir(k); } },
            q.t === 'qcm' ? h('span', { class: 'k', 'aria-hidden': 'true' }, L[k]) : null, c.t);
        });
        add(zone, h('div', { class: 'opts' + (q.t === 'vf' ? ' vf' : '') }, btns));
        var choisir = function (k) {
          if (btns[0].disabled) return;
          btns.forEach(function (b, j) {
            b.disabled = true;
            if (choix[j].ok) b.classList.add('is-ok');
            else if (j === k) b.classList.add('is-bad');
            else b.classList.add('dim');
          });
          var bonne = choix.filter(function (c) { return c.ok; })[0].t;
          done(choix[k].ok, q.t === 'qcm' ? 'La bonne réponse : ' + bonne + '.' : 'C’était ' + bonne.toLowerCase() + '.');
        };
        keyHandler = function (e) {
          var k = -1, key = e.key.toLowerCase();
          if (q.t === 'qcm') { k = 'abcd'.indexOf(key); if (k < 0) k = '1234'.indexOf(key); }
          else k = key === 'v' ? 0 : key === 'f' ? 1 : -1;
          if (k >= 0 && k < btns.length) { e.preventDefault(); choisir(k); }
        };
      }

      /* --- remettre dans l'ordre --- */
      if (q.t === 'ordre') {
        var placed = [];
        var slots = h('ol', { class: 'slots' });
        var pool = h('div', { class: 'pool' });
        var valider = h('button', { class: 'btn btn-c', type: 'button', disabled: true, onclick: verifier }, 'Valider');
        var reset = h('button', { class: 'btn', type: 'button', onclick: function () { placed = []; draw(); } }, 'Recommencer');
        add(zone, [h('p', { class: 'q-hint' }, 'Touche les étiquettes dans le bon ordre. Touche une case remplie pour la vider.'), slots, pool, h('div', { class: 'q-actions' }, valider, reset)]);
        var draw = function () {
          slots.innerHTML = ''; pool.innerHTML = '';
          q.items.forEach(function (x, k) {
            var v = placed[k];
            add(slots, v != null
              ? h('li', { class: 'slot full' }, h('button', { type: 'button', style: 'all:unset;cursor:pointer;flex:1', 'aria-label': 'Retirer : ' + v, onclick: function () { placed.splice(k, 1); draw(); } }, v))
              : h('li', { class: 'slot' }, h('span', { class: 'sr' }, 'case vide')));
          });
          q.melange.forEach(function (x) {
            if (placed.indexOf(x) < 0) add(pool, h('button', { class: 'word', type: 'button', onclick: function () { placed.push(x); draw(); var nx = pool.querySelector('.word'); if (nx) nx.focus(); } }, x));
          });
          valider.disabled = placed.length !== q.items.length;
          if (!valider.disabled) valider.focus();
        };
        function verifier() {
          var ok = placed.every(function (x, k) { return x === q.items[k]; });
          slots.innerHTML = '';
          q.items.forEach(function (bon, k) {
            var juste = placed[k] === bon;
            add(slots, h('li', { class: 'slot ' + (juste ? 'is-ok' : 'is-bad') }, h('span', null, placed[k]), juste ? null : h('span', { class: 'fix' }, bon)));
          });
          pool.remove(); valider.parentNode.remove();
          done(ok, ok ? null : 'Le bon ordre : ' + q.items.join(', ') + '.');
        }
        draw();
      }

      /* --- texte à trous --- */
      if (q.t === 'trou') {
        var fill = q.reps.map(function () { return null; });
        var phrase = h('p', { class: 'trou' });
        var pool2 = h('div', { class: 'pool' });
        var valider2 = h('button', { class: 'btn btn-c', type: 'button', disabled: true, onclick: verifier2 }, 'Valider');
        add(zone, [h('p', { class: 'q-hint' }, 'Touche un mot pour le placer dans le premier trou libre. Touche un trou rempli pour le vider.'), phrase, pool2, h('div', { class: 'q-actions' }, valider2)]);
        var draw2 = function () {
          phrase.innerHTML = ''; pool2.innerHTML = '';
          var b = 0;
          q.seg.forEach(function (s, k) {
            if (k % 2 === 0) { add(phrase, s); return; }
            var idx = b++;
            add(phrase, h('button', { class: 'blank', type: 'button', 'aria-label': fill[idx] ? 'Trou ' + (idx + 1) + ' : ' + fill[idx] + ', toucher pour vider' : 'Trou ' + (idx + 1) + ' vide',
              onclick: function () { fill[idx] = null; draw2(); } }, fill[idx] || ''));
          });
          var dispo = q.pool.slice();
          fill.forEach(function (f) { if (f) { var j = dispo.indexOf(f); if (j >= 0) dispo.splice(j, 1); } });
          dispo.forEach(function (w) {
            add(pool2, h('button', { class: 'word', type: 'button', onclick: function () { var j = fill.indexOf(null); if (j >= 0) { fill[j] = w; draw2(); var nx = pool2.querySelector('.word'); if (nx && fill.indexOf(null) >= 0) nx.focus(); } } }, w));
          });
          valider2.disabled = fill.indexOf(null) >= 0;
          if (!valider2.disabled) valider2.focus();
        };
        function verifier2() {
          var ok = fill.every(function (f, k) { return f === q.reps[k]; });
          phrase.innerHTML = '';
          var b = 0;
          q.seg.forEach(function (s, k) {
            if (k % 2 === 0) { add(phrase, s); return; }
            var idx = b++, juste = fill[idx] === q.reps[idx];
            add(phrase, h('span', { class: 'blank ' + (juste ? 'is-ok' : 'is-bad') }, fill[idx]));
            if (!juste) add(phrase, h('span', { class: 'blank-fix' }, q.reps[idx]));
          });
          pool2.remove(); valider2.parentNode.remove();
          done(ok, ok ? null : 'La phrase juste : ' + q.q.replace(/\[\[(.+?)\]\]/g, '$1'));
        }
        draw2();
      }
    }

    function fin() {
      keyHandler = null;
      var ok = st.res.filter(function (r) { return r.ok; }).length, n = list.length;
      var e = etoiles(ok, n);
      var prev = store.best[cfg.id];
      var record = !prev || st.pts > prev.pts;
      if (record) { store.best[cfg.id] = { pts: st.pts, stars: Math.max(e, prev ? prev.stars : 0), ok: ok, n: n }; }
      else if (e > prev.stars) { prev.stars = e; }
      save();
      var msg = e === 3 ? (cfg.grand ? 'Prêt pour l’évaluation ! Rejoue pour tomber sur d’autres questions.' : 'Prêt pour l’interro ! Tu peux aussi tenter le grand quiz du chapitre.')
        : e === 2 ? 'Bien joué. Revois tes erreurs, puis rejoue pour décrocher la troisième étoile.'
        : e === 1 ? 'C’est un début. Relis les tips et la correction, puis retente ta chance.'
        : 'Relis la fiche et les tips, puis réessaie : chaque essai t’aide à retenir.';
      var erreurs = st.res.filter(function (r) { return !r.ok; });
      var errBox = h('div', { class: 'errs', hidden: true }, erreurs.map(function (r) {
        var q = r.q;
        var titre = q.t === 'trou' ? q.q.replace(/\[\[(.+?)\]\]/g, '…') : q.t === 'vf' ? 'Vrai ou faux : ' + q.q : q.q;
        return h('article', { class: 'err' }, h('h3', null, titre), q.img ? h('img', { src: 'assets/img/' + q.img, alt: 'Le schéma de la question', loading: 'lazy' }) : null, r.extra ? h('p', { class: 'ans' }, r.extra) : null, h('p', null, q.ex));
      }));
      box.innerHTML = '';
      add(box, h('div', { class: 'q-end' },
        stars(e, true),
        h('h2', null, ok + ' bonne' + (ok > 1 ? 's' : '') + ' réponse' + (ok > 1 ? 's' : '') + ' sur ' + n),
        h('p', { class: 'pts' }, h('b', null, st.pts + ' points'), prev && !record ? ' (ton record : ' + prev.pts + ' points)' : ''),
        record && prev ? h('p', null, h('span', { class: 'newrec' }, 'Nouveau record !')) : null,
        h('p', { class: 'msg' }, msg),
        h('div', { class: 'q-actions' },
          h('button', { class: 'btn btn-c', type: 'button', onclick: function () { runQuiz(box, cfg, backToIntro); box.scrollIntoView({ block: 'start' }); } }, 'Rejouer'),
          erreurs.length ? h('button', { class: 'btn', type: 'button', 'aria-expanded': 'false', onclick: function (ev) {
            errBox.hidden = !errBox.hidden; ev.currentTarget.setAttribute('aria-expanded', String(!errBox.hidden));
            ev.currentTarget.textContent = errBox.hidden ? 'Revoir mes erreurs' : 'Masquer mes erreurs';
          } }, 'Revoir mes erreurs') : null,
          h('a', { class: 'btn', href: cfg.retour }, cfg.retourLabel)),
        errBox));
      box.scrollIntoView({ block: 'start', behavior: REDUCE ? 'auto' : 'smooth' });
      if (e === 3 || (record && prev)) confettis();
    }
    show();
  }

  function confettis() {
    if (REDUCE) return;
    var c = h('div', { class: 'confetti', 'aria-hidden': 'true' });
    var cols = S.activites.map(function (a) { return a.couleur; }).concat(['#FFC531', '#FFC531']);
    for (var i = 0; i < 70; i++) {
      var d = document.createElement('i');
      d.style.left = (Math.random() * 100) + 'vw';
      d.style.background = pick(cols);
      d.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      d.style.animationDelay = (Math.random() * 0.5) + 's';
      d.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
      c.appendChild(d);
    }
    document.body.appendChild(c);
    setTimeout(function () { c.remove(); }, 4200);
  }

  /* ------------------------------------------------------------ pied de page */
  var foot = document.getElementById('foot-extra');
  if (foot && S.LIEN_REVISIONS) add(foot, h('a', { href: S.LIEN_REVISIONS }, 'Réviser aussi sur Ligne vitale'));

  var skip = document.querySelector('.skip');
  if (skip) skip.addEventListener('click', function (e) {
    e.preventDefault(); app.setAttribute('tabindex', '-1'); app.focus();
  });

  route();
})();
