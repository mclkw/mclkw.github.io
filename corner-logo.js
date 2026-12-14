(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var el = document.getElementById("cornerlogo");
    if (!el) return;
    var corner = document.body.getAttribute("data-corner") || "top-left";
    var currentPage = document.body.getAttribute("data-page") || "";

    // pages that don't hardcode a specific corner-logo color (the
    // per-project subpages) get a random one of the four, picked fresh
    // each visit - same roaming/bounce mechanics either way, just a
    // different color. must happen before the load-check below.
    if (el.hasAttribute("data-random-logo") && !el.getAttribute("src")) {
      var colors = ["logolila.webp", "logoorange.webp", "logoblau.webp", "logorot.webp"];
      el.src = "/images/" + colors[Math.floor(Math.random() * colors.length)];
    }

    // pages with the new white/black site header have a horizontal line
    // across the top - the roaming logo bounces off that line's bottom
    // edge instead of the bare viewport edge. pages without one (like the
    // commoning-death project page) fall back to 0, unchanged.
    var headerEl = document.querySelector(".site-header");
    function topBound() {
      return headerEl ? headerEl.getBoundingClientRect().height : 0;
    }

    function size() {
      // same portrait/mobile adjustment as the index page's logo - scaling
      // purely off width reads as too small once the window is tall and
      // narrow, so it gets a bigger share of that (smaller) width there.
      var portrait = window.innerHeight > window.innerWidth;
      var w = window.innerWidth / (portrait ? 2.4 : 5);
      var ratio = (el.naturalWidth && el.naturalHeight) ? el.naturalHeight / el.naturalWidth : 0.5;
      return { w: w, h: w * ratio };
    }
    function bounds() {
      var s = size();
      return {
        minX: 0, minY: topBound(),
        maxX: Math.max(0, window.innerWidth - s.w),
        maxY: Math.max(0, window.innerHeight - s.h)
      };
    }
    function speed() {
      return Math.min(window.innerWidth, window.innerHeight) * 0.32;
    }
    function outwardVelocity() {
      var ang = (25 + Math.random() * 30) * (Math.PI / 180);
      var dirY = (corner === "top-left") ? 1 : -1;
      return { vx: Math.cos(ang), vy: Math.sin(ang) * dirY };
    }
    function randomVelocity() {
      var ang = (20 + Math.random() * 40) * (Math.PI / 180);
      return {
        vx: Math.cos(ang) * (Math.random() < 0.5 ? -1 : 1),
        vy: Math.sin(ang) * (Math.random() < 0.5 ? -1 : 1)
      };
    }
    function randomStartPos() {
      var b = bounds();
      return {
        x: b.minX + Math.random() * (b.maxX - b.minX),
        y: b.minY + Math.random() * (b.maxY - b.minY)
      };
    }

    el.style.cursor = "pointer";
    // its own layer, so moving it never redraws the page underneath
    el.style.willChange = "transform";
    var stopFn = null;

    function applyFrame(x, y) {
      el.style.transform = "translate(" + x + "px," + y + "px)";
    }
    // a little knock on every wall hit, on pages that load /sfx.js
    function knock() {
      if (window.lkwSfx) window.lkwSfx.knock();
    }

    // arrival: bounce naturally (like index, same constant speed) and just
    // keep going forever - it never settles into a static position.
    function startArrival(startX, startY, startVx, startVy) {
      var s = size();
      el.style.width = s.w + "px";
      el.style.height = s.h + "px";
      el.style.transition = "none";

      stopFn = window.startBounce({
        x: startX, y: startY, vx: startVx, vy: startVy,
        size: size, bounds: bounds, speed: speed,
        onFrame: applyFrame,
        onBounce: knock,
        duration: null
      });
    }

    var handoff = null;
    try {
      var raw = sessionStorage.getItem("lkw_logo_state");
      if (raw) {
        sessionStorage.removeItem("lkw_logo_state");
        handoff = JSON.parse(raw);
      }
    } catch (e) {}

    function beginWhenReady() {
      var s = size();
      el.style.width = s.w + "px";
      el.style.height = s.h + "px";

      if (handoff) {
        var sx = handoff.vw ? window.innerWidth / handoff.vw : 1;
        var sy = handoff.vh ? window.innerHeight / handoff.vh : 1;
        var b = bounds();
        var hx = Math.min(Math.max(b.minX, handoff.x * sx), b.maxX);
        var hy = Math.min(Math.max(b.minY, handoff.y * sy), b.maxY);
        startArrival(hx, hy, handoff.vx, handoff.vy);
      } else {
        // fresh/direct visit: no handoff position to continue from, so
        // start it roaming from a random spot rather than already-arrived
        var p = randomStartPos();
        var v = randomVelocity();
        startArrival(p.x, p.y, v.vx, v.vy);
      }
    }

    if (el.complete && el.naturalWidth) beginWhenReady();
    else el.addEventListener("load", beginWhenReady, { once: true });

    window.addEventListener("resize", function () {
      var s = size();
      el.style.width = s.w + "px";
      el.style.height = s.h + "px";
    });

    function departTo(href) {
      if (stopFn) stopFn();
      var rect = el.getBoundingClientRect();
      var v = outwardVelocity();
      el.style.transition = "none";
      window.startBounce({
        x: rect.left, y: rect.top, vx: v.vx, vy: v.vy,
        size: size, bounds: bounds, speed: speed,
        onFrame: applyFrame,
        onBounce: knock,
        duration: 550,
        onDone: function (final) {
          try {
            sessionStorage.setItem("lkw_logo_state", JSON.stringify({
              x: final.x, y: final.y, vx: final.vx, vy: final.vy,
              vw: window.innerWidth, vh: window.innerHeight
            }));
          } catch (e) {}
          window.location.href = href;
        }
      });
    }

    // clicking the logo sends it off in another direction in another colour
    // (the header's glow follows along, see theme.js)
    var clickColors = ["logolila", "logoorange", "logoblau", "logorot", "logogruen"];
    var preloaded = [];
    window.addEventListener("load", function () {
      clickColors.forEach(function (name) {
        var img = new Image();
        img.src = "/images/" + name + ".webp";
        preloaded.push(img);
      });
    });
    el.draggable = false;
    el.addEventListener("click", function () {
      if (!stopFn) return;
      stopFn.redirect();
      var current = el.getAttribute("src") || "";
      var others = clickColors.filter(function (name) { return current.indexOf(name) === -1; });
      el.src = "/images/" + others[Math.floor(Math.random() * others.length)] + ".webp";
      if (window.lkwGlowFromLogo) window.lkwGlowFromLogo();
    });

    // on touch screens the logo lets swipes through to the page under it -
    // otherwise a swipe that happens to start on it scrolls nothing. taps
    // are picked up here instead, and kept away from whatever lies below
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
      var touchedLogo = false;
      el.style.pointerEvents = "none";
      window.addEventListener("touchstart", function (e) {
        var t = e.touches[0], r = el.getBoundingClientRect();
        touchedLogo = e.touches.length === 1 &&
          t.clientX >= r.left && t.clientX <= r.right && t.clientY >= r.top && t.clientY <= r.bottom;
        if (touchedLogo) e.stopPropagation();
      }, { capture: true, passive: true });
      window.addEventListener("click", function (e) {
        if (!touchedLogo || e.target === el) return;
        touchedLogo = false;
        e.preventDefault();
        e.stopPropagation();
        el.click();
      }, true);
    }

    // exposed so pages that rebuild their own links dynamically (the work
    // page's title list, which regenerates when its medium/date sort is
    // used) can trigger the same bounce-and-handoff via delegation,
    // instead of this one-time attachment below missing links created
    // after this runs.
    window.lkwDepart = departTo;

    document.querySelectorAll('.menu a[data-page="home"], .menu a[data-page="work"], .menu a[data-page="about"]').forEach(function (a) {
      var page = a.getAttribute("data-page");
      if (page === currentPage) return;
      a.addEventListener("click", function (e) {
        e.preventDefault();
        departTo(a.getAttribute("href"));
      });
    });
  });
})();
