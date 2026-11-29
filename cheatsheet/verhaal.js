/* Renders a Verhalen page from window.VH (cheatsheet/verhaal_data_chN.js).
   Made for printing and reading: no folding, no practice; the map first, then per hanger its concepts and stories. */
(function () {
  'use strict';
  var V = window.VH, el = document.getElementById('vh');
  if (!V || !el) { if (el) el.innerHTML = '<p>De gegevens van dit hoofdstuk zijn niet geladen.</p>'; return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hc(h) { return 'style="--hc:' + esc(h.color) + '"'; }

  var CH = { 1: 'Chromosomes', 2: 'Cancer', 3: 'Viruses', 4: 'Techniques' };
  var html = '<nav class="nav noprint"><a href="index.html">← Cheatsheets</a><a href="../index.html">All chapters</a>' +
    [1, 2, 3, 4].map(function (n) { return n === V.ch ? '<b>H' + n + ' · ' + CH[n] + '</b>' : '<a href="verhaal_ch' + n + '.html">H' + n + ' · ' + CH[n] + '</a>'; }).join('') + '</nav>';
  html += '<p class="noprint how">Afdrukken: open de <a href="verhaal_ch' + V.ch + '.pdf"><b>PDF om af te drukken</b></a> (A4, klaar). Of Ctrl+P, A4 staand, “Achtergrondafbeeldingen” aan. Pagina 1 is de kaart, daarna per bak de verhalen.</p>';

  // page 1: the map
  html += '<section class="mappage"><h1>Hoofdstuk ' + V.ch + ' · ' + esc(V.title) + '</h1>';
  html += '<p class="big">' + esc(V.big) + '</p><p class="bignl">' + esc(V.bigNl) + '</p>';
  html += '<div class="vmap">';
  V.hangers.forEach(function (h) {
    html += '<div class="box" ' + hc(h) + '><div class="bh"><span class="num">' + esc(h.n) + '</span><span><b>' + esc(h.q) + '</b><br><i>' + esc(h.qNl) + '</i></span></div><ul>' +
      h.items.map(function (it) { return '<li>' + esc(it.name) + (it.trick && it.trick.length ? ' <span class="tks">' + it.trick.map(esc).join('') + '</span>' : '') + '</li>'; }).join('') + '</ul></div>';
  });
  html += '</div>';
  if (V.tricks) {
    html += '<div class="tricks">' + Object.keys(V.tricks).map(function (k) { var t = V.tricks[k]; return '<div><span class="tk">' + esc(k) + '</span><b>' + esc(t.name) + '</b>: ' + esc(t.nl) + '</div>'; }).join('') + '</div>';
  }
  html += '</section><div class="intro">' + V.intro + '</div>';

  // per hanger: header with its concepts, then the stories
  V.hangers.forEach(function (h) {
    html += '<section class="hsec" ' + hc(h) + '><div class="hhead"><div class="hq"><span class="num">' + esc(h.n) + '</span><span><b>' + esc(h.q) + '</b> · <i>' + esc(h.qNl) + '</i></span></div>' +
      '<p>' + h.nl + '</p><p class="hlist">' + h.items.map(function (it) { return esc(it.name); }).join(' · ') + '</p></div><div class="cards">';
    h.items.forEach(function (it) {
      html += '<article class="vc" ' + hc(h) + '><header><span class="tag">' + esc(h.n) + '</span><span class="nm">' + esc(it.name) + '</span>' +
        (it.trick && it.trick.length ? ' <span class="tks">' + it.trick.map(esc).join('') + '</span>' : '') +
        (it.full ? '<span class="full">' + esc(it.full) + '</span>' : '') + '</header>';
      html += '<p class="pb"><b>Probleem:</b> ' + esc(it.problem) + '</p>';
      html += '<div class="story">' + it.story + '</div>';
      if (it.result) html += '<p class="res"><b>' + esc(V.resultLabel || 'Resultaat') + ':</b> ' + it.result + '</p>';
      if (it.confuse && it.confuse.length) {
        html += '<div class="conf"><b>Niet verwarren met</b>' + it.confuse.map(function (c) { return '<div>▸ <b>' + esc(c.with) + '</b>: ' + c.diff + '</div>'; }).join('') + '</div>';
      }
      if (it.exam) html += '<p class="exam"><span>EN</span>' + esc(it.exam) + '</p>';
      html += '</article>';
    });
    html += '</div></section>';
  });
  el.innerHTML = html;
})();
