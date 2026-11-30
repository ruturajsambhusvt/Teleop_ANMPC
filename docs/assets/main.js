(function () {
  "use strict";
  /* ---- light / dark switch: system setting until the visitor picks one ---- */
  var root = document.documentElement, sys = window.matchMedia("(prefers-color-scheme: dark)");
  function theme() { return root.dataset.theme || (sys.matches ? "dark" : "light"); }
  function label() {
    var b = document.querySelector(".theme"); if (!b) return;
    var t = theme() === "dark" ? "Switch to light mode" : "Switch to dark mode";
    b.setAttribute("aria-label", t); b.title = t;
  }
  var tb = document.querySelector(".theme");
  if (tb) tb.addEventListener("click", function () {
    var next = theme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    label(); window.dispatchEvent(new Event("themechange"));
  });
  if (sys.addEventListener) sys.addEventListener("change", function () { label(); window.dispatchEvent(new Event("themechange")); });
  label();
  /* ---- equations ---- */
  if (window.renderMathInElement) {
    window.renderMathInElement(document.querySelector("#method"), {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\(", right: "\\)", display: false }], throwOnError: false
    });
  }

  /* ---- clips play only while visible; reduced motion gets controls ---- */
  var clips = document.querySelectorAll("video");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    clips.forEach(function (v) { v.controls = true; });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var p = e.target.play();
          if (p) p.catch(function () { e.target.controls = true; });
        } else { e.target.pause(); }
      });
    }, { threshold: 0.25 });
    clips.forEach(function (v) { io.observe(v); });
  }

  /* ---- YouTube loads only on click ---- */
  document.querySelectorAll(".yt").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var box = document.createElement("div");
      box.className = "yt";
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + btn.dataset.yt + "?autoplay=1&rel=0";
      f.title = btn.dataset.title || "Video";
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.allowFullscreen = true;
      box.appendChild(f);
      btn.replaceWith(box);
      f.focus();
    });
  });

  /* ---- copy BibTeX ---- */
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      var el = document.querySelector(b.dataset.copy);
      function done() { b.textContent = "Copied"; setTimeout(function () { b.textContent = label; }, 1800); }
      function select() {
        var r = document.createRange(); r.selectNodeContents(el);
        var s = getSelection(); s.removeAllRanges(); s.addRange(r);
        b.textContent = "Press Ctrl+C"; setTimeout(function () { b.textContent = label; }, 2500);
      }
      if (navigator.clipboard) navigator.clipboard.writeText(el.textContent).then(done, select); else select();
    });
  });

  /* ---- solve-time bars: tooltip on hover and keyboard focus ---- */
  var solve = document.getElementById("solve");
  if (solve) {
    var tip = solve.querySelector(".tip");
    var show = function (bar) {
      var p = bar.dataset.tip.split("|");
      tip.innerHTML = "<strong>" + p[0] + "</strong><div>" + p[1] + "</div><div>" + p[2] + "</div>";
      tip.hidden = false;
      var sr = solve.getBoundingClientRect(), br = bar.getBoundingClientRect();
      var left = br.right - sr.left + 12;
      if (left + tip.offsetWidth > sr.width) left = Math.max(0, br.right - sr.left - tip.offsetWidth);
      tip.style.left = left + "px";
      tip.style.top = (br.bottom - sr.top + 6) + "px";
    };
    var hide = function () { tip.hidden = true; };
    solve.querySelectorAll(".sbar").forEach(function (b) {
      b.addEventListener("pointerenter", function () { show(b); });
      b.addEventListener("pointerdown", function () { show(b); });
      b.addEventListener("focus", function () { show(b); });
      b.addEventListener("pointerleave", hide);
      b.addEventListener("blur", hide);
    });
  }
})();
