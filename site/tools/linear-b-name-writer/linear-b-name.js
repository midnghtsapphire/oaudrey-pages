/* Audrey-Walter-Evans Linear B Name Writer, logic. Author: Audrey Walter-Evans (ORCID 0009-0004-9108-3995). CC BY 4.0.
   Signs: Unicode Linear B Syllabary block (U+10000-1003F), Bennett numbering as in the Unicode names. Spelling conventions:
   Ventris and Chadwick, Documents in Mycenaean Greek (2nd ed., 1973), ch. 2; Unicode Standard, Linear B Syllabary chart. */
(function (root) {
  "use strict";
  var SIGNS = {"a": ["𐀀", "B008"], "e": ["𐀁", "B038"], "i": ["𐀂", "B028"], "o": ["𐀃", "B061"], "u": ["𐀄", "B010"], "da": ["𐀅", "B001"], "de": ["𐀆", "B045"], "di": ["𐀇", "B007"], "do": ["𐀈", "B014"], "du": ["𐀉", "B051"], "ja": ["𐀊", "B057"], "je": ["𐀋", "B046"], "jo": ["𐀍", "B036"], "ju": ["𐀎", "B065"], "ka": ["𐀏", "B077"], "ke": ["𐀐", "B044"], "ki": ["𐀑", "B067"], "ko": ["𐀒", "B070"], "ku": ["𐀓", "B081"], "ma": ["𐀔", "B080"], "me": ["𐀕", "B013"], "mi": ["𐀖", "B073"], "mo": ["𐀗", "B015"], "mu": ["𐀘", "B023"], "na": ["𐀙", "B006"], "ne": ["𐀚", "B024"], "ni": ["𐀛", "B030"], "no": ["𐀜", "B052"], "nu": ["𐀝", "B055"], "pa": ["𐀞", "B003"], "pe": ["𐀟", "B072"], "pi": ["𐀠", "B039"], "po": ["𐀡", "B011"], "pu": ["𐀢", "B050"], "qa": ["𐀣", "B016"], "qe": ["𐀤", "B078"], "qi": ["𐀥", "B021"], "qo": ["𐀦", "B032"], "ra": ["𐀨", "B060"], "re": ["𐀩", "B027"], "ri": ["𐀪", "B053"], "ro": ["𐀫", "B002"], "ru": ["𐀬", "B026"], "sa": ["𐀭", "B031"], "se": ["𐀮", "B009"], "si": ["𐀯", "B041"], "so": ["𐀰", "B012"], "su": ["𐀱", "B058"], "ta": ["𐀲", "B059"], "te": ["𐀳", "B004"], "ti": ["𐀴", "B037"], "to": ["𐀵", "B005"], "tu": ["𐀶", "B069"], "wa": ["𐀷", "B054"], "we": ["𐀸", "B075"], "wi": ["𐀹", "B040"], "wo": ["𐀺", "B042"], "za": ["𐀼", "B017"], "ze": ["𐀽", "B074"], "zo": ["𐀿", "B020"]};
  var CONS = "djkmnpqrstwz";
  var MAP = { c: "k", g: "k", b: "p", f: "p", l: "r", v: "w", h: "" };
  var DIGRAPH = [["ph","p"],["th","t"],["ch","k"],["kh","k"],["sh","s"],["qu","q"],["ck","k"],["x","ks"]];
  function normalize(s, notes) {
    s = s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");
    DIGRAPH.forEach(function (d) { if (s.indexOf(d[0]) >= 0) { notes.push("'" + d[0] + "' is written '" + d[1] + "'."); s = s.split(d[0]).join(d[1]); } });
    var out = "", seen = {};
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === "y") ch = "aeiou".indexOf(s[i + 1] || "#") >= 0 ? "j" : "i";
      if (Object.prototype.hasOwnProperty.call(MAP, ch)) {
        if (!seen[ch]) { notes.push(ch === "h" ? "'h' has no sign and is left out." : "'" + ch + "' is written '" + MAP[ch] + "' (the script has no " + ch + ")."); seen[ch] = 1; }
        ch = MAP[ch];
      }
      out += ch;
    }
    return out;
  }
  function isV(c) { return "aeiou".indexOf(c) >= 0; }
  function syllabify(s, notes) {
    var sy = [], i = 0, n = s.length;
    // glide between i/u and a following vowel: ia -> i-ja, ua -> u-wa
    var t = "";
    for (i = 0; i < n; i++) { t += s[i]; if ((s[i] === "i" || s[i] === "u") && i + 1 < n && isV(s[i + 1])) t += (s[i] === "i" ? "j" : "w"); }
    s = t; n = s.length; i = 0;
    while (i < n) {
      if (isV(s[i])) { sy.push(s[i]); i++; continue; }
      var j = i; while (j < n && !isV(s[j])) j++;
      var cl = s.slice(i, j).replace(/(.)\1+/g, "$1"); // double letters count once
      if (cl.length !== j - i) notes.push("Double '" + s.slice(i, j) + "' is written once.");
      if (j >= n) { notes.push("Final '" + cl + "' is not written."); break; }
      var v = s[j], keep = cl;
      if (cl.length > 1) {
        var out = "", c;
        for (var k = 0; k < cl.length; k++) {
          c = cl[k];
          if (k === cl.length - 1) { out = c; continue; }
          if (i > 0 && "mnrs".indexOf(c) >= 0 && k >= 0 && (k > 0 || true) && sy.length) { notes.push("'" + c + "' before another consonant is not written."); continue; }
          if (k === 0 && i === 0) { sy.push([c, v]); notes.push("Cluster '" + cl + "': '" + c + "' takes the vowel of the next syllable."); continue; }
          if ("mnrs".indexOf(c) >= 0) { notes.push("'" + c + "' before another consonant is not written."); continue; }
          sy.push([c, v]); notes.push("Cluster '" + cl + "': '" + c + "' takes the vowel of the next syllable.");
        }
        keep = out;
      }
      sy.push([keep, v]); i = j + 1;
    }
    return sy.map(function (x) { return typeof x === "string" ? x : x[0] + x[1]; });
  }
  function writeName(input) {
    var words = String(input).split(/[^A-Za-z\u00C0-\u024F]+/).filter(Boolean);
    if (words.length > 1) {
      var parts = words.map(writeName);
      return { input: input, normalized: parts.map(function (p) { return p.normalized; }).join(" "), syllables: [].concat.apply([], parts.map(function (p) { return p.syllables; })), glyphs: [].concat.apply([], parts.map(function (p) { return p.glyphs; })),
        text: parts.map(function (p) { return p.text; }).join(" "), translit: parts.map(function (p) { return p.translit; }).join(" "),
        notes: Array.from(new Set([].concat.apply([], parts.map(function (p) { return p.notes; })))), missing: [].concat.apply([], parts.map(function (p) { return p.missing; })), words: parts };
    }
    var notes = [], norm = normalize(input, notes), syl = syllabify(norm, notes), glyphs = [], missing = [];
    syl.forEach(function (x) {
      if (SIGNS[x]) glyphs.push({ syl: x, glyph: SIGNS[x][0], bnum: SIGNS[x][1] });
      else { glyphs.push({ syl: x, glyph: "\u25A1", bnum: null }); missing.push(x); }
    });
    if (missing.length) notes.push("No standard sign for: " + missing.join(", ") + ". Shown as an empty box.");
    return { input: input, normalized: norm, syllables: syl, glyphs: glyphs, text: glyphs.map(function (g) { return g.glyph; }).join(""), translit: syl.join("-"), notes: Array.from(new Set(notes)), missing: missing };
  }
  var api = { writeName: writeName, SIGNS: SIGNS };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AWELinearB = api;
})(typeof self !== "undefined" ? self : this);
