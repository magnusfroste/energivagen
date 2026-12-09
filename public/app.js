/* Energivägen – spel. Näringskedjor, fotosyntes, cellandning och kretslopp, biologi åk 4–6. */
(function () {
  "use strict";
  var D = window.NV;
  var S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: true };

  var $ = function (id) { return document.getElementById(id); };
  var hudniva = $("hudniva"), hudupg = $("hudupg"), hudstjarnor = $("hudstjarnor");
  var fragrad = $("fragrad"), scen = $("scen"), svar = $("svar"), forklaring = $("forklaring");
  var ljudknapp = $("ljudknapp");

  /* Dubbeltryck: ett andra tryck inom 450 ms efter ett godkänt tryck, eller efter att skärmen
     bytts, räknas inte. Ett fel kort som redan är markerat räknas inte igen. */
  var sparrTill = 0;
  function sparr(ms) { sparrTill = Date.now() + (ms || 450); }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("button");
    if (!b || b.id === "ljudknapp") return;
    if (Date.now() < sparrTill || b.classList.contains("fel")) {
      e.stopImmediatePropagation(); e.preventDefault(); return;
    }
    sparr();
  }, true);

  function prata(t) { if (S.ljud && typeof window.__rost === "function") window.__rost(t); }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }
  function skicka(namn, varde) { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); }

  function items() { return D.UPPGIFTER.filter(function (u) { return u.niva === S.niva; }); }
  function nu() { return items()[S.idx]; }

  /* ---------- färger ---------- */
  var K = "#22303a", GR = "#3f6b46", GR2 = "#5d8a5f", JOR = "#8a6a45", L = "#d9e4d6",
    GUL = "#e8b53a", RED = "#b5493f", BLUE = "#4a7fa5", PAPER = "#fdf8ec", HIMMEL = "#e8f0e4",
    VATTEN = "#cfe3ea", NATT = "#2b3a4a", ORANGE = "#c9722f";

  function svg(inner) { return '<svg viewBox="0 0 400 300" aria-hidden="true">' + inner + '</svg>'; }
  function txt(x, y, s, size, fill, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 18) +
      '" font-weight="' + (weight || 400) + '" fill="' + (fill || K) + '">' + s + '</text>';
  }
  function botten(y, f) { return '<rect x="0" y="' + y + '" width="400" height="' + (300 - y) + '" fill="' + (f || L) + '"/>'; }
  function himmel(f) { return '<rect x="0" y="0" width="400" height="300" fill="' + (f || HIMMEL) + '"/>'; }

  function sol(x, y, r) {
    var o = '';
    for (var i = 0; i < 8; i++) {
      var a = i * 45 * Math.PI / 180;
      o += '<line x1="' + (x + Math.cos(a) * (r + 6)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 6)).toFixed(1) +
        '" x2="' + (x + Math.cos(a) * (r + 18)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 18)).toFixed(1) +
        '" stroke="' + GUL + '" stroke-width="5" stroke-linecap="round"/>';
    }
    return o + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + GUL + '"/>';
  }
  function gras(x, y, s, f) {
    s = s || 1; f = f || GR;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')" stroke="' + f + '" stroke-width="5" fill="none" stroke-linecap="round">' +
      '<path d="M0 0 q-2 -26 -14 -38"/><path d="M0 0 q0 -30 0 -46"/><path d="M0 0 q4 -24 16 -36"/>' +
      '<path d="M0 0 q-14 -12 -22 -16"/><path d="M0 0 q16 -12 24 -18"/></g>';
  }
  function hare(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="34" ry="22" fill="#a08c74"/>' +
      '<circle cx="30" cy="-20" r="17" fill="#a08c74"/>' +
      '<ellipse cx="26" cy="-46" rx="6" ry="20" fill="#a08c74" transform="rotate(-12 26 -46)"/>' +
      '<ellipse cx="40" cy="-46" rx="6" ry="20" fill="#a08c74" transform="rotate(10 40 -46)"/>' +
      '<circle cx="36" cy="-23" r="3" fill="' + K + '"/>' +
      '<circle cx="47" cy="-16" r="4" fill="' + K + '"/>' +
      '<circle cx="-32" cy="-2" r="9" fill="' + PAPER + '"/>' +
      '<rect x="-16" y="16" width="8" height="12" rx="3" fill="#8a765f"/><rect x="8" y="16" width="8" height="12" rx="3" fill="#8a765f"/></g>';
  }
  function rav(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="40" ry="21" fill="' + ORANGE + '"/>' +
      '<path d="M-36 -4 q-26 -10 -34 6 q18 12 34 6 Z" fill="' + ORANGE + '"/>' +
      '<circle cx="-66" cy="4" r="7" fill="' + PAPER + '"/>' +
      '<circle cx="30" cy="-18" r="16" fill="' + ORANGE + '"/>' +
      '<path d="M22 -30 l-6 -18 l14 10 Z" fill="' + ORANGE + '"/><path d="M38 -30 l8 -16 l4 18 Z" fill="' + ORANGE + '"/>' +
      '<path d="M44 -14 l16 2 l-4 8 Z" fill="' + PAPER + '"/>' +
      '<circle cx="36" cy="-22" r="3" fill="' + K + '"/>' +
      '<rect x="-14" y="14" width="8" height="14" rx="3" fill="#8a4f22"/><rect x="10" y="14" width="8" height="14" rx="3" fill="#8a4f22"/></g>';
  }
  function fisk(x, y, s, f) {
    s = s || 1; f = f || BLUE;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<ellipse cx="0" cy="0" rx="30" ry="15" fill="' + f + '"/>' +
      '<path d="M28 0 l18 -12 v24 Z" fill="' + f + '"/>' +
      '<circle cx="-14" cy="-3" r="3.5" fill="' + PAPER + '"/></g>';
  }
  function maskfig(x, y) {
    var o = '<g transform="translate(' + x + ',' + y + ')">';
    for (var i = 0; i < 6; i++) o += '<circle cx="' + (i * 13) + '" cy="' + (Math.sin(i * 0.9) * 5).toFixed(1) + '" r="9" fill="#c98a7a"/>';
    return o + '<circle cx="72" cy="3" r="3" fill="' + K + '"/></g>';
  }
  function svampfig(x, y, s, f) {
    s = s || 1; f = f || RED;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-6" y="-14" width="12" height="18" rx="4" fill="' + PAPER + '"/>' +
      '<path d="M-20 -14 a20 14 0 0 1 40 0 Z" fill="' + f + '"/>' +
      '<circle cx="-7" cy="-20" r="3.5" fill="' + PAPER + '"/><circle cx="8" cy="-22" r="3" fill="' + PAPER + '"/></g>';
  }
  function pil(x1, y1, x2, y2, f) {
    f = f || GR;
    var a = Math.atan2(y2 - y1, x2 - x1), h = 10;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + f + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ' ' + y2 + ' l' + (-h * Math.cos(a - 0.5)).toFixed(1) + ' ' + (-h * Math.sin(a - 0.5)).toFixed(1) +
      ' M' + x2 + ' ' + y2 + ' l' + (-h * Math.cos(a + 0.5)).toFixed(1) + ' ' + (-h * Math.sin(a + 0.5)).toFixed(1) +
      '" stroke="' + f + '" stroke-width="4" stroke-linecap="round" fill="none"/>';
  }
  function bjork(x, y, h, w) {
    var o = '<rect x="' + (x - w / 2) + '" y="' + (y - h) + '" width="' + w + '" height="' + h + '" fill="#f2efe6" stroke="#cfc9b8" stroke-width="2"/>';
    var fl = [[0.15, 0.2], [0.55, 0.3], [0.3, 0.45], [0.7, 0.6], [0.2, 0.72], [0.6, 0.85]];
    fl.forEach(function (p) { o += '<ellipse cx="' + (x - w / 2 + w * p[0]) + '" cy="' + (y - h + h * p[1]) + '" rx="' + (w * 0.22) + '" ry="4" fill="#4a453c"/>'; });
    return o;
  }

  /* ---------- ritningar ---------- */
  function solgrasSvg() {
    var s = himmel() + sol(70, 62, 26) + botten(210);
    for (var i = 0; i < 7; i++) s += gras(30 + i * 56, 250 + (i % 2) * 14, 1.1);
    s += gras(200, 240, 2.2, GR2);
    s += pil(104, 96, 176, 168, GUL);
    s += txt(120, 78, "sol", 20, K, 700);
    s += txt(200, 282, "solen och gräset", 18);
    return svg(s);
  }

  function hareSvg() {
    var s = himmel() + botten(214);
    for (var i = 0; i < 8; i++) s += gras(18 + i * 26, 244, 1.0);
    s += hare(258, 208, 1.15);
    s += pil(150, 214, 206, 210, GR);
    s += txt(96, 200, "gräs", 18, GR, 700);
    s += txt(200, 282, "haren och gräset", 18);
    return svg(s);
  }

  function ravSvg() {
    var s = himmel() + botten(216);
    s += gras(30, 246, 1.0) + gras(56, 250, 0.9);
    s += hare(96, 212, 0.9);
    s += rav(272, 206, 1.1);
    s += pil(140, 212, 216, 208, ORANGE);
    s += txt(200, 282, "räven och haren", 18);
    return svg(s);
  }

  function pilSvg() {
    var s = '<rect x="0" y="0" width="400" height="300" fill="' + VATTEN + '"/>';
    s += botten(246, "#b9cdb4");
    for (var i = 0; i < 26; i++) s += '<circle cx="' + (16 + (i * 37) % 360) + '" cy="' + (60 + (i * 53) % 160) + '" r="3" fill="' + GR2 + '" opacity="0.55"/>';
    s += txt(70, 196, "plankton", 15, GR, 700);
    s += fisk(160, 150, 0.8, "#8fae7a");
    s += fisk(290, 160, 1.5, "#5c7d8c");
    s += pil(96, 150, 122, 150, GR) + pil(206, 152, 246, 158, GR);
    s += txt(160, 196, "mört", 15, GR, 700) + txt(292, 210, "gädda", 15, GR, 700);
    s += txt(200, 282, "livet i sjön", 18);
    return svg(s);
  }

  function toppSvg() {
    var s = himmel() + botten(212);
    s += gras(30, 240, 0.9) + gras(70, 246, 0.8) + gras(300, 242, 0.8) + gras(340, 248, 0.9);
    s += hare(150, 208, 0.75) + hare(230, 214, 0.7) + hare(300, 206, 0.65);
    s += rav(100, 200, 0.9);
    s += '<line x1="52" y1="152" x2="148" y2="206" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/>';
    s += '<line x1="148" y1="152" x2="52" y2="206" stroke="' + RED + '" stroke-width="8" stroke-linecap="round"/>';
    s += txt(100, 138, "räven borta", 16, RED, 700);
    s += txt(200, 282, "skogen utan räv", 18);
    return svg(s);
  }

  function fotosyntesSvg() {
    var s = himmel() + sol(340, 58, 24) + botten(220);
    s += '<rect x="186" y="150" width="14" height="96" fill="' + GR + '"/>';
    s += '<path d="M193 196 q-46 -8 -56 -46 q46 -4 56 46 Z" fill="' + GR2 + '"/>';
    s += '<path d="M193 176 q46 -10 54 -50 q-46 -2 -54 50 Z" fill="' + GR2 + '"/>';
    s += '<path d="M193 226 q-40 2 -54 -22" stroke="' + JOR + '" stroke-width="4" fill="none"/>';
    s += pil(300, 84, 248, 132, GUL);
    s += pil(60, 120, 176, 190, BLUE);
    s += pil(96, 250, 178, 234, BLUE);
    s += pil(250, 210, 316, 190, GR);
    s += txt(338, 214, "socker", 15, GR, 700);
    s += txt(200, 282, "en växt i solen", 18);
    return svg(s);
  }

  function syreSvg() {
    var s = himmel() + sol(64, 56, 22) + botten(224);
    s += '<rect x="170" y="170" width="12" height="70" fill="' + GR + '"/>';
    s += '<path d="M176 200 q-44 -10 -52 -44 q44 -2 52 44 Z" fill="' + GR2 + '"/>';
    s += '<path d="M176 184 q44 -10 50 -46 q-44 -2 -50 46 Z" fill="' + GR2 + '"/>';
    for (var i = 0; i < 5; i++) s += '<circle cx="' + (200 + i * 26) + '" cy="' + (150 - i * 22) + '" r="' + (7 + i * 1.6) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>';
    s += hare(300, 240, 0.7);
    s += txt(200, 282, "en växt i solljus", 18);
    return svg(s);
  }

  function cellandningSvg() {
    var s = himmel("#eef2f5") + botten(250);
    s += '<circle cx="200" cy="140" r="88" fill="' + PAPER + '" stroke="' + BLUE + '" stroke-width="5"/>';
    s += '<circle cx="176" cy="126" r="16" fill="' + BLUE + '" opacity="0.75"/>';
    s += '<circle cx="222" cy="158" r="12" fill="' + BLUE + '" opacity="0.75"/>';
    s += '<text x="200" y="96" text-anchor="middle" font-size="16" font-weight="700" fill="' + K + '">cell</text>';
    s += pil(56, 96, 118, 118, GUL);
    s += txt(44, 82, "socker", 15, K, 700);
    s += pil(58, 196, 120, 164, BLUE);
    s += txt(40, 216, "syre", 15, BLUE, 700);
    s += pil(266, 108, 336, 84, RED);
    s += txt(356, 78, "energi", 15, RED, 700);
    s += pil(268, 180, 338, 206, "#6b7c86");
    s += txt(350, 226, "koldioxid", 15, "#6b7c86", 700);
    s += txt(200, 282, "en cell i kroppen", 18);
    return svg(s);
  }

  function vaxterandasSvg() {
    var s = himmel(NATT) + botten(228, "#31404f");
    s += '<circle cx="330" cy="58" r="24" fill="' + PAPER + '"/><circle cx="320" cy="52" r="22" fill="' + NATT + '"/>';
    s += '<rect x="180" y="176" width="12" height="62" fill="' + GR + '"/>';
    s += '<path d="M186 204 q-42 -8 -50 -42 q42 -2 50 42 Z" fill="' + GR2 + '"/>';
    s += '<path d="M186 190 q42 -10 48 -44 q-42 -2 -48 44 Z" fill="' + GR2 + '"/>';
    s += pil(70, 170, 154, 200, "#9fc6dd");
    s += txt(56, 158, "syre", 16, "#bfe0f0", 700);
    s += pil(230, 150, 306, 118, "#e0b9b0");
    s += txt(336, 108, "koldioxid", 15, "#f0cfc6", 700);
    s += txt(200, 282, "en växt på natten", 18, PAPER);
    return svg(s);
  }

  function kretsSvg() {
    var s = himmel() + botten(252);
    s += '<circle cx="200" cy="140" r="78" fill="none" stroke="' + GR2 + '" stroke-width="4" stroke-dasharray="10 8"/>';
    s += '<path d="M200 62 l14 20 h-28 Z" fill="' + GR2 + '"/>';
    s += '<path d="M278 140 l-14 -20 v40 Z" fill="' + GR2 + '"/>';
    s += '<path d="M200 218 l-14 -20 h28 Z" fill="' + GR2 + '"/>';
    s += '<path d="M122 140 l14 20 v-40 Z" fill="' + GR2 + '"/>';
    s += gras(200, 96, 0.9, GR2);
    s += '<path d="M236 128 q22 -6 30 -18 q-24 -2 -30 18 Z" fill="' + JOR + '"/>';
    s += svampfig(150, 168, 0.9, RED);
    s += maskfig(160, 200);
    s += txt(200, 282, "ett dött löv", 18);
    return svg(s);
  }

  function maskSvg() {
    var s = himmel() + botten(150, "#7d6a4f") + botten(232, JOR);
    s += '<path d="M0 150 q60 -18 120 0 q70 20 130 0 q70 -18 150 0 v20 H0 Z" fill="#8a6a45"/>';
    s += maskfig(120, 196);
    s += svampfig(300, 236, 1.0, RED);
    s += svampfig(56, 244, 0.8, GUL);
    s += '<path d="M236 236 q22 -18 44 -6 q-20 14 -44 6 Z" fill="' + ORANGE + '"/>';
    s += '<path d="M250 228 q10 -12 24 -4" stroke="' + K + '" stroke-width="2" fill="none"/>';
    for (var i = 0; i < 8; i++) s += '<circle cx="' + (40 + i * 44) + '" cy="' + (200 + (i % 3) * 10) + '" r="3" fill="' + PAPER + '" opacity="0.7"/>';
    s += gras(200, 156, 0.8, GR2);
    s += txt(200, 282, "under marken i skogen", 18, PAPER);
    return svg(s);
  }

  function kompostSvg() {
    var s = himmel() + botten(250);
    s += '<path d="M104 250 L112 130 h176 l8 120 Z" fill="' + JOR + '" stroke="' + K + '" stroke-width="3"/>';
    s += '<rect x="100" y="118" width="200" height="20" rx="6" fill="#6b4c2a"/>';
    s += '<path d="M124 200 q76 -22 152 0" stroke="#6b4c2a" stroke-width="3" fill="none"/>';
    for (var i = 0; i < 3; i++) s += '<path d="M' + (150 + i * 50) + ' 96 q-10 -22 0 -34 q10 14 0 34" stroke="' + RED + '" stroke-width="4" fill="none" opacity="0.8"/>';
    s += '<circle cx="176" cy="146" r="14" fill="#d9c48f" stroke="' + K + '" stroke-width="2"/>';
    s += '<path d="M204 150 q16 -16 32 0 q-16 14 -32 0 Z" fill="' + RED + '" opacity="0.85"/>';
    s += gras(300, 250, 0.9);
    s += txt(200, 282, "komposten", 18);
    return svg(s);
  }

  function kaktusSvg() {
    var s = himmel("#f6e6c4") + sol(72, 64, 26) + botten(216, "#dcc59a");
    s += '<path d="M0 232 q100 -22 200 0 q100 22 200 0 v68 H0 Z" fill="#cdb387"/>';
    s += '<rect x="186" y="110" width="30" height="122" rx="15" fill="' + GR + '"/>';
    s += '<path d="M186 168 q-34 0 -34 -30 v-18" stroke="' + GR + '" stroke-width="18" fill="none" stroke-linecap="round"/>';
    s += '<path d="M216 186 q34 0 34 -30 v-24" stroke="' + GR + '" stroke-width="18" fill="none" stroke-linecap="round"/>';
    for (var i = 0; i < 7; i++) {
      s += '<line x1="188" y1="' + (122 + i * 16) + '" x2="176" y2="' + (118 + i * 16) + '" stroke="' + PAPER + '" stroke-width="2"/>';
      s += '<line x1="214" y1="' + (130 + i * 16) + '" x2="226" y2="' + (126 + i * 16) + '" stroke="' + PAPER + '" stroke-width="2"/>';
    }
    s += '<circle cx="201" cy="108" r="9" fill="#e07f9a"/>';
    s += txt(200, 282, "kaktusen i öknen", 18);
    return svg(s);
  }

  function bjorkSvg() {
    var s = himmel("#eef3ea") + botten(252);
    s += '<path d="M182 92 q-40 -20 -76 -22 M218 118 q40 -24 80 -24" stroke="' + JOR + '" stroke-width="5" fill="none"/>';
    s += bjork(200, 252, 214, 96);
    /* fjärilen sitter på stammen: ljusa vingar med mörka fläckar, nästan som barken */
    s += '<g transform="translate(206,164)">' +
      '<path d="M0 -16 L-34 12 Q-16 20 0 14 Q16 20 34 12 Z" fill="#ece7db" stroke="#cfc9b8" stroke-width="1.5"/>' +
      '<path d="M0 -16 V14" stroke="#8a8272" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="-18" cy="4" r="3" fill="#4a453c"/><circle cx="-8" cy="-4" r="2.5" fill="#4a453c"/>' +
      '<circle cx="16" cy="6" r="3" fill="#4a453c"/><circle cx="9" cy="-3" r="2" fill="#4a453c"/>' +
      '<circle cx="-24" cy="11" r="2" fill="#4a453c"/><circle cx="25" cy="12" r="2" fill="#4a453c"/></g>';
    s += txt(200, 282, "en björkstam", 18);
    return svg(s);
  }

  function mangfaldSvg() {
    var s = himmel() + botten(240);
    var pts = [[92, 96], [200, 74], [308, 96], [330, 196], [200, 220], [70, 196]];
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i], b = pts[(i + 1) % pts.length];
      s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + GR2 + '" stroke-width="3" stroke-dasharray="7 6"/>';
    }
    s += gras(92, 112, 0.8, GR2);
    s += '<g transform="translate(200,74)"><ellipse cx="0" cy="0" rx="10" ry="8" fill="' + GUL + '"/><circle cx="-8" cy="-8" r="7" fill="' + GUL + '"/><circle cx="8" cy="-8" r="7" fill="' + GUL + '"/><circle cx="0" cy="0" r="5" fill="' + K + '"/></g>';
    s += hare(308, 106, 0.55);
    s += rav(330, 200, 0.6);
    s += svampfig(200, 232, 1.0, RED);
    s += fisk(70, 200, 0.7, "#5c7d8c");
    s += txt(200, 282, "många arter i skogen", 18);
    return svg(s);
  }

  var RITNING = {
    solgras: solgrasSvg, hare: hareSvg, rav: ravSvg, pil: pilSvg, topp: toppSvg,
    fotosyntes: fotosyntesSvg, syre: syreSvg, cellandning: cellandningSvg,
    vaxterandas: vaxterandasSvg, krets: kretsSvg, mask: maskSvg, kompost: kompostSvg,
    kaktus: kaktusSvg, bjork: bjorkSvg, mangfald: mangfaldSvg
  };

  function rita(u) {
    var f = RITNING[u.ritning] || mangfaldSvg;
    scen.innerHTML = f();
  }

  /* ---------- spel ---------- */
  function blanda(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function visa() {
    var u = nu();
    S.fel = 0; S.svarad = false;
    hudniva.textContent = "Nivå " + S.niva;
    hudupg.textContent = (S.idx + 1) + "/" + items().length;
    hudstjarnor.textContent = S.stjarnor + " ★";
    fragrad.textContent = u.fraga;
    forklaring.hidden = true; forklaring.textContent = "";
    $("nastarad").hidden = true;
    svar.innerHTML = "";
    rita(u);
    blanda(u.alt.length).forEach(function (i) {
      var b = document.createElement("button");
      b.className = "kort"; b.dataset.i = i; b.textContent = u.alt[i];
      b.setAttribute("aria-label", "Svar " + u.alt[i]);
      b.addEventListener("click", function () { svara(i); });
      svar.appendChild(b);
    });
    $("spela").scrollTop = 0;
    sparr();
    setTimeout(function () { prata(u.fraga); }, 600);
  }

  function markera(i, klass) {
    var b = svar.querySelector('[data-i="' + i + '"]');
    if (b) b.classList.add(klass);
  }

  function svara(i) {
    var u = nu();
    if (S.svarad) return;
    if (i === u.r) {
      S.svarad = true;
      if (S.fel === 0) S.stjarnor++;
      hudstjarnor.textContent = S.stjarnor + " ★";
      markera(i, "ratt");
      forklaring.textContent = u.forklaring; forklaring.hidden = false;
      $("nastarad").hidden = false;
      sparr();
      $("nasta").scrollIntoView({ block: "nearest" });
      prata(D.RATT + " " + u.forklaring);
    } else {
      var kort = svar.querySelector('[data-i="' + i + '"]');
      if (kort && kort.classList.contains("fel")) return;
      S.fel++;
      markera(i, "fel");
      if (S.fel === 1) prata(D.FEL1);
      else { markera(u.r, "puls"); prata(D.FEL2); }
    }
  }

  /* Nästa: rösten får tala klart tills barnet trycker. Efter nivå 3 kommer slutskärmen direkt. */
  function nasta() {
    if (!S.svarad) return;
    $("nastarad").hidden = true;
    S.svarad = false;
    tyst();
    S.idx++;
    if (S.idx < items().length) { visa(); return; }
    if (S.niva < 3) nivaKlar(); else slut();
  }

  function nivaKlar() {
    var n = items().length;
    $("spela").hidden = true;
    $("niva-titel").textContent = "Nivån är klar!";
    $("niva-stjarnor").textContent = n + " uppgifter gjorda · " + (S.stjarnor - S.nivaStart) + " av " + n + " stjärnor";
    $("niva-vidare").textContent = "Nästa nivå";
    $("nivaklar").hidden = false;
    sparr();
    prata(D.NIVA_KLAR);
  }

  function nastaNiva() {
    $("nivaklar").hidden = true;
    S.niva++; S.idx = 0; S.nivaStart = S.stjarnor;
    $("spela").hidden = false;
    visa();
    skicka("level", S.niva);
    prata(D.NIVAER[S.niva - 1].intro);
  }

  function slut() {
    $("spela").hidden = true;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av 15";
    sparr();
    prata(D.ALLA_KLARA + " " + D.SLUT_RAD);
    skicka("round_done", Math.round(S.stjarnor / 15 * 100));
  }

  function starta() {
    var ljud = S.ljud;
    S = { niva: 1, idx: 0, stjarnor: 0, nivaStart: 0, fel: 0, svarad: false, ljud: ljud };
    $("startskarm").hidden = true; $("nivaklar").hidden = true; $("slutskarm").hidden = true;
    $("spela").hidden = false;
    skicka("round_start");
    skicka("level", 1);
    visa();
    prata(D.NIVAER[0].intro);
  }

  $("nasta").addEventListener("click", nasta);
  $("niva-vidare").addEventListener("click", nastaNiva);
  document.querySelector("#startskarm .play").addEventListener("click", starta);
  $("spela-igen").addEventListener("click", function () { $("slutskarm").hidden = true; starta(); });

  ljudknapp.addEventListener("click", function () {
    S.ljud = !S.ljud;
    ljudknapp.textContent = S.ljud ? "🔊" : "🔇";
    ljudknapp.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) { tyst(); skicka("sound_off"); }
  });

  window.__spel = { get S() { return S; }, starta: starta, visa: visa, svara: svara, nasta: nasta, items: items, nu: nu, ritning: RITNING };
})();
