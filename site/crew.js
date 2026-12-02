/* Home-page crew scene. Decorative 2D canvas, no libraries and no network calls.
   The page already fetches public GitHub events and hands them over.
   A push or a pull request makes a bot walk; a watch, fork, or comment makes one bounce.
   With no events, the crew keeps a slow patrol. Reduced motion leaves the still picture. */
(function (factory) {
  "use strict";
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof document === "undefined") return;
  boot(api);

  function boot(api) {
    var scene = document.getElementById("crew-scene");
    var canvas = document.getElementById("crew-canvas");
    if (!scene || !canvas || typeof canvas.getContext !== "function") return;

    var actors = [];
    var bots = [];
    var leads = [];
    var ids = Object.keys(api.specs);
    var i;
    for (i = 0; i < ids.length; i++) {
      var id = ids[i];
      var img = scene.querySelector('[data-crew="' + id + '"]');
      if (!img) continue;
      var src = api.specs[id];
      var spec = {
        id: id,
        kind: src.kind,
        minX: src.minX,
        maxX: src.maxX,
        x: src.x,
        dir: src.dir,
        baseSpeed: src.baseSpeed,
        hop: src.hop,
        bob: src.bob,
        phase: src.phase,
        feet: src.feet,
        drawH: src.drawH,
        img: img
      };
      var actor = api.makeActor(spec);
      actors.push(actor);
      if (actor.kind === "lead") leads.push(actor);
      else bots.push(actor);
    }

    var drawList = actors.slice().sort(function (a, b) { return a.feet - b.feet; });

    window.oaudreyCrew = {
      setEvents: function (events) {
        api.assignEvents(bots, leads, events || []);
      }
    };

    var ctx = null;
    try { ctx = canvas.getContext("2d"); } catch (err) { ctx = null; }
    if (!ctx || typeof requestAnimationFrame !== "function") return;

    var colors = null;
    var looping = false;
    var rafId = 0;
    var last = 0;
    var onScreen = false;
    var leadTimer = 0;
    var leadsGaveUp = false;
    var leadsWatched = false;

    function pick(cs, name, fb) {
      var v = cs.getPropertyValue(name);
      v = v ? String(v).replace(/^\s+|\s+$/g, "") : "";
      return v || fb;
    }

    function readColors() {
      var cs = getComputedStyle(document.documentElement);
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      return {
        bg: pick(cs, "--bg", "#f4f7fb"),
        panel: pick(cs, "--panel", "#e4eaf4"),
        accent: pick(cs, "--accent", dark ? "#e8b04b" : "#1d4ed8"),
        line: pick(cs, "--line", "#b8c4d8"),
        disc: "#f4f7fb",
        discStroke: "#1a140f",
        shadow: dark ? "rgba(0,0,0,0.5)" : "rgba(11,18,32,0.18)"
      };
    }

    function palette() {
      if (!colors) colors = readColors();
      return colors;
    }

    var reduceQ = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    function reduced() { return !!(reduceQ && reduceQ.matches); }

    function inView() {
      var r = scene.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 0;
      return r.bottom > -120 && r.top < vh + 120;
    }

    function layout() {
      if (canvas.hidden) return;
      var cssW = canvas.clientWidth;
      var cssH = canvas.clientHeight;
      if (cssW < 2 || cssH < 2) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.max(1, Math.round(cssW * dpr));
      var h = Math.max(1, Math.round(cssH * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function roundRect(x, y, w, h, r) {
      var rr = Math.max(0, Math.min(r, w / 2, h / 2));
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }

    function drawStage(w, h, c) {
      var floorY = h * 0.9;
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = c.panel;
      ctx.fillRect(0, floorY, w, h - floorY);
      ctx.fillStyle = c.accent;
      ctx.fillRect(0, floorY, w, Math.max(2, h * 0.012));
      ctx.fillStyle = c.line;
      ctx.fillRect(0, h - Math.max(1, h * 0.006), w, Math.max(1, h * 0.006));
    }

    function drawActor(a, w, h, c) {
      var img = a.img;
      if (!img || !img.complete || !img.naturalWidth) return false;
      var drawH = a.drawH * h;
      if (w < h * 1.7) drawH *= a.kind === "bot" ? 0.62 : 0.8;
      var aspect = img.naturalWidth / img.naturalHeight;
      var drawW = a.kind === "bot" ? drawH : drawH * aspect;
      if (a.id === "lil" && drawW > w * 0.26) {
        drawW = w * 0.26;
        drawH = drawW / aspect;
      }
      if (a.id === "auky" && drawW > w * 0.34) {
        drawW = w * 0.34;
        drawH = drawW / aspect;
      }
      var cx = a.x * w;
      var foot = a.feet * h;
      var lift = (a.yLift || 0) * h;
      ctx.save();
      ctx.fillStyle = c.shadow;
      ctx.beginPath();
      ctx.ellipse(cx, foot, Math.max(6, drawW * 0.32), Math.max(2, h * 0.014), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.translate(cx, foot - lift);
      if (a.kind === "bot" && a.wobble) ctx.rotate(a.wobble);
      if (a.id === "auky" && a.dir < 0) ctx.scale(-1, 1);
      if (a.kind === "bot") {
        var radius = drawH / 2;
        ctx.beginPath();
        ctx.arc(0, -radius, radius, 0, Math.PI * 2);
        ctx.fillStyle = c.disc;
        ctx.fill();
        ctx.lineWidth = Math.max(1.5, radius * 0.1);
        ctx.strokeStyle = c.discStroke;
        ctx.stroke();
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, -radius, Math.max(1, radius - ctx.lineWidth * 0.5), 0, Math.PI * 2);
        ctx.clip();
        var pad = radius * 0.28;
        ctx.drawImage(img, -radius + pad, -drawH + pad, drawH - pad * 2, drawH - pad * 2);
        ctx.restore();
      } else if (a.id === "lil") {
        var corner = Math.min(drawW, drawH) * 0.08;
        ctx.save();
        roundRect(-drawW / 2, -drawH, drawW, drawH, corner);
        ctx.clip();
        ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
        ctx.restore();
        roundRect(-drawW / 2, -drawH, drawW, drawH, corner);
        ctx.lineWidth = Math.max(2, h * 0.008);
        ctx.strokeStyle = c.accent;
        ctx.stroke();
      } else {
        ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
      }
      ctx.restore();
      return true;
    }

    function paint() {
      var w = canvas.width;
      var h = canvas.height;
      if (w < 2 || h < 2) return;
      var c = palette();
      drawStage(w, h, c);
      var n;
      for (n = 0; n < drawList.length; n++) drawActor(drawList[n], w, h, c);
    }

    function stopLoop() {
      looping = false;
      last = 0;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    }

    function loop(now) {
      if (!looping) return;
      if (!last) {
        last = now;
        rafId = requestAnimationFrame(loop);
        return;
      }
      var dt = (now - last) / 1000;
      last = now;
      if (dt > 0.05) dt = 0.05;
      if (dt > 0) {
        var n;
        for (n = 0; n < actors.length; n++) api.stepActor(actors[n], dt);
      }
      paint();
      rafId = requestAnimationFrame(loop);
    }

    function leadsReady() {
      if (!leads.length) return true;
      var ready = false;
      var n;
      for (n = 0; n < leads.length; n++) {
        var img = leads[n].img;
        if (!img) continue;
        if (!img.complete) return false;
        if (img.naturalWidth) ready = true;
      }
      return ready;
    }

    function leadsFailed() {
      if (!leads.length) return false;
      var saw = false;
      var n;
      for (n = 0; n < leads.length; n++) {
        var img = leads[n].img;
        if (!img) continue;
        saw = true;
        if (!img.complete || img.naturalWidth) return false;
      }
      return saw;
    }

    function onLeadSettle() {
      if (leadsReady()) leadsGaveUp = false;
      sync();
    }

    function watchLeads() {
      if (leadsWatched) return;
      leadsWatched = true;
      var n;
      for (n = 0; n < leads.length; n++) {
        var img = leads[n].img;
        if (!img) continue;
        img.addEventListener("load", onLeadSettle);
        img.addEventListener("error", onLeadSettle);
      }
    }

    function stayStill() {
      scene.setAttribute("data-crew-state", "static");
    }

    function startLoop() {
      if (looping || reduced() || document.hidden || !onScreen) return;
      if (!leadsReady()) {
        /* One wait. A 404 leaves the images complete but empty, and another
           wait would poll forever. A later successful load may still start. */
        if (leadsFailed() || leadsGaveUp) { stayStill(); return; }
        if (leadTimer) return;
        watchLeads();
        var tries = 0;
        leadTimer = setInterval(function () {
          tries++;
          if (tries > 24) leadsGaveUp = true;
          if (leadsReady() || leadsGaveUp || leadsFailed() || reduced() || document.hidden || !onScreen) {
            clearInterval(leadTimer);
            leadTimer = 0;
            sync();
          }
        }, 100);
        return;
      }
      canvas.hidden = false;
      scene.classList.add("is-running");
      layout();
      if (canvas.clientWidth < 2) return;
      looping = true;
      last = 0;
      scene.setAttribute("data-crew-state", "running");
      rafId = requestAnimationFrame(loop);
    }

    function sync() {
      onScreen = inView();
      if (reduced()) {
        if (leadTimer) { clearInterval(leadTimer); leadTimer = 0; }
        stopLoop();
        canvas.hidden = true;
        scene.classList.remove("is-running");
        scene.setAttribute("data-crew-state", "static");
        return;
      }
      if (document.hidden || !onScreen) {
        stopLoop();
        scene.setAttribute("data-crew-state", scene.classList.contains("is-running") ? "paused" : "static");
        return;
      }
      startLoop();
    }

    if (typeof MutationObserver === "function") {
      var themeObs = new MutationObserver(function () {
        colors = null;
        if (scene.classList.contains("is-running")) paint();
      });
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    if (reduceQ) {
      if (reduceQ.addEventListener) reduceQ.addEventListener("change", sync);
      else if (reduceQ.addListener) reduceQ.addListener(sync);
    }

    document.addEventListener("visibilitychange", sync);
    window.addEventListener("resize", function () {
      layout();
      if (!looping && scene.classList.contains("is-running")) paint();
      sync();
    });

    if (typeof IntersectionObserver === "function") {
      var io = new IntersectionObserver(function () { sync(); }, { root: null, rootMargin: "120px 0px", threshold: 0.01 });
      io.observe(scene);
    }

    if (document.readyState === "complete") sync();
    else window.addEventListener("load", sync);
    sync();
  }
})(function () {
  "use strict";

  var BOUNCE = {
    WatchEvent: true,
    ForkEvent: true,
    IssueCommentEvent: true,
    CommitCommentEvent: true,
    PullRequestReviewEvent: true,
    PullRequestReviewCommentEvent: true,
    DeleteEvent: true
  };

  var SPECS = {
    auky: { kind: "lead", minX: 0.08, maxX: 0.46, x: 0.2, dir: 1, baseSpeed: 0.05, hop: 0.05, bob: 0.012, phase: 0.4, feet: 0.92, drawH: 0.56 },
    lil: { kind: "lead", minX: 0.54, maxX: 0.9, x: 0.72, dir: -1, baseSpeed: 0.032, hop: 0.036, bob: 0.009, phase: 1.2, feet: 0.92, drawH: 0.6 },
    circleci: { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.12, dir: 1, baseSpeed: 0.075, hop: 0.055, bob: 0.011, phase: 0.2, feet: 0.92, drawH: 0.15 },
    sonarcloud: { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.3, dir: -1, baseSpeed: 0.055, hop: 0.05, bob: 0.01, phase: 0.8, feet: 0.925, drawH: 0.14 },
    cursor: { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.48, dir: 1, baseSpeed: 0.085, hop: 0.06, bob: 0.012, phase: 1.5, feet: 0.915, drawH: 0.15 },
    cubic: { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.66, dir: -1, baseSpeed: 0.065, hop: 0.048, bob: 0.01, phase: 2.1, feet: 0.92, drawH: 0.14 },
    devin: { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.84, dir: 1, baseSpeed: 0.08, hop: 0.055, bob: 0.011, phase: 0.5, feet: 0.92, drawH: 0.15 },
    "github-actions": { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.22, dir: -1, baseSpeed: 0.06, hop: 0.05, bob: 0.01, phase: 2.6, feet: 0.918, drawH: 0.13 },
    gitguardian: { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.58, dir: 1, baseSpeed: 0.07, hop: 0.052, bob: 0.011, phase: 1.7, feet: 0.922, drawH: 0.14 },
    gitar: { kind: "bot", minX: 0.08, maxX: 0.92, x: 0.76, dir: -1, baseSpeed: 0.05, hop: 0.046, bob: 0.01, phase: 0.3, feet: 0.916, drawH: 0.13 }
  };

  function reactionFor(type) {
    if (!type) return "idle";
    return BOUNCE[type] ? "bounce" : "walk";
  }

  function makeActor(spec) {
    var minX = spec.minX;
    var maxX = spec.maxX;
    if (minX > maxX) {
      var swap = minX;
      minX = maxX;
      maxX = swap;
    }
    var x = spec.x;
    if (x < minX) x = minX;
    if (x > maxX) x = maxX;
    return {
      id: spec.id,
      kind: spec.kind || "bot",
      minX: minX,
      maxX: maxX,
      x: x,
      dir: spec.dir === -1 ? -1 : 1,
      baseSpeed: spec.baseSpeed > 0 ? spec.baseSpeed : 0,
      hop: spec.hop > 0 ? spec.hop : 0,
      bob: spec.bob > 0 ? spec.bob : 0,
      phase: spec.phase || 0,
      feet: spec.feet,
      drawH: spec.drawH,
      mode: "idle",
      burst: 0,
      dance: false,
      yLift: 0,
      wobble: 0,
      img: spec.img || null
    };
  }

  function stepActor(a, dt) {
    if (!(dt > 0)) return a;
    var mode = a.mode;
    var excited = a.burst > 0.12 && mode !== "idle";
    var speed = a.baseSpeed;
    if (excited && mode === "walk") speed *= 3.2;
    else if (excited) speed *= 1.45;
    a.x += a.dir * speed * dt;
    if (a.x < a.minX) {
      a.x = a.minX;
      a.dir = 1;
    } else if (a.x > a.maxX) {
      a.x = a.maxX;
      a.dir = -1;
    }
    if (a.burst > 0) a.burst *= Math.pow(0.32, dt);
    if (a.burst < 0.08) {
      a.mode = "idle";
      a.dance = false;
    }
    var stepping = Math.abs(Math.sin((a.phase || 0) + a.x * 26));
    var hop = a.hop * (a.dance ? 1.35 : 1);
    if (excited && mode === "bounce") a.yLift = stepping * hop;
    else if (excited) a.yLift = stepping * hop * 0.5;
    else a.yLift = stepping * a.bob;
    a.wobble = excited && mode === "bounce" ? Math.sin((a.phase || 0) + a.x * 40) * 0.35 : 0;
    return a;
  }

  function assignEvents(bots, leads, events) {
    if (!events || typeof events.length !== "number") return;
    var i;
    for (i = 0; i < events.length; i++) {
      var ev = events[i] || {};
      var type = ev.type ? String(ev.type) : "";
      var mode = reactionFor(type);
      if (mode === "idle") continue;
      if (bots && bots.length) {
        var bot = bots[i % bots.length];
        bot.mode = mode;
        bot.burst = 1;
      }
      if (leads && leads.length) {
        var lead = leads[i % leads.length];
        lead.mode = mode;
        lead.burst = 1;
        if (lead.id === "auky" && (type === "PushEvent" || type === "CreateEvent" || type === "WatchEvent")) {
          lead.dance = true;
        }
      }
    }
  }

  return {
    makeActor: makeActor,
    stepActor: stepActor,
    reactionFor: reactionFor,
    assignEvents: assignEvents,
    specs: SPECS
  };
});
