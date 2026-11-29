/* Renders a Verhalen page from window.VH (cheatsheet/verhaal_data_chN.js). */
(function () {
  'use strict';
  var V = window.VH, el = document.getElementById('vh');
  if (!V || !el) { if (el) el.innerHTML = '<p>De gegevens van dit hoofdstuk zijn niet geladen.</p>'; return; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, ''); }

  // index of all items by id and by name (for the "niet verwarren met" links)
  var byName = {}, all = [];
  V.hangers.forEach(function (h) {
    h.items.forEach(function (it) {
      it.h = h; all.push(it);
      byName[norm(it.name)] = it;
      String(it.name).split(/\s*[\/,]\s*|\s+\(|\)/).forEach(function (part) { if (norm(part).length > 2 && !byName[norm(part)]) byName[norm(part)] = it; });
    });
  });
  function findItem(name) {
    var k = norm(name);
    if (byName[k]) return byName[k];
    for (var i = 0; i < all.length; i++) if (norm(all[i].name).indexOf(k) >= 0 || (k.length > 3 && k.indexOf(norm(all[i].name)) >= 0)) return all[i];
    return null;
  }
  // the item whose name (or a part of it) appears in a longer text; the longest match wins
  function findInText(t) {
    var k = norm(t), best = null, bl = 0;
    Object.keys(byName).forEach(function (n) { if (n.length > 3 && n.length > bl && k.indexOf(n) >= 0) { best = byName[n]; bl = n.length; } });
    return best;
  }
  function hc(h) { return 'style="--hc:' + esc(h.color) + '"'; }

  var CH = { 1: 'Chromosomes', 2: 'Cancer', 3: 'Viruses', 4: 'Techniques' };
  var html = '<nav class="nav"><a href="index.html">← Cheatsheets</a><a href="../index.html">All chapters</a><a href="../quiz/index.html">Quiz →</a></nav>';
  html += '<div class="chs">' + [1, 2, 3, 4].map(function (n) { return '<a href="verhaal_ch' + n + '.html"' + (n === V.ch ? ' class="on"' : '') + '>H' + n + ' · ' + CH[n] + '</a>'; }).join('') + '</div>';
  html += '<h1>Verhalen · hoofdstuk ' + V.ch + '</h1><p class="small" style="margin:0;color:var(--muted)">' + esc(V.title) + '</p>';
  html += '<p class="big">' + esc(V.big) + '</p><p class="bignl">' + esc(V.bigNl) + '</p>';
  html += '<div class="intro">' + V.intro + '</div>';

  // map
  html += '<h2 id="kaart">De kaart</h2><p class="how">Elke bak is één vraag. Weet je bij een begrip niet meer waarvoor het dient? Kijk in welke bak het zit. Tik op een naam om het verhaal te openen.</p>';
  html += '<div class="maptools"><button id="blank">🙈 Oefen: verberg de namen</button><button id="showall" hidden>Toon alles</button><span id="blankhelp" class="how" hidden>Zeg per bak de namen hardop, tik dan op een ? om te controleren.</span></div>';
  html += '<div class="vmap" id="vmap"><div class="center">' + esc(V.big) + '</div>';
  V.hangers.forEach(function (h) {
    html += '<div class="box" ' + hc(h) + '><h3><a href="#' + esc(h.id) + '">' + esc(h.n) + ' · ' + esc(h.q) + '</a></h3><div class="qnl">' + esc(h.qNl) + '</div><div class="chips">' +
      h.items.map(function (it) { return '<a class="chip" href="#' + esc(it.id) + '" data-id="' + esc(it.id) + '">' + esc(it.name) + '</a>'; }).join('') + '</div></div>';
  });
  html += '</div>';

  if (V.tricks) {
    html += '<h2>De 4 trucjes</h2><p class="how">Bijna elke techniek gebruikt één of meer van deze vier trucjes. Op de kaartjes staan ze als letter.</p><div class="tricks">';
    Object.keys(V.tricks).forEach(function (k) { var t = V.tricks[k]; html += '<div><span class="tk">' + esc(k) + '</span><b>' + esc(t.name) + '</b>: ' + esc(t.nl) + '</div>'; });
    html += '</div>';
  }

  html += '<div class="maptools" style="margin-top:18px"><button id="openall">Alle verhalen openklappen</button><button id="closeall">Alles dichtklappen</button></div>';

  // hangers with cards
  V.hangers.forEach(function (h) {
    html += '<section class="hsec" id="' + esc(h.id) + '" ' + hc(h) + '><div class="hhead"><h2>' + esc(h.n) + ' · ' + esc(h.q) + '</h2><div class="qnl">' + esc(h.qNl) + '</div><p>' + h.nl + '</p></div>';
    h.items.forEach(function (it) {
      html += '<details class="vc" id="' + esc(it.id) + '" ' + hc(h) + '><summary><span class="nm">' + esc(it.name) + '</span>' +
        (it.full ? ' <span class="full">' + esc(it.full) + '</span>' : '') +
        (it.trick && it.trick.length ? ' ' + it.trick.map(function (k) { return '<span class="tk" title="' + esc(V.tricks && V.tricks[k] ? V.tricks[k].name : k) + '">' + esc(k) + '</span>'; }).join('') : '') +
        '<span class="pb">' + esc(it.problem) + '</span></summary><div class="vbody">';
      html += '<div class="lab">Verhaal</div><div class="story">' + it.story + '</div>';
      if (it.trick && it.trick.length && V.tricks) html += '<div class="lab">Trucje</div><div>' + it.trick.map(function (k) { var t = V.tricks[k]; return t ? '<span class="tk">' + esc(k) + '</span>' + esc(t.name) : esc(k); }).join(' · ') + '</div>';
      if (it.result) html += '<div class="lab">' + esc(V.resultLabel || 'Resultaat') + '</div><div>' + it.result + '</div>';
      if (it.confuse && it.confuse.length) {
        html += '<div class="lab">Niet verwarren met</div>';
        it.confuse.forEach(function (c) {
          var o = findItem(c.with);
          html += '<div class="conf">' + (o && o !== it ? '<a href="#' + esc(o.id) + '" data-go="' + esc(o.id) + '">' + esc(c.with) + '</a>' : '<b>' + esc(c.with) + '</b>') + ': ' + c.diff + '</div>';
        });
      }
      if (it.exam) html += '<div class="lab">Examenzin</div><div class="exam">' + esc(it.exam) + '</div>';
      html += '<div class="lab">In de kaart</div><div><span class="htag">' + esc(h.n) + ' · ' + esc(h.q) + '</span> <a href="#kaart" class="more">↑ naar de kaart</a></div>';
      if (it.page) html += '<a class="more" href="' + esc(it.page) + '">Meer uitleg op de studiepagina →</a>';
      html += '</div></details>';
    });
    html += '</section>';
  });

  // practice
  if (V.practice && V.practice.length) {
    html += '<section class="practice"><h2 id="oefen">Oefen: welk begrip of welke methode?</h2><p class="how">Examenvragen in het Engels. Denk eerst zelf, tik dan op de vraag.</p>';
    V.practice.forEach(function (p, i) {
      var o = (p.card && all.filter(function (x) { return x.id === p.card; })[0]) || findItem(p.a) || findInText(p.a + ' ' + p.why);
      html += '<div class="pq" data-i="' + i + '"><p class="q"><b>' + (i + 1) + '.</b> ' + esc(p.q) + '</p><button class="reveal">Toon antwoord</button><div class="ans"><span class="a">' + esc(p.a) + '</span> – ' + p.why +
        (o ? ' <a href="#' + esc(o.id) + '" data-go="' + esc(o.id) + '">(verhaal)</a>' : '') + '</div></div>';
    });
    html += '</section>';
  }
  html += '<a class="top" href="#kaart" title="Naar de kaart">↑</a>';
  el.innerHTML = html;

  // behaviour
  function openCard(id) {
    var d = document.getElementById(id);
    if (d && d.tagName === 'DETAILS') { d.open = true; setTimeout(function () { d.scrollIntoView({ block: 'start' }); }, 0); }
  }
  var map = document.getElementById('vmap'), blank = false;
  document.getElementById('blank').onclick = function () {
    blank = !blank;
    map.classList.toggle('blank', blank);
    this.classList.toggle('on', blank);
    this.textContent = blank ? '👀 Toon de namen weer' : '🙈 Oefen: verberg de namen';
    document.getElementById('showall').hidden = !blank;
    document.getElementById('blankhelp').hidden = !blank;
    [].forEach.call(map.querySelectorAll('.chip'), function (c) { c.classList.remove('shown'); });
  };
  document.getElementById('showall').onclick = function () { [].forEach.call(map.querySelectorAll('.chip'), function (c) { c.classList.add('shown'); }); };
  map.addEventListener('click', function (e) {
    var c = e.target.closest('.chip'); if (!c) return;
    if (blank && !c.classList.contains('shown')) { e.preventDefault(); c.classList.add('shown'); return; }
    e.preventDefault(); history.replaceState(null, '', '#' + c.getAttribute('data-id')); openCard(c.getAttribute('data-id'));
  });
  el.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); history.replaceState(null, '', '#' + g.getAttribute('data-go')); openCard(g.getAttribute('data-go')); return; }
    var r = e.target.closest('.reveal');
    if (r) { var pq = r.closest('.pq'); pq.classList.toggle('open'); r.textContent = pq.classList.contains('open') ? 'Verberg antwoord' : 'Toon antwoord'; }
  });
  document.getElementById('openall').onclick = function () { [].forEach.call(el.querySelectorAll('details.vc'), function (d) { d.open = true; }); };
  document.getElementById('closeall').onclick = function () { [].forEach.call(el.querySelectorAll('details.vc'), function (d) { d.open = false; }); };
  if (location.hash) openCard(location.hash.slice(1));
  window.addEventListener('hashchange', function () { openCard(location.hash.slice(1)); });
})();
