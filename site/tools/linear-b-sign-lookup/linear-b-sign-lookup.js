/* Audrey-Walter-Evans Linear B Sign Lookup, logic. Author: Audrey Walter-Evans (ORCID 0009-0004-9108-3995). CC BY 4.0.
   Signs: the 60 basic Linear B syllabic signs from the Unicode Linear B Syllabary chart (U+10000-1003F).
   Glyphs and Bennett numbers match the published table already used by the Linear B Name Writer.
   Unicode character names and code points: The Unicode Standard, Linear B Syllabary chart.
   Bennett numbering as published (Unicode character names; Ventris and Chadwick, Documents in Mycenaean Greek). */
(function (root) {
  "use strict";
  var SIGNS = [
    { syl: "a", glyph: "𐀀", bnum: "B008", bennett: 8, codepoint: "U+10000", unicodeName: "LINEAR B SYLLABLE B008 A" },
    { syl: "e", glyph: "𐀁", bnum: "B038", bennett: 38, codepoint: "U+10001", unicodeName: "LINEAR B SYLLABLE B038 E" },
    { syl: "i", glyph: "𐀂", bnum: "B028", bennett: 28, codepoint: "U+10002", unicodeName: "LINEAR B SYLLABLE B028 I" },
    { syl: "o", glyph: "𐀃", bnum: "B061", bennett: 61, codepoint: "U+10003", unicodeName: "LINEAR B SYLLABLE B061 O" },
    { syl: "u", glyph: "𐀄", bnum: "B010", bennett: 10, codepoint: "U+10004", unicodeName: "LINEAR B SYLLABLE B010 U" },
    { syl: "da", glyph: "𐀅", bnum: "B001", bennett: 1, codepoint: "U+10005", unicodeName: "LINEAR B SYLLABLE B001 DA" },
    { syl: "de", glyph: "𐀆", bnum: "B045", bennett: 45, codepoint: "U+10006", unicodeName: "LINEAR B SYLLABLE B045 DE" },
    { syl: "di", glyph: "𐀇", bnum: "B007", bennett: 7, codepoint: "U+10007", unicodeName: "LINEAR B SYLLABLE B007 DI" },
    { syl: "do", glyph: "𐀈", bnum: "B014", bennett: 14, codepoint: "U+10008", unicodeName: "LINEAR B SYLLABLE B014 DO" },
    { syl: "du", glyph: "𐀉", bnum: "B051", bennett: 51, codepoint: "U+10009", unicodeName: "LINEAR B SYLLABLE B051 DU" },
    { syl: "ja", glyph: "𐀊", bnum: "B057", bennett: 57, codepoint: "U+1000A", unicodeName: "LINEAR B SYLLABLE B057 JA" },
    { syl: "je", glyph: "𐀋", bnum: "B046", bennett: 46, codepoint: "U+1000B", unicodeName: "LINEAR B SYLLABLE B046 JE" },
    { syl: "jo", glyph: "𐀍", bnum: "B036", bennett: 36, codepoint: "U+1000D", unicodeName: "LINEAR B SYLLABLE B036 JO" },
    { syl: "ju", glyph: "𐀎", bnum: "B065", bennett: 65, codepoint: "U+1000E", unicodeName: "LINEAR B SYLLABLE B065 JU" },
    { syl: "ka", glyph: "𐀏", bnum: "B077", bennett: 77, codepoint: "U+1000F", unicodeName: "LINEAR B SYLLABLE B077 KA" },
    { syl: "ke", glyph: "𐀐", bnum: "B044", bennett: 44, codepoint: "U+10010", unicodeName: "LINEAR B SYLLABLE B044 KE" },
    { syl: "ki", glyph: "𐀑", bnum: "B067", bennett: 67, codepoint: "U+10011", unicodeName: "LINEAR B SYLLABLE B067 KI" },
    { syl: "ko", glyph: "𐀒", bnum: "B070", bennett: 70, codepoint: "U+10012", unicodeName: "LINEAR B SYLLABLE B070 KO" },
    { syl: "ku", glyph: "𐀓", bnum: "B081", bennett: 81, codepoint: "U+10013", unicodeName: "LINEAR B SYLLABLE B081 KU" },
    { syl: "ma", glyph: "𐀔", bnum: "B080", bennett: 80, codepoint: "U+10014", unicodeName: "LINEAR B SYLLABLE B080 MA" },
    { syl: "me", glyph: "𐀕", bnum: "B013", bennett: 13, codepoint: "U+10015", unicodeName: "LINEAR B SYLLABLE B013 ME" },
    { syl: "mi", glyph: "𐀖", bnum: "B073", bennett: 73, codepoint: "U+10016", unicodeName: "LINEAR B SYLLABLE B073 MI" },
    { syl: "mo", glyph: "𐀗", bnum: "B015", bennett: 15, codepoint: "U+10017", unicodeName: "LINEAR B SYLLABLE B015 MO" },
    { syl: "mu", glyph: "𐀘", bnum: "B023", bennett: 23, codepoint: "U+10018", unicodeName: "LINEAR B SYLLABLE B023 MU" },
    { syl: "na", glyph: "𐀙", bnum: "B006", bennett: 6, codepoint: "U+10019", unicodeName: "LINEAR B SYLLABLE B006 NA" },
    { syl: "ne", glyph: "𐀚", bnum: "B024", bennett: 24, codepoint: "U+1001A", unicodeName: "LINEAR B SYLLABLE B024 NE" },
    { syl: "ni", glyph: "𐀛", bnum: "B030", bennett: 30, codepoint: "U+1001B", unicodeName: "LINEAR B SYLLABLE B030 NI" },
    { syl: "no", glyph: "𐀜", bnum: "B052", bennett: 52, codepoint: "U+1001C", unicodeName: "LINEAR B SYLLABLE B052 NO" },
    { syl: "nu", glyph: "𐀝", bnum: "B055", bennett: 55, codepoint: "U+1001D", unicodeName: "LINEAR B SYLLABLE B055 NU" },
    { syl: "pa", glyph: "𐀞", bnum: "B003", bennett: 3, codepoint: "U+1001E", unicodeName: "LINEAR B SYLLABLE B003 PA" },
    { syl: "pe", glyph: "𐀟", bnum: "B072", bennett: 72, codepoint: "U+1001F", unicodeName: "LINEAR B SYLLABLE B072 PE" },
    { syl: "pi", glyph: "𐀠", bnum: "B039", bennett: 39, codepoint: "U+10020", unicodeName: "LINEAR B SYLLABLE B039 PI" },
    { syl: "po", glyph: "𐀡", bnum: "B011", bennett: 11, codepoint: "U+10021", unicodeName: "LINEAR B SYLLABLE B011 PO" },
    { syl: "pu", glyph: "𐀢", bnum: "B050", bennett: 50, codepoint: "U+10022", unicodeName: "LINEAR B SYLLABLE B050 PU" },
    { syl: "qa", glyph: "𐀣", bnum: "B016", bennett: 16, codepoint: "U+10023", unicodeName: "LINEAR B SYLLABLE B016 QA" },
    { syl: "qe", glyph: "𐀤", bnum: "B078", bennett: 78, codepoint: "U+10024", unicodeName: "LINEAR B SYLLABLE B078 QE" },
    { syl: "qi", glyph: "𐀥", bnum: "B021", bennett: 21, codepoint: "U+10025", unicodeName: "LINEAR B SYLLABLE B021 QI" },
    { syl: "qo", glyph: "𐀦", bnum: "B032", bennett: 32, codepoint: "U+10026", unicodeName: "LINEAR B SYLLABLE B032 QO" },
    { syl: "ra", glyph: "𐀨", bnum: "B060", bennett: 60, codepoint: "U+10028", unicodeName: "LINEAR B SYLLABLE B060 RA" },
    { syl: "re", glyph: "𐀩", bnum: "B027", bennett: 27, codepoint: "U+10029", unicodeName: "LINEAR B SYLLABLE B027 RE" },
    { syl: "ri", glyph: "𐀪", bnum: "B053", bennett: 53, codepoint: "U+1002A", unicodeName: "LINEAR B SYLLABLE B053 RI" },
    { syl: "ro", glyph: "𐀫", bnum: "B002", bennett: 2, codepoint: "U+1002B", unicodeName: "LINEAR B SYLLABLE B002 RO" },
    { syl: "ru", glyph: "𐀬", bnum: "B026", bennett: 26, codepoint: "U+1002C", unicodeName: "LINEAR B SYLLABLE B026 RU" },
    { syl: "sa", glyph: "𐀭", bnum: "B031", bennett: 31, codepoint: "U+1002D", unicodeName: "LINEAR B SYLLABLE B031 SA" },
    { syl: "se", glyph: "𐀮", bnum: "B009", bennett: 9, codepoint: "U+1002E", unicodeName: "LINEAR B SYLLABLE B009 SE" },
    { syl: "si", glyph: "𐀯", bnum: "B041", bennett: 41, codepoint: "U+1002F", unicodeName: "LINEAR B SYLLABLE B041 SI" },
    { syl: "so", glyph: "𐀰", bnum: "B012", bennett: 12, codepoint: "U+10030", unicodeName: "LINEAR B SYLLABLE B012 SO" },
    { syl: "su", glyph: "𐀱", bnum: "B058", bennett: 58, codepoint: "U+10031", unicodeName: "LINEAR B SYLLABLE B058 SU" },
    { syl: "ta", glyph: "𐀲", bnum: "B059", bennett: 59, codepoint: "U+10032", unicodeName: "LINEAR B SYLLABLE B059 TA" },
    { syl: "te", glyph: "𐀳", bnum: "B004", bennett: 4, codepoint: "U+10033", unicodeName: "LINEAR B SYLLABLE B004 TE" },
    { syl: "ti", glyph: "𐀴", bnum: "B037", bennett: 37, codepoint: "U+10034", unicodeName: "LINEAR B SYLLABLE B037 TI" },
    { syl: "to", glyph: "𐀵", bnum: "B005", bennett: 5, codepoint: "U+10035", unicodeName: "LINEAR B SYLLABLE B005 TO" },
    { syl: "tu", glyph: "𐀶", bnum: "B069", bennett: 69, codepoint: "U+10036", unicodeName: "LINEAR B SYLLABLE B069 TU" },
    { syl: "wa", glyph: "𐀷", bnum: "B054", bennett: 54, codepoint: "U+10037", unicodeName: "LINEAR B SYLLABLE B054 WA" },
    { syl: "we", glyph: "𐀸", bnum: "B075", bennett: 75, codepoint: "U+10038", unicodeName: "LINEAR B SYLLABLE B075 WE" },
    { syl: "wi", glyph: "𐀹", bnum: "B040", bennett: 40, codepoint: "U+10039", unicodeName: "LINEAR B SYLLABLE B040 WI" },
    { syl: "wo", glyph: "𐀺", bnum: "B042", bennett: 42, codepoint: "U+1003A", unicodeName: "LINEAR B SYLLABLE B042 WO" },
    { syl: "za", glyph: "𐀼", bnum: "B017", bennett: 17, codepoint: "U+1003C", unicodeName: "LINEAR B SYLLABLE B017 ZA" },
    { syl: "ze", glyph: "𐀽", bnum: "B074", bennett: 74, codepoint: "U+1003D", unicodeName: "LINEAR B SYLLABLE B074 ZE" },
    { syl: "zo", glyph: "𐀿", bnum: "B020", bennett: 20, codepoint: "U+1003F", unicodeName: "LINEAR B SYLLABLE B020 ZO" }
  ];

  function cloneSign(s) {
    return { syl: s.syl, glyph: s.glyph, bnum: s.bnum, bennett: s.bennett, codepoint: s.codepoint, unicodeName: s.unicodeName };
  }
  function allSigns() {
    return SIGNS.map(cloneSign);
  }
  function byBennett(n) {
    var hits = [];
    for (var i = 0; i < SIGNS.length; i++) if (SIGNS[i].bennett === n) hits.push(cloneSign(SIGNS[i]));
    return hits;
  }
  function bySound(sound) {
    var hits = [];
    for (var i = 0; i < SIGNS.length; i++) if (SIGNS[i].syl === sound) hits.push(cloneSign(SIGNS[i]));
    return hits;
  }
  function parseBennett(q) {
    var t = q.replace(/\s+/g, "").toLowerCase();
    var m = t.match(/^(?:ab|b)?0*(\d{1,3})$/);
    if (!m) return null;
    return parseInt(m[1], 10);
  }
  function lookup(input) {
    var raw = String(input == null ? "" : input);
    var q = raw.trim();
    if (!q) {
      return { query: raw, status: "empty", matches: [], message: "Type a sound such as ko, or a Bennett number such as 70." };
    }
    var n = parseBennett(q);
    if (n !== null) {
      var numHits = byBennett(n);
      if (numHits.length) {
        return { query: raw, status: "ok", kind: "number", matches: numHits, message: numHits.length === 1 ? "One sign matches Bennett number " + numHits[0].bnum + "." : numHits.length + " signs match that number." };
      }
      return { query: raw, status: "none", matches: [], message: "No matching Linear B sign for \"" + q + "\"." };
    }
    var sound = q.toLowerCase().replace(/[^a-z]/g, "");
    if (!sound) {
      return { query: raw, status: "none", matches: [], message: "No matching Linear B sign for \"" + q + "\"." };
    }
    var exact = bySound(sound);
    if (exact.length) {
      return { query: raw, status: "ok", kind: "sound", matches: exact, message: exact.length === 1 ? "One sign matches the sound " + exact[0].syl + "." : exact.length + " signs match that sound." };
    }
    var prefix = [];
    for (var i = 0; i < SIGNS.length; i++) if (SIGNS[i].syl.indexOf(sound) === 0) prefix.push(cloneSign(SIGNS[i]));
    if (prefix.length) {
      return { query: raw, status: "ok", kind: "sound", matches: prefix, message: prefix.length + " signs start with " + sound + "." };
    }
    return { query: raw, status: "none", matches: [], message: "No matching Linear B sign for \"" + q + "\"." };
  }
  var api = { SIGNS: SIGNS, allSigns: allSigns, lookup: lookup, parseBennett: parseBennett };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.AWELinearBLookup = api;
})(typeof self !== "undefined" ? self : this);
