/* Fun mode: short site-wide themes (Disco, Crab rave, Spinning faces), 30 seconds at most.
   Started from the staff popup; every visitor's page picks it up from announcement.json. */
(function () {
  var MAX = 30, WINDOW = 3 * 60 * 1000; // a visitor only joins in if they load it within 3 min of the start
  var css = [
    ".fx{position:fixed;inset:0;z-index:9990;pointer-events:none;overflow:hidden;opacity:0;transition:opacity .5s}",
    ".fx.on{opacity:1}",
    ".fx-stop{pointer-events:auto;position:fixed;right:1rem;bottom:calc(5rem + env(safe-area-inset-bottom,0px));z-index:9999;font:600 .85rem/1 'Hanken Grotesk',system-ui,sans-serif;color:#fff;background:rgba(10,18,39,.75);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:.7rem 1rem;cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}",
    /* disco */
    ".fx-tint{position:absolute;inset:0;mix-blend-mode:color;opacity:.45;animation:fx-hue 4s linear infinite}",
    "@keyframes fx-hue{0%{background:hsl(0 90% 55%)}25%{background:hsl(90 90% 55%)}50%{background:hsl(180 90% 55%)}75%{background:hsl(270 90% 55%)}100%{background:hsl(360 90% 55%)}}",
    ".fx-beams{position:absolute;left:50%;top:-10vmax;width:240vmax;height:240vmax;margin-left:-120vmax;margin-top:-120vmax;mix-blend-mode:screen;opacity:.5;animation:fx-spin 9s linear infinite;background:repeating-conic-gradient(from 0deg,rgba(255,60,200,.55) 0 4deg,transparent 4deg 18deg,rgba(60,220,255,.55) 18deg 22deg,transparent 22deg 36deg,rgba(255,230,60,.5) 36deg 40deg,transparent 40deg 54deg)}",
    ".fx-beams.b2{animation-duration:13s;animation-direction:reverse;opacity:.35}",
    "@keyframes fx-spin{to{transform:rotate(360deg)}}",
    ".fx-string{position:absolute;left:50%;top:0;width:2px;height:calc(var(--nav-h,4rem) + 1.5rem);background:#cfd6e4}",
    ".fx-ball{position:absolute;left:50%;top:calc(var(--nav-h,4rem) + 1.5rem);width:clamp(90px,14vmin,150px);aspect-ratio:1;margin-left:calc(clamp(90px,14vmin,150px)/-2);border-radius:50%;box-shadow:0 0 60px 20px rgba(255,255,255,.35),inset -12px -14px 30px rgba(0,0,0,.45);background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.95),transparent 30%),repeating-linear-gradient(0deg,rgba(20,24,40,.5) 0 2px,transparent 2px 13px),repeating-linear-gradient(90deg,rgba(20,24,40,.5) 0 2px,transparent 2px 13px),linear-gradient(135deg,#f4f6fb,#8c96aa 60%,#e9edf5);background-size:auto,auto,26px 100%,auto;animation:fx-ball 1.6s linear infinite}",
    "@keyframes fx-ball{to{background-position:0 0,0 0,26px 0,0 0}}",
    ".fx-spark{position:absolute;width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px #fff;animation:fx-twinkle 1.4s ease-in-out infinite}",
    "@keyframes fx-twinkle{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1)}}",
    /* crab rave */
    ".fx-rave{position:absolute;inset:0;mix-blend-mode:screen;animation:fx-rave 1s ease-in-out infinite alternate;background:radial-gradient(circle at 20% 30%,rgba(255,40,160,.45),transparent 50%),radial-gradient(circle at 80% 70%,rgba(40,200,255,.45),transparent 50%)}",
    "@keyframes fx-rave{from{opacity:.35}to{opacity:.8}}",
    ".fx-title{position:absolute;left:0;right:0;top:38%;text-align:center;font:800 clamp(2.4rem,11vw,8rem)/1 'Hanken Grotesk',system-ui,sans-serif;letter-spacing:.04em;color:#fff;text-shadow:0 0 18px #ff2e9a,0 0 40px #2ec5ff;animation:fx-pump .5s ease-in-out infinite alternate}",
    "@keyframes fx-pump{from{transform:scale(.94) rotate(-2deg)}to{transform:scale(1.06) rotate(2deg)}}",
    ".fx-crab{position:absolute;width:var(--s,80px);animation:fx-dance .45s ease-in-out infinite alternate;animation-delay:var(--d,0s)}",
    ".fx-crab svg{display:block;width:100%;height:auto;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}",
    "@keyframes fx-dance{from{transform:translate(-8px,0) rotate(-10deg)}to{transform:translate(8px,-18px) rotate(10deg)}}",
    ".fx-fall{position:absolute;top:-80px;animation:fx-fall var(--t,3s) linear forwards}",
    "@keyframes fx-fall{to{transform:translateY(calc(100vh + 160px)) rotate(var(--r,360deg))}}",
    ".fx-walk{position:absolute;bottom:22%;left:-160px;animation:fx-walk 6s linear forwards}",
    "@keyframes fx-walk{to{transform:translateX(calc(100vw + 320px))}}",
    /* spinning faces */
    ".fx-face{position:absolute;border-radius:50%;object-fit:cover;border:4px solid #fff;box-shadow:0 14px 40px rgba(0,0,0,.4);animation:fx-pop var(--t,2.4s) cubic-bezier(.2,.8,.2,1) forwards}",
    "@keyframes fx-pop{0%{transform:scale(0) rotate(0)}22%{transform:scale(1.15) rotate(var(--r,540deg))}32%{transform:scale(1) rotate(calc(var(--r,540deg) + 40deg))}80%{transform:scale(1) rotate(calc(var(--r,540deg) * 2))}100%{transform:scale(0) rotate(calc(var(--r,540deg) * 3))}}",
    ".fx-orbit{position:absolute;left:50%;top:50%;width:0;height:0;animation:fx-spin 3.2s linear infinite}",
    ".fx-orbit img{position:absolute;width:clamp(110px,22vmin,200px);aspect-ratio:1;left:calc(clamp(110px,22vmin,200px)/-2);top:calc(-1 * clamp(110px,22vmin,200px)/2 - min(28vw,26vh));border-radius:50%;object-fit:cover;border:5px solid #fff;box-shadow:0 14px 40px rgba(0,0,0,.45);animation:fx-spin 1.1s linear infinite reverse}",
    ".fx-orbit img+img{top:calc(-1 * clamp(110px,22vmin,200px)/2 + min(28vw,26vh))}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var CRAB = '<svg viewBox="0 0 120 80" aria-hidden="true"><g fill="#e8452c" stroke="#7a1a0e" stroke-width="2.5" stroke-linejoin="round">' +
    '<path d="M22 46 6 58M24 52 12 68M98 46l16 12M96 52l12 16" fill="none" stroke-linecap="round" stroke-width="4"/>' +
    '<path d="M30 40c-8-6-14-14-12-24 6 2 10 6 12 12M90 40c8-6 14-14 12-24-6 2-10 6-12 12" fill="none" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M8 14c0-8 8-12 14-8l-4 6 8 2c-2 8-12 10-18 0zM112 14c0-8-8-12-14-8l4 6-8 2c2 8 12 10 18 0z"/>' +
    '<ellipse cx="60" cy="48" rx="34" ry="22"/>' +
    '<path d="M50 30V18M70 30V18" fill="none" stroke-width="3"/></g>' +
    '<circle cx="50" cy="16" r="6" fill="#fff" stroke="#7a1a0e" stroke-width="2"/><circle cx="70" cy="16" r="6" fill="#fff" stroke="#7a1a0e" stroke-width="2"/>' +
    '<circle cx="51" cy="17" r="2.6" fill="#111"/><circle cx="71" cy="17" r="2.6" fill="#111"/>' +
    '<path d="M50 54q10 8 20 0" fill="none" stroke="#7a1a0e" stroke-width="3" stroke-linecap="round"/></svg>';
  var FACES = ["img/fx/face-1.jpg", "img/fx/face-2.jpg"];

  var layer = null, timers = [], endT = null;
  function el(tag, cls, parent, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; (parent || layer).appendChild(e); return e; }
  function every(ms, fn) { fn(); timers.push(setInterval(fn, ms)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  var THEMES = {
    disco: function () {
      el("div", "fx-beams"); el("div", "fx-beams b2"); el("div", "fx-tint");
      el("div", "fx-string"); el("div", "fx-ball");
      for (var i = 0; i < 36; i++) { var s = el("div", "fx-spark"); s.style.left = rnd(0, 100) + "%"; s.style.top = rnd(0, 100) + "%"; s.style.animationDelay = rnd(0, 1.4) + "s"; }
    },
    crab: function () {
      el("div", "fx-rave"); el("div", "fx-title").textContent = "CRAB RAVE";
      var n = Math.max(6, Math.round(innerWidth / 110));
      for (var i = 0; i < n; i++) { var c = el("div", "fx-crab", null, CRAB); c.style.left = (i / n * 100 + 1) + "%"; c.style.bottom = rnd(1, 6) + "%"; c.style.setProperty("--s", rnd(60, 100) + "px"); c.style.setProperty("--d", (i % 2 ? -.22 : 0) + "s"); }
      every(260, function () { var c = el("div", "fx-fall", null, CRAB); c.style.left = rnd(0, 95) + "%"; c.style.width = rnd(30, 70) + "px"; c.style.setProperty("--t", rnd(2.4, 4.2) + "s"); c.style.setProperty("--r", rnd(-540, 540) + "deg"); setTimeout(function () { c.remove(); }, 4500); });
      every(2200, function () { var w = el("div", "fx-walk"); var c = el("div", "fx-crab", w, CRAB); c.style.setProperty("--s", "150px"); setTimeout(function () { w.remove(); }, 6200); });
    },
    faces: function () {
      var o = el("div", "fx-orbit"); FACES.forEach(function (f) { var i = el("img", "", o); i.src = f; i.alt = ""; });
      var k = 0;
      every(320, function () {
        var i = el("img", "fx-face"), s = rnd(80, 200);
        i.src = FACES[k++ % 2]; i.alt = ""; i.style.width = i.style.height = s + "px";
        i.style.left = rnd(0, innerWidth - s) + "px"; i.style.top = rnd(0, innerHeight - s) + "px";
        i.style.setProperty("--r", (Math.random() < .5 ? -1 : 1) * rnd(360, 900) + "deg");
        i.style.setProperty("--t", rnd(1.8, 2.8) + "s");
        setTimeout(function () { i.remove(); }, 3000);
      });
    }
  };

  function stop() {
    timers.forEach(clearInterval); timers = []; clearTimeout(endT);
    if (!layer) return; var l = layer, b = document.getElementById("fx-stop"); layer = null;
    l.classList.remove("on"); if (b) b.remove(); setTimeout(function () { l.remove(); }, 600);
  }
  function run(theme, secs) {
    if (!THEMES[theme]) return; stop();
    FACES.forEach(function (f) { new Image().src = f; });
    layer = document.createElement("div"); layer.className = "fx fx-theme-" + theme; layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer); THEMES[theme]();
    var b = document.createElement("button"); b.id = "fx-stop"; b.className = "fx-stop"; b.type = "button"; b.textContent = "Stop the party";
    b.addEventListener("click", stop); document.body.appendChild(b);
    requestAnimationFrame(function () { layer && layer.classList.add("on"); });
    endT = setTimeout(stop, Math.min(MAX, Math.max(1, secs || 10)) * 1000);
  }
  function maybe(fx) {
    if (!fx || !fx.id || localStorage.getItem("fx-played") === fx.id) return;
    if (Date.now() - fx.posted > WINDOW || Date.now() < fx.posted - 60000) return;
    localStorage.setItem("fx-played", fx.id);
    run(fx.theme, fx.secs);
  }
  window.metFx = { run: run, stop: stop, maybe: maybe };
})();
