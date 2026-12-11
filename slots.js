(function () {
  var IMAGE_DIR = "/images/frontpage/web/";
  var IMAGES = [
    "Upcycling.png", "Wirbelwind.png", "Wirbelwind2.png",
    "aesthetics_in_scientific.png", "airbrush.png",
    "amateur.png", "amateur2.png",
    "an_aesthetics.png",
    "business_cards.png", "business_cards2.png",
    "commoning_grief.png", "commoning_grief1.png", "commoning_grief2.png",
    "commoning_grief4.png", "commoning_grief5.png",
    "epistemic_gamification.png",
    "funzel1.png", "funzel2.png",
    "gartenbuehne.png",
    "inflatable_carryon.png", "inflatable_carryon02.png",
    "masks.png", "masks1.png",
    "one_day1.png", "one_day2.png",
    "pigeon.png", "pigeon2.png", "pigeon3.png",
    "posthuman.png", "posthuman2.png", "posthuman4.png",
    "practice_02.png", "practice_03.png",
    "stars01.png", "stars02.png",
    "steel.png",
    "unknown_return.jpeg", "unknown_return.png", "unknown_return01.png",
    "unknown_return02.png", "unknown_return04.png", "unknown_return05.png",
    "unknown_return06.png"
  ];
  // same image -> subpage table the old collage used (see
  // /old-frontpage/ + collage.js). images without a page aren't clickable.
  var LINKS = {
    "aesthetics_in_scientific.png": "/aesthetics-in-scientific-understanding/",
    "amateur.png": "/amateur-home-making/",
    "amateur2.png": "/amateur-home-making/",
    "an_aesthetics.png": "/an-aesthetics/",
    "business_cards.png": "/business-cards/",
    "business_cards2.png": "/business-cards/",
    "commoning_grief.png": "/commoning-grief/",
    "commoning_grief1.png": "/commoning-grief/",
    "commoning_grief2.png": "/commoning-grief/",
    "commoning_grief4.png": "/commoning-grief/",
    "commoning_grief5.png": "/commoning-grief/",
    "epistemic_gamification.png": "/epistemic-gamification/",
    "funzel1.png": "/die-funzel/",
    "funzel2.png": "/die-funzel/",
    "gartenbuehne.png": "/live-from-earth/",
    "inflatable_carryon.png": "/inflatable-carry-on/",
    "inflatable_carryon02.png": "/inflatable-carry-on/",
    "masks.png": "/masks-for-istanbul-ghetto-club/",
    "masks1.png": "/masks-for-istanbul-ghetto-club/",
    "one_day1.png": "/one-day-all-dreams/",
    "one_day2.png": "/one-day-all-dreams/",
    "pigeon.png": "/pigeon-oracle/",
    "pigeon2.png": "/pigeon-oracle/",
    "pigeon3.png": "/pigeon-oracle/",
    "posthuman.png": "/posthuman-fragments/",
    "posthuman2.png": "/posthuman-fragments/",
    "posthuman4.png": "/posthuman-fragments/",
    "practice_02.png": "/i-think-i-found-my-practice/",
    "practice_03.png": "/i-think-i-found-my-practice/",
    "stars01.png": "/2-half-stars/",
    "stars02.png": "/2-half-stars/",
    "steel.png": "/steel-on-canvas/",
    "unknown_return.jpeg": "/unknown-return-to-player/",
    "unknown_return.png": "/unknown-return-to-player/",
    "unknown_return01.png": "/unknown-return-to-player/",
    "unknown_return02.png": "/unknown-return-to-player/",
    "unknown_return04.png": "/unknown-return-to-player/",
    "unknown_return05.png": "/unknown-return-to-player/",
    "unknown_return06.png": "/unknown-return-to-player/"
  };

  // every image of each project page, as smaller webp copies (max 1200px)
  // in /images/frontpage/reveal/<project>/, in the order the project page
  // shows them - so the first one listed is the page's first image. this is
  // what fills a reel once it lands on that project. if a project's images
  // change, these copies + this list need regenerating.
  var PROJECT_IMAGES = {
    "/2-half-stars/": ["stars_01.webp", "stars_02.webp", "stars_03.webp"],
    "/aesthetics-in-scientific-understanding/": ["BA.webp"],
    "/amateur-home-making/": ["eins01.webp", "vier02.webp", "drei03.webp", "zwei04.webp", "05.webp", "06.webp", "07.webp", "08.webp", "09.webp", "10.webp", "11.webp", "12.webp", "13.webp", "14.webp", "15.webp", "16.webp", "17.webp", "18.webp", "19.webp"],
    "/an-aesthetics/": ["sontag1.webp"],
    "/business-cards/": ["cards_01.webp", "cards_02.webp", "cards_03.webp", "cards_04.webp", "cards_05.webp", "cards_06.webp", "cards_07.webp", "cards_08.webp", "cards_09.webp", "cards_10.webp", "cards_11.webp", "cards_12.webp", "cards_13.webp", "cards_14.webp"],
    "/commoning-grief/": ["expired_01.webp", "well_02.webp", "03.webp", "HBD.webp", "bench.webp", "board.webp", "cans.webp", "cat.webp", "death_background.webp", "fallen.webp", "football.webp"],
    "/die-funzel/": ["funzel_01.webp", "funzel_02.webp", "funzel_03.webp", "funzel_04.webp", "funzel_05.webp"],
    "/epistemic-gamification/": ["epistemic_gamification.webp"],
    "/i-think-i-found-my-practice/": ["Practice_01.webp", "Practice_02.webp", "Practice_03.webp"],
    "/inflatable-carry-on/": ["carry_01.webp", "carry_02.webp", "carry_03.webp", "carry_04.webp", "carry_05.webp", "carry_06.webp", "carry_07.webp"],
    "/live-from-earth/": ["stage1.webp", "stage2.webp", "stage3.webp", "stage6.webp", "stage7.webp", "stage8.webp", "stage9.webp", "stage10.webp"],
    "/masks-for-istanbul-ghetto-club/": ["masks_01.webp", "masks_02.webp", "masks_03.webp", "masks_04.webp", "masks_05.webp", "masks_06.webp", "masks_07.webp"],
    "/one-day-all-dreams/": ["reiter_01.webp", "reiter_02.webp", "reiter_03.webp", "reiter_04.webp", "reiter_05.webp", "reiter_06.webp", "reiter_07.webp", "reiter_08.webp", "reiter_09.webp", "reiter_10.webp", "reiter_11.webp"],
    "/pigeon-oracle/": ["pigeon_01.webp", "pigeon02.webp", "pigeon03.webp", "pigeon04.webp", "pigeon05.webp", "pigeon_06.webp", "pigeon07.webp", "pigeon08.webp", "pigeon09.webp", "pigeon10.webp", "pigeon11.webp"],
    "/posthuman-fragments/": ["posthuman01.webp", "posthuman02.webp", "posthuman03.webp", "posthuman04.webp", "posthuman05.webp", "posthuman06.webp", "posthuman07.webp", "posthuman08.webp", "posthuman09.webp", "posthuman10.webp"],
    "/steel-on-canvas/": ["steel01.webp", "steel02.webp", "steel03.webp", "steel04.webp"],
    "/unknown-return-to-player/": ["IMG_01.webp", "IMG_02.webp", "IMG_03.webp", "slots_04.webp", "slots_05.webp", "slots_06.webp", "slots_07.webp", "slots_08.webp", "slots_10.webp", "slots_11.webp", "slots_12.webp", "slots_13.webp", "slots_14.webp", "slots_15.webp", "DSC00817.webp"]
  };
  function projectImageSrc(href, file) {
    return "/images/frontpage/reveal/" + href.replace(/\//g, "") + "/" + file;
  }

  var REEL_COUNT = 3;
  var MAX_SPEED = 900;        // deg/s at full spin
  var SPIN_UP = 0.2;          // seconds to reach full speed
  var START_STAGGER = 50;     // ms between reels starting
  var STOP_STAGGER = 150;     // ms between reels stopping (left -> right)
  var OVERSHOOT = 0.6;        // easeOutBack strength for the landing bump
  var AUTO_STOP = 3500;       // ms of spinning before the reels stop by themselves
  var WIN_FLASH = 1800;       // ms the middle row glows before the reveal (2 slow pulses)
  var REVEAL_GROW = 1400;     // ms for a reveal to grow in / shrink back (match .reveal in index.html)
  var REVEAL_STAGGER = 150;   // ms between the three reels growing / shrinking
  var REVEAL_HOLD = 3000;     // ms the project images stay full-size
  var REVEAL_FLASH = 1800;    // ms the big images glow before shrinking back (2 slow pulses)
  var LOGO_ASPECT = 491 / 900; // logo images' height / width

  function webpSrc(name) {
    return IMAGE_DIR + name.replace(/\.png$/i, "").replace(/\.jpe?g$/i, "-jpg") + ".webp";
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  // easeOutBack: overshoots slightly past the target then settles back,
  // like a reel clicking into its detent. d/dt at t=0 is 3*c3 - 2*c1,
  // used to pick a duration that matches the reel's current speed.
  var C1 = OVERSHOOT, C3 = C1 + 1;
  function easeOutBack(t) {
    var u = t - 1;
    return 1 + C3 * u * u * u + C1 * u * u;
  }
  var EASE_SLOPE = 3 * C3 - 2 * C1;

  var machine = document.getElementById("slots");
  var button = document.getElementById("slotButton");
  var outer = document.getElementById("machine");
  var outlines = document.getElementById("outlines");
  if (!machine || !button) return;
  var SVG_NS = "http://www.w3.org/2000/svg";

  function go(href) {
    if (window.lkwDepart) window.lkwDepart(href);
    else window.location.href = href;
  }

  // --- minimalist sound effects, synthesized with the Web Audio API (no
  // audio files). browsers only allow sound after a click, so the audio
  // context starts on the first press of the logo. the speaker toggle in
  // the header mutes it; the choice is remembered per visitor.
  var sfx = (function () {
    var ac = null, master = null, noiseBuf = null, lastTick = [];
    var muted = false;
    try { muted = localStorage.getItem("lkw_sound") === "off"; } catch (e) {}

    function ensure() {
      if (muted) return null;
      if (!ac) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ac = new AC();
        master = ac.createGain();
        master.gain.value = 0.5;
        master.connect(ac.destination);
        noiseBuf = ac.createBuffer(1, Math.round(ac.sampleRate * 2), ac.sampleRate);
        var d = noiseBuf.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state === "suspended") ac.resume();
      return ac;
    }
    // a very short filtered noise burst - dry mechanical clicks
    function click(vol, freq, len, delay) {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + (delay || 0);
      len = len || 0.02;
      var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = noiseBuf;
      f.type = "bandpass"; f.frequency.value = freq || 1400; f.Q.value = 2.5;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(t, Math.random() * 1.5); src.stop(t + len + 0.02);
    }
    // filtered noise with a sweeping filter: rasps, motor drones, thumps
    function noise(o) {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + (o.delay || 0);
      var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      src.buffer = noiseBuf; src.loop = true;
      f.type = o.filter || "bandpass"; f.Q.value = o.q || 1;
      f.frequency.setValueAtTime(o.from, t);
      if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(o.vol, t + (o.attack || 0.004));
      g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(t, Math.random() * 1.5); src.stop(t + o.dur + 0.05);
    }
    // a run of n clicks, spaced `gap` seconds apart and growing by `slow`
    // each time (slow > 1 = winding down) - the mechanical rattle that
    // every sound here is built from. slight random jitter in timing and
    // colour keeps it from sounding like a loop.
    function rattle(n, gap, slow, vol, freq, delay) {
      var at = delay || 0;
      for (var i = 0; i < n; i++) {
        click(vol * (1 - i / (n * 1.6)), freq + (Math.random() - 0.5) * 500, 0.008 + Math.random() * 0.006, at);
        at += gap * (0.85 + Math.random() * 0.3);
        gap *= slow;
      }
    }

    return {
      isMuted: function () { return muted; },
      setMuted: function (m) {
        muted = m;
        try { localStorage.setItem("lkw_sound", m ? "off" : "on"); } catch (e) {}
        if (m && ac) ac.suspend();
        else ensure();
      },
      // no tones or pitch sweeps anywhere - only clicks, rattle and
      // muffled thumps, like the mechanics of reels heard from inside.

      // release: a short burst of ratchet clicks over a muffled thump
      start: function () {
        noise({ from: 240, dur: 0.08, vol: 0.2, filter: "lowpass" });
        rattle(5, 0.022, 1, 0.09, 2200);
      },
      // stop button: one hard snap over a muffled thump
      stop: function () {
        click(0.14, 2600, 0.01);
        noise({ from: 240, dur: 0.07, vol: 0.16, filter: "lowpass" });
      },
      // the reels' own rattle: one click per tile passing, each reel with
      // its own colour, so three spinning reels blur into a dense,
      // mechanical clatter that slows down naturally as they land
      tick: function (now, i) {
        i = i || 0;
        if (now - (lastTick[i] || 0) < 55) return;
        lastTick[i] = now;
        click(0.09 + Math.random() * 0.03, [800, 1050, 1350][i % 3] + Math.random() * 200, 0.016 + Math.random() * 0.008);
      },
      // each reel locking in: a heavy muffled chunk + one dry click
      land: function (i) {
        noise({ from: 200 - i * 15, dur: 0.11, vol: 0.3, filter: "lowpass" });
        click(0.1, 1400, 0.018);
      },
      // win: a quick even run of clicks, like a payout counter
      win: function () {
        rattle(9, 0.065, 1, 0.08, 2600);
      },
      // image grows / shrinks: a soft rattle winding down, like a
      // mechanism coasting to a stop
      grow: function () {
        rattle(14, 0.03, 1.13, 0.035, 2000);
      },
      shrink: function () {
        rattle(14, 0.03, 1.13, 0.035, 1600);
      }
    };
  })();

  var soundBtn = document.getElementById("soundToggle");
  function syncSoundBtn() {
    if (!soundBtn) return;
    var off = sfx.isMuted();
    soundBtn.classList.toggle("off", off);
    soundBtn.setAttribute("aria-pressed", off ? "false" : "true");
    soundBtn.setAttribute("aria-label", off ? "sound off" : "sound on");
  }
  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      sfx.setMuted(!sfx.isMuted());
      syncSoundBtn();
    });
    syncSoundBtn();
  }

  // deal the shuffled images round-robin so every reel gets a random,
  // roughly equal share - a fresh deal on every page load.
  var deck = shuffle(IMAGES.slice());
  var reels = [];
  for (var r = 0; r < REEL_COUNT; r++) reels.push({ names: [] });
  deck.forEach(function (name, i) { reels[i % REEL_COUNT].names.push(name); });

  reels.forEach(function (reel) {
    reel.n = reel.names.length;
    reel.step = 360 / reel.n;
    reel.angle = Math.floor(Math.random() * reel.n) * reel.step;
    reel.speed = 0;
    reel.state = "idle";       // idle | spinning | stopping

    reel.windowEl = document.createElement("div");
    reel.windowEl.className = "reel-window";
    reel.drum = document.createElement("div");
    reel.drum.className = "reel";
    reel.faces = reel.names.map(function (name, i) {
      var face = document.createElement("a");
      face.className = "face";
      face.href = LINKS[name] || "#";
      if (!LINKS[name]) face.classList.add("nolink");
      face.tabIndex = -1;
      var img = document.createElement("img");
      img.src = webpSrc(name);
      img.alt = name.replace(/\.[^.]+$/, "");
      img.decoding = "async";
      img.draggable = false;
      face.appendChild(img);
      face.addEventListener("click", function (e) {
        e.preventDefault();
        if (!face.classList.contains("front") || !LINKS[name]) return;
        go(LINKS[name]);
      });
      reel.drum.appendChild(face);
      return face;
    });
    // the fade mask lives on an inner layer so the window's black frame
    // stays solid instead of fading out along with the faces.
    reel.viewEl = document.createElement("div");
    reel.viewEl.className = "reel-view";
    reel.viewEl.appendChild(reel.drum);
    reel.windowEl.appendChild(reel.viewEl);

    reel.revealEl = document.createElement("a");
    reel.revealEl.className = "reveal";
    reel.revealEl.tabIndex = -1;
    reel.revealImg = document.createElement("img");
    reel.revealImg.alt = "";
    reel.revealImg.draggable = false;
    reel.revealEl.appendChild(reel.revealImg);
    reel.revealEl.addEventListener("click", function (e) {
      e.preventDefault();
      if (reel.revealHref) go(reel.revealHref);
    });
    reel.windowEl.appendChild(reel.revealEl);

    reel.tagEl = document.createElement("div");
    reel.tagEl.className = "reel-tag";
    reel.tagEl.setAttribute("aria-hidden", "true");
    reel.tagEl.innerHTML = "<i></i><span>reel" + (reels.indexOf(reel) + 1) + "</span><em></em><b></b>";
    reel.tagPosEl = reel.tagEl.querySelector("em");
    reel.tagNameEl = reel.tagEl.querySelector("b");
    reel.windowEl.appendChild(reel.tagEl);

    reel.outlineEl = document.createElementNS(SVG_NS, "path");
    if (outlines) outlines.appendChild(reel.outlineEl);
    machine.insertBefore(reel.windowEl, outlines);
  });

  // --- reel shapes: a rounded rectangle, and on the middle reel a curved
  // notch in the bottom edge that hugs the oval logo button sitting half
  // over it. the same path clips the window and draws its glowing outline.
  function reelPath(x, y, w, h, r, notch) {
    var d = "M" + (x + r) + "," + y +
      " H" + (x + w - r) + " A" + r + "," + r + " 0 0 1 " + (x + w) + "," + (y + r) +
      " V" + (y + h - r) + " A" + r + "," + r + " 0 0 1 " + (x + w - r) + "," + (y + h);
    if (notch) {
      d += " H" + (x + w / 2 + notch.rx) +
        " A" + notch.rx + "," + notch.ry + " 0 0 0 " + (x + w / 2 - notch.rx) + "," + (y + h);
    }
    return d + " H" + (x + r) + " A" + r + "," + r + " 0 0 1 " + x + "," + (y + h - r) +
      " V" + (y + r) + " A" + r + "," + r + " 0 0 1 " + (x + r) + "," + y + " Z";
  }

  var btnW = 0, btnH = 0;
  function sizeButton() {
    var vmin = Math.min(window.innerWidth, window.innerHeight) / 100;
    var gap = parseFloat(getComputedStyle(machine).columnGap) || 0;
    var midW = (machine.clientWidth - 2 * gap) / REEL_COUNT;
    // big, but never wider than most of the middle reel (narrow screens)
    btnW = Math.min(Math.max(176, Math.min(30 * vmin, 360)), midW * 0.82);
    btnH = btnW * LOGO_ASPECT;
    button.style.width = btnW + "px";
    button.style.height = btnH + "px";
    if (outer) outer.style.paddingBottom = (btnH / 2 + 3 * vmin + 28) + "px";
  }

  function shapeReels() {
    var r = 6;
    var pad = Math.max(6, btnW * 0.045);
    reels.forEach(function (reel, i) {
      var w = reel.windowEl.offsetWidth, h = reel.windowEl.offsetHeight;
      var notch = null;
      if (i === Math.floor(REEL_COUNT / 2)) {
        notch = {
          rx: Math.min(btnW / 2 + pad, w / 2 - r - 1),
          ry: btnH / 2 + pad
        };
      }
      reel.windowEl.style.clipPath = 'path("' + reelPath(0, 0, w, h, r, notch) + '")';
      reel.outlineEl.setAttribute("d",
        reelPath(reel.windowEl.offsetLeft, reel.windowEl.offsetTop, w, h, r, notch));
    });
  }

  // --- geometry: each reel is a polygonal drum of n flat faces, each face
  // one square-ish image tile, rotated around the X axis. the drum is pushed
  // back by its own radius so the front face sits at z=0 and renders at
  // true size regardless of how many faces that reel has.
  var faceH = 0;
  var headerEl = document.querySelector(".site-header");
  function layout() {
    // the machine sits below the header's bottom line
    document.documentElement.style.setProperty("--header-h",
      (headerEl ? headerEl.getBoundingClientRect().height : 0) + "px");
    sizeButton();
    // on tall/narrow (portrait) screens the windows would stretch to show
    // half the drum - cap them so roughly one face + two half-faces show.
    machine.style.maxHeight = "";
    var faceW = reels[0].windowEl.clientWidth;
    if (reels[0].windowEl.clientHeight > faceW * 2.6) {
      machine.style.maxHeight = (faceW * 2.6) + "px";
    }
    var windowH = reels[0].windowEl.clientHeight;
    faceH = Math.min(faceW, windowH / 2.1);
    reels.forEach(function (reel) {
      reel.radius = (faceH / 2) / Math.tan(Math.PI / reel.n);
      reel.faces.forEach(function (face, i) {
        face.style.height = faceH + "px";
        face.style.marginTop = (-faceH / 2) + "px";
        face.style.transform =
          "rotateX(" + (i * reel.step) + "deg) translateZ(" + reel.radius + "px)";
      });
      reel.viewEl.style.perspective = (reel.radius * 3.2) + "px";
      render(reel);
    });
    shapeReels();
  }

  // --- result reveal. once all three reels have stopped, the middle row
  // glows like a win, then each reel's project image slowly grows
  // out of its middle tile to fill the reel, holds, slowly shrinks back,
  // and the row glows once more. images start loading as soon as a reel
  // knows where it will land, so they're usually ready in time.
  var imageCache = {}, imageReady = {};
  function loadImage(src) {
    if (!imageCache[src]) {
      imageCache[src] = new Promise(function (resolve) {
        var img = new Image();
        img.decoding = "async";
        // decode() avoids a half-painted first frame, but can stall in some
        // browsers - never wait on it for more than a moment
        img.onload = function () {
          var done = function () {
            imageReady[src] = { w: img.naturalWidth || 1, h: img.naturalHeight || 1 };
            resolve(src);
          };
          if (img.decode) img.decode().then(done, done);
          setTimeout(done, 250);
        };
        img.onerror = function () { resolve(null); };
        img.src = src;
      });
    }
    return imageCache[src];
  }
  // pick a random image from the landed project's folder, skipping any
  // image another reel already picked this round so nothing shows twice.
  // images without a project page (or a project with no images left) use
  // their own front page image. picked - and loaded - as soon as the reel
  // knows where it will land.
  function pickFor(reel, index) {
    var name = reel.names[index];
    var href = LINKS[name] || null;
    var taken = reels.map(function (r) { return r !== reel && r.pick ? r.pick.src : null; });
    var left = ((href && PROJECT_IMAGES[href]) || [])
      .map(function (f) { return projectImageSrc(href, f); })
      .filter(function (src) { return taken.indexOf(src) < 0; });
    var src = left.length ? left[Math.floor(Math.random() * left.length)] : webpSrc(name);
    reel.pick = { href: href, src: src };
    loadImage(src);
  }

  var seqToken = 0, seqTimers = [];
  function later(ms, fn) {
    var token = seqToken;
    seqTimers.push(setTimeout(function () { if (token === seqToken) fn(); }, ms));
  }
  function flashRow(ms, cls) {
    cls = cls || "win-flash";
    machine.classList.remove(cls);
    void machine.offsetWidth;   // restart the animation
    machine.classList.add(cls);
    later(ms, function () { machine.classList.remove(cls); });
  }
  function showReveal(reel, info) {
    // full size: just covers the reel. start size: fits whole inside the
    // middle tile (same 4% padding as the tiles).
    var dims = imageReady[info.src];
    var W = reel.windowEl.offsetWidth, H = reel.windowEl.offsetHeight;
    var cover = Math.max(W / dims.w, H / dims.h);
    var fit = Math.min(W * 0.92 / dims.w, faceH * 0.92 / dims.h);
    var st = reel.revealImg.style;
    st.setProperty("--cover-w", dims.w * cover + "px");
    st.setProperty("--cover-h", dims.h * cover + "px");
    st.setProperty("--fit-scale", Math.min(1, fit / cover).toFixed(4));
    if (!reel.revealEl.classList.contains("show")) {
      st.transition = "none";            // jump to the start size first...
      void reel.revealImg.offsetWidth;
      st.transition = "";                // ...then let it grow from there
    }
    reel.revealImg.src = info.src;
    reel.revealHref = info.href;
    reel.revealEl.href = info.href || "#";
    reel.revealEl.classList.toggle("nolink", !info.href);
    reel.revealEl.classList.add("show");
    markSeen(info.src);
  }
  function hideReveal(reel) {
    reel.revealEl.classList.remove("show");
    reel.revealHref = null;
  }
  // the reveal carries the win glow with it while it grows / shrinks
  function glowWhile(reel, ms) {
    reel.revealEl.classList.add("glowing");
    later(ms, function () { reel.revealEl.classList.remove("glowing"); });
  }

  // timeline: the middle row glows; on its second pulse the images start
  // growing, still glowing. they hold, glow again, and on that second
  // pulse start shrinking back, still glowing.
  function runRevealSequence() {
    ++seqToken;
    var picks = reels.map(function (reel) {
      return reel.pick || { href: LINKS[reel.names[frontIndex(reel)]] || null, src: webpSrc(reel.names[frontIndex(reel)]) };
    });
    var growAt = WIN_FLASH / 2;
    flashRow(WIN_FLASH);
    sfx.win();
    later(growAt, function () {
      sfx.grow();
      reels.forEach(function (reel, i) {
        // on a slow connection, skip a reel whose image isn't loaded yet
        // rather than have it pop in late (it stays cached for next time)
        if (!imageReady[picks[i].src]) return;
        later(i * REVEAL_STAGGER, function () {
          showReveal(reel, picks[i]);
          glowWhile(reel, REVEAL_GROW);
        });
      });
    });
    later(growAt + REVEAL_GROW + 2 * REVEAL_STAGGER + REVEAL_HOLD, function () {
      flashRow(REVEAL_FLASH, "reveal-flash");
      later(REVEAL_FLASH / 2, function () {
        sfx.shrink();
        // from here the middle row keeps a gentle pulse until the next spin
        machine.classList.add("win-idle");
        reels.forEach(function (reel, i) {
          later(i * REVEAL_STAGGER, function () {
            glowWhile(reel, REVEAL_GROW);
            hideReveal(reel);
          });
        });
      });
    });
  }
  // a new spin cuts any running sequence short, snapping reveals away fast
  function cancelRevealSequence() {
    seqToken++;
    seqTimers.forEach(clearTimeout);
    seqTimers = [];
    machine.classList.remove("win-flash", "reveal-flash", "win-idle");
    machine.classList.add("reveal-quick");
    reels.forEach(function (reel) {
      hideReveal(reel);
      reel.revealEl.classList.remove("glowing");
      reel.pick = null;
    });
    setTimeout(function () { machine.classList.remove("reveal-quick"); }, 300);
  }

  function render(reel) {
    reel.drum.style.transform =
      "translateZ(" + (-reel.radius) + "px) rotateX(" + (-reel.angle) + "deg)";
  }

  function frontIndex(reel) {
    var k = Math.round(reel.angle / reel.step) % reel.n;
    return (k + reel.n) % reel.n;
  }
  function markFront(reel) {
    var k = frontIndex(reel);
    reel.faces.forEach(function (f, i) {
      var on = i === k;
      f.classList.toggle("front", on);
      f.tabIndex = on && !f.classList.contains("nolink") ? 0 : -1;
    });
  }
  function clearFront(reel) {
    reel.faces.forEach(function (f) { f.classList.remove("front"); f.tabIndex = -1; });
  }

  // --- spin loop
  var lastT = null, rafId = null;
  function tick(t) {
    if (lastT === null) lastT = t;
    var dt = Math.min(0.05, (t - lastT) / 1000);
    lastT = t;
    var active = false;
    reels.forEach(function (reel) {
      if (reel.state === "spinning") {
        if (t < reel.startAt) { active = true; return; }
        reel.speed = Math.min(MAX_SPEED, reel.speed + (MAX_SPEED / SPIN_UP) * dt);
        reel.angle += reel.speed * dt;
        active = true;
      } else if (reel.state === "stopping") {
        if (t < reel.stopAt) {
          reel.speed = Math.min(MAX_SPEED, reel.speed + (MAX_SPEED / SPIN_UP) * dt);
          reel.angle += reel.speed * dt;
        } else {
          if (reel.landFrom === undefined) beginLanding(reel, t);
          var p = Math.min(1, (t - reel.landStart) / reel.landDur);
          reel.angle = reel.landFrom + (reel.landTo - reel.landFrom) * easeOutBack(p);
          if (p >= 1) {
            reel.angle = reel.landTo % 360;
            reel.speed = 0;
            reel.state = "idle";
            reel.landFrom = undefined;
            reel.windowEl.classList.remove("spinning");
            markFront(reel);
            sfx.land(reels.indexOf(reel));
          }
        }
        active = true;
      }
      // a soft ratchet tick each time a new tile passes the middle
      var face = Math.floor(reel.angle / reel.step + 0.5);
      if (reel.lastFace !== undefined && face !== reel.lastFace && reel.state !== "idle") {
        sfx.tick(t, reels.indexOf(reel));
        countTile();
      }
      reel.lastFace = face;
      render(reel);
    });
    if (state !== "idle") countSpinTime(dt * 1000, t);
    if (active) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      lastT = null;
      allStopped();
    }
  }

  // land on the next face boundary a few faces ahead, with the ease's starting
  // slope matched to the reel's current speed so there's no visible jolt.
  function beginLanding(reel, t) {
    var speed = Math.max(reel.speed, 120);
    var coast = speed * 0.12;
    var target = Math.ceil((reel.angle + coast) / reel.step) * reel.step;
    reel.landFrom = reel.angle;
    reel.landTo = target;
    reel.landStart = t;
    reel.landDur = Math.max(220, EASE_SLOPE * (target - reel.angle) / speed * 1000);
    var k = Math.round(target / reel.step) % reel.n;
    pickFor(reel, (k + reel.n) % reel.n);
  }

  function ensureLoop() {
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  var state = "idle";   // idle | spinning | stopping
  function setButton(label, disabled) {
    button.setAttribute("aria-label", label);
    button.disabled = !!disabled;
    button.setAttribute("aria-pressed", label === "stop" ? "true" : "false");
  }

  // the button is the LKW logo: every press fades the next colour in on
  // top of the current one (same layering trick the bouncing logo uses,
  // so the background never shows through mid-fade).
  var logoImgs = Array.prototype.slice.call(button.querySelectorAll("img"));
  // the reels' neon glow follows the logo colour (lila, orange, blau, rot -
  // same order as the <img>s in the button).
  var GLOWS = ["#b15cff", "#ff8a1f", "#2f8cff", "#ff2b45"];
  var colorIndex = 0, zTop = 0;
  function nextColor() {
    if (!logoImgs.length) return;
    colorIndex = (colorIndex + 1) % logoImgs.length;
    logoImgs[colorIndex].style.zIndex = String(++zTop);
    logoImgs[colorIndex].classList.add("visible");
    document.documentElement.style.setProperty("--glow", GLOWS[colorIndex % GLOWS.length]);
  }

  function start() {
    if (state !== "idle") return;
    state = "spinning";
    var now = performance.now();
    reels.forEach(function (reel, i) {
      reel.state = "spinning";
      reel.startAt = now + i * START_STAGGER;
      reel.windowEl.classList.add("spinning");
      clearFront(reel);
      clearTag(reel);
    });
    thisSpinMs = 0;
    if (outer) outer.classList.add("is-busy");
    cancelRevealSequence();
    setButton("stop");
    sfx.start();
    machine.classList.add("is-spinning");
    ensureLoop();
    // in case nobody realises the logo stops the reels again
    autoStopTimer = setTimeout(function () {
      if (state === "spinning") { stop(); nextColor(); }
    }, AUTO_STOP);
  }

  var autoStopTimer = null;
  function stop() {
    if (state !== "spinning") return;
    clearTimeout(autoStopTimer);
    state = "stopping";
    var now = performance.now();
    reels.forEach(function (reel, i) {
      reel.state = "stopping";
      reel.stopAt = now + i * STOP_STAGGER;
    });
    setButton("stop", true);
    sfx.stop();
  }

  function allStopped() {
    state = "idle";
    setButton("start");
    machine.classList.remove("is-spinning");
    if (outer) outer.classList.remove("is-busy");
    reels.forEach(showTag);
    recordSpin();
    runRevealSequence();
  }

  // --- workspace readouts, from what actually happens on the page:
  // spins, how many of all project images have been revealed, how long
  // the current/last spin ran, total time spent spinning, and the reels'
  // distance - how many tiles have run past
  // the middle in total. they last for the visit (sessionStorage), so
  // leaving for a project page and coming back continues the count.
  var TOTAL_IMAGES = Object.keys(PROJECT_IMAGES).reduce(function (n, k) { return n + PROJECT_IMAGES[k].length; }, 0);
  var stats = { spins: 0, seen: [], spinMs: 0, tiles: 0 };
  var thisSpinMs = 0;
  try {
    var saved = JSON.parse(sessionStorage.getItem("lkw_slots_stats2") || "null");
    if (saved && typeof saved.spins === "number") stats = saved;
  } catch (e) {}
  function saveStats() {
    try { sessionStorage.setItem("lkw_slots_stats2", JSON.stringify(stats)); } catch (e) {}
  }
  var wsDistance = document.getElementById("wsDistance"), wsSpins = document.getElementById("wsSpins"),
      wsSeen = document.getElementById("wsSeen"), wsSpin = document.getElementById("wsSpin"),
      wsTime = document.getElementById("wsTime");
  function setText(el, text) {
    if (el && el.textContent !== text) el.textContent = text;
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function formatTime(ms) {
    var s = ms / 1000, m = Math.floor(s / 60);
    s -= m * 60;
    return pad2(m) + ":" + (s < 10 ? "0" : "") + s.toFixed(1);
  }
  // which project a reel landed on, as a short slug
  function landedName(reel) {
    var name = reel.names[frontIndex(reel)];
    var href = LINKS[name];
    return href ? href.replace(/\//g, "") : name.replace(/\.[^.]+$/, "").toLowerCase();
  }
  // reel tag: tile position on that reel + the landed project
  function showTag(reel) {
    reel.tagPosEl.textContent = pad2(frontIndex(reel) + 1) + "/" + pad2(reel.n);
    reel.tagNameEl.textContent = landedName(reel);
  }
  function clearTag(reel) {
    reel.tagPosEl.textContent = "--/" + pad2(reel.n);
    reel.tagNameEl.textContent = "";
  }
  function renderStats() {
    setText(wsDistance, "distance " + stats.tiles.toLocaleString("en") + " tiles");
    setText(wsSpins, "spins " + stats.spins);
    setText(wsSeen, "seen " + stats.seen.length + "/" + TOTAL_IMAGES);
    setText(wsSpin, "spin " + formatTime(thisSpinMs));
    setText(wsTime, "total " + formatTime(stats.spinMs));
  }
  function flashReadout(el) {
    if (!el) return;
    el.classList.add("hot");
    clearTimeout(el.hotTimer);
    el.hotTimer = setTimeout(function () { el.classList.remove("hot"); }, 1600);
  }
  // called from the spin loop: one tile past the middle, and frame time
  var lastRender = 0;
  function countTile() { stats.tiles++; }
  function countSpinTime(dtMs, t) {
    stats.spinMs += dtMs;
    thisSpinMs += dtMs;
    if (t - lastRender >= 100) { lastRender = t; renderStats(); }
  }
  function recordSpin() {
    stats.spins++;
    saveStats();
    renderStats();
  }
  // a revealed project image counts as seen (front page fallbacks don't)
  function markSeen(src) {
    if (src.indexOf("/images/frontpage/reveal/") !== 0 || stats.seen.indexOf(src) >= 0) return;
    stats.seen.push(src);
    saveStats();
    renderStats();
    flashReadout(wsSeen);
  }
  renderStats();

  button.addEventListener("click", function () {
    if (state === "idle") start();
    else if (state === "spinning") stop();
    else return;
    nextColor();
  });
  document.addEventListener("keydown", function (e) {
    if (e.code !== "Space" || e.target === button) return;
    e.preventDefault();
    button.click();
  });

  layout();
  reels.forEach(function (reel) { markFront(reel); showTag(reel); });
  window.addEventListener("resize", layout);
  window.addEventListener("orientationchange", layout);
})();
