/* Renders a Verhalen page from window.VH (cheatsheet/verhaal_data_chN.js), made for printing and reading.
   window.VH_MODE = 'kort' (short text per concept, one box per page, cards in a grid)
                  | 'lang' (the full story per concept, one box starts a new page, cards never split). */
(function () {
  'use strict';
  var V = window.VH, el = document.getElementById('vh'), LONG = window.VH_MODE === 'lang';
  if (!V || !el) { if (el) el.innerHTML = '<p>De gegevens van dit hoofdstuk zijn niet geladen.</p>'; return; }
  document.body.classList.add(LONG ? 'lang' : 'kort');
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hc(h) { return 'style="--hc:' + esc(h.color) + '"'; }
  function tks(it) { return it.trick && it.trick.length ? ' <span class="tks">' + it.trick.map(esc).join('') + '</span>' : ''; }
  function file(n, lang) { return 'verhaal_ch' + n + (lang ? '_lang' : '') + '.html'; }

  var CH = { 1: 'Chromosomes', 2: 'Cancer', 3: 'Viruses', 4: 'Techniques' };
  var html = '<nav class="nav noprint"><a href="index.html">← Cheatsheets</a><a href="../index.html">All chapters</a>' +
    [1, 2, 3, 4].map(function (n) { return n === V.ch ? '<b>H' + n + ' · ' + CH[n] + '</b>' : '<a href="' + file(n, LONG) + '">H' + n + ' · ' + CH[n] + '</a>'; }).join('') + '</nav>';
  html += '<p class="noprint how"><b>' + (LONG ? 'Uitgebreide versie' : 'Korte versie') + '</b> · ' +
    (LONG ? '<a href="' + file(V.ch, false) + '">naar de korte versie</a>' : '<a href="' + file(V.ch, true) + '">naar de uitgebreide versie</a>') +
    ' · <a href="verhaal_ch' + V.ch + (LONG ? '_lang' : '_kort') + '.pdf"><b>PDF om af te drukken</b></a> (A4). Pagina 1 is de kaart; daarna begint elke bak op een nieuwe pagina.</p>';

  // page 1: the map
  html += '<section class="mappage"><h1>Hoofdstuk ' + V.ch + ' · ' + esc(V.title) + '</h1>';
  html += '<p class="big">' + esc(V.big) + '</p><p class="bignl">' + esc(V.bigNl) + '</p><div class="vmap">';
  V.hangers.forEach(function (h) {
    html += '<div class="box" ' + hc(h) + '><div class="bh"><span class="num">' + esc(h.n) + '</span><span><b>' + esc(h.q) + '</b><br><i>' + esc(h.qNl) + '</i></span></div><ul>' +
      h.items.map(function (it) { return '<li>' + esc(it.name) + tks(it) + '</li>'; }).join('') + '</ul></div>';
  });
  html += '</div>';
  if (V.tricks) html += '<div class="tricks">' + Object.keys(V.tricks).map(function (k) { var t = V.tricks[k]; return '<div><span class="tk">' + esc(k) + '</span><b>' + esc(t.name) + '</b>: ' + esc(t.nl) + '</div>'; }).join('') + '</div>';
  html += '</section>';
  if (LONG && V.intro) html += '<section class="intro"><h2>Het hoofdstuk in het kort</h2>' + V.intro + '</section>';

  // one section per hanger
  V.hangers.forEach(function (h) {
    html += '<section class="hsec" ' + hc(h) + '><div class="hhead"><div class="hq"><span class="num">' + esc(h.n) + '</span><span><b>' + esc(h.q) + '</b><br><i>' + esc(h.qNl) + '</i></span></div>' +
      (h.nl ? '<p>' + h.nl + '</p>' : '') + '</div><div class="cards">';
    h.items.forEach(function (it) {
      html += '<article class="vc" ' + hc(h) + '><header><span class="tag">' + esc(h.n) + '</span><span class="nm">' + esc(it.name) + '</span>' + tks(it) +
        (it.full ? '<span class="full">' + esc(it.full) + '</span>' : '') + '</header>';
      html += '<p class="pb"><b>Waarvoor:</b> ' + esc(it.problem) + '</p>';
      if (LONG) {
        html += '<div class="story">' + it.story + '</div>';
        if (it.result) html += '<p class="res"><b>' + esc(V.resultLabel || 'Resultaat') + ':</b> ' + it.result + '</p>';
        if (it.confuse && it.confuse.length) html += '<div class="conf"><b>Niet verwarren met</b>' + it.confuse.map(function (c) { return '<div>▸ <b>' + esc(c.with) + '</b>: ' + c.diff + '</div>'; }).join('') + '</div>';
        if (it.exam) html += '<p class="exam"><span>EN</span>' + esc(it.exam) + '</p>';
      } else {
        html += '<p class="short">' + (it.short || '') + '</p>';
        // vs = 'Hier: <this card>. <b>Other</b>: <the other one>.' — both sides named, so it cannot be read the wrong way round
        if (it.vs) html += '<p class="vs"><span>≠</span> ' + it.vs.replace(/^Hier:/, '<b class="here">Hier:</b>') + '</p>';
      }
      html += '</article>';
    });
    html += '</div></section>';
  });
  el.innerHTML = html;
})();
