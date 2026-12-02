/* oaudrey.com theme toggle. Light (inverted) is the default; "dark" is the earlier palette.
   Stores one value, "oaudrey-theme", in this browser only. No tracking, no network calls. */
(function () {
  var KEY = "oaudrey-theme";
  var root = document.documentElement;
  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode */ } }
  function apply(v) { if (v === "dark") root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme"); }
  apply(read());
  function addButton() {
    var nav = document.querySelector("header nav") || document.querySelector(".gfd-nav");
    if (!nav || document.getElementById("theme-toggle")) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "theme-toggle"; b.className = "theme-toggle";
    function label() {
      var dark = root.getAttribute("data-theme") === "dark";
      b.textContent = dark ? "Light theme" : "Dark theme";
      b.setAttribute("aria-pressed", dark ? "true" : "false");
    }
    b.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next); write(next); label();
    });
    label(); nav.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addButton); else addButton();
})();
