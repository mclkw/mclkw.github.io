(function () {
  var IMAGE_DIR = "/images/frontpage/web/";
  var IMAGES = [
    // (images without a project page - Upcycling, Wirbelwind, Wirbelwind2,
    // airbrush - are left out for now)
    "aesthetics_in_scientific.png",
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
    "unknown_return06.png",
    "triptych.png", "triptych2.png", "triptych3.png",
    "last_seen.png", "last_seen2.png",
    "ghost.png", "ghost2.png"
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
    "unknown_return06.png": "/unknown-return-to-player/",
    "triptych.png": "/triptych/",
    "triptych2.png": "/triptych/",
    "triptych3.png": "/triptych/",
    "last_seen.png": "/last-seen-online/",
    "last_seen2.png": "/last-seen-online/",
    "ghost.png": "/giving-up-the-ghost/",
    "ghost2.png": "/giving-up-the-ghost/"
  };

  // every image of each project page, as smaller webp copies (max 1200px)
  // in /images/frontpage/reveal/<project>/, in the order the project page
  // shows them - so the first one listed is the page's first image. this is
  // what fills a reel once it lands on that project. if a project's images
  // change, these copies + this list need regenerating.
  var PROJECT_IMAGES = {
    "/giving-up-the-ghost/": ["01.webp", "02.webp", "03.webp", "04.webp", "05.webp", "06.webp", "07.webp", "08.webp", "09.webp", "10.webp", "11.webp", "12.webp", "13.webp", "14.webp", "15.webp", "16.webp", "17.webp"],
    "/last-seen-online/": ["01.webp", "02-poster.webp", "04.webp", "05.webp", "07.webp", "08.webp"],
    "/triptych/": ["00.webp", "01.webp", "02.webp", "04.webp", "06.webp", "07.webp"],
    "/2-half-stars/": ["stars_01.webp", "stars_02.webp", "stars_03.webp"],
    "/aesthetics-in-scientific-understanding/": ["BA.webp"],
    "/amateur-home-making/": ["eins01.webp", "vier02.webp", "drei03.webp", "zwei04.webp", "05.webp", "06.webp", "07.webp", "08.webp", "09.webp", "10.webp", "11.webp", "12.webp", "13.webp", "14.webp", "15.webp", "16.webp", "17.webp", "18.webp", "19.webp"],
    "/an-aesthetics/": ["sontag1.webp"],
    "/business-cards/": ["cards_01.webp", "cards_02.webp", "cards_03.webp", "cards_04.webp", "cards_05.webp", "cards_06.webp", "cards_07.webp", "cards_08.webp", "cards_09.webp", "cards_10.webp", "cards_11.webp", "cards_12.webp", "cards_13.webp", "cards_14.webp"],
    "/commoning-grief/": ["expired_01.webp", "well_02.webp", "03.webp", "HBD.webp", "bench.webp", "board.webp", "cans.webp", "cat.webp", "death_background.webp", "fallen.webp", "football.webp"],
    "/die-funzel/": ["funzel_01.webp", "funzel_02.webp", "funzel_03.webp", "funzel_04.webp", "funzel_05.webp"],
    "/epistemic-gamification/": ["01.webp", "02.webp", "03.webp"],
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

  // three reels side by side - or, on a phone held upright, one tall reel
  // with all the images (switches live when the phone is turned)
  var ONE_REEL_QUERY = window.matchMedia("(max-width: 640px) and (orientation: portrait)");
  var REEL_COUNT = ONE_REEL_QUERY.matches ? 1 : 3;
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

  // each project's year, as on its own page (shown in the reel tags)
  var PROJECT_YEARS = {
   "/2-half-stars/": "2023",
   "/aesthetics-in-scientific-understanding/": "2021",
   "/amateur-home-making/": "2026",
   "/an-aesthetics/": "2022",
   "/business-cards/": "2023",
   "/commoning-grief/": "2025",
   "/die-funzel/": "2017–2021",
   "/epistemic-gamification/": "2026",
   "/giving-up-the-ghost/": "2026",
   "/i-think-i-found-my-practice/": "2026",
   "/inflatable-carry-on/": "2026",
   "/last-seen-online/": "2026",
   "/live-from-earth/": "2021–22",
   "/masks-for-istanbul-ghetto-club/": "2025",
   "/one-day-all-dreams/": "2021",
   "/pigeon-oracle/": "2025",
   "/posthuman-fragments/": "2022",
   "/steel-on-canvas/": "2025",
   "/triptych/": "2026",
   "/unknown-return-to-player/": "2026"
  };
  // the reel tiles: small copies (max 640px - a tile shows at ~300px)
  function tileSrc(name) {
    return "/images/frontpage/tiles/" + name.replace(/\.png$/i, "").replace(/\.jpe?g$/i, "-jpg") + ".webp";
  }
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
    var ac = null, master = null, noiseBuf = null;
    var muted = false;
    try { muted = localStorage.getItem("lkw_sound") === "off"; } catch (e) {}

    // overall loudness: the visitor's volume setting (0..1, default 0.8,
    // set with the slider next to the speaker icon) times a base gain,
    // through a limiter so the louder mix never clips
    function volumeSetting() {
      var v = 0.8;
      try { var s = localStorage.getItem("lkw_volume"); if (s !== null) v = Math.max(0, Math.min(1, parseFloat(s))); } catch (e) {}
      return isNaN(v) ? 0.8 : v;
    }
    var BASE_GAIN = 1.6;
    window.addEventListener("lkw-volume", function (e) {
      if (master) master.gain.value = e.detail * BASE_GAIN;
    });
    // iphones mute web audio when the side switch is on silent; asking for
    // "playback" (safari 16.4+) makes it behave like normal media playback
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}

    function ensure() {
      if (muted) return null;
      if (!ac) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ac = new AC();
        master = ac.createGain();
        master.gain.value = volumeSetting() * BASE_GAIN;
        var limiter = ac.createDynamicsCompressor();
        limiter.threshold.value = -10;
        limiter.knee.value = 6;
        limiter.ratio.value = 12;
        limiter.attack.value = 0.002;
        limiter.release.value = 0.12;
        master.connect(limiter);
        limiter.connect(ac.destination);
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
    // one decaying sine partial - used for the bell of the win "ka-ching"
    function partial(freq, vol, len, delay) {
      var c = ensure(); if (!c) return;
      var t = c.currentTime + (delay || 0);
      var osc = c.createOscillator(), g = c.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      osc.connect(g); g.connect(master);
      osc.start(t); osc.stop(t + len + 0.05);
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
    // a run of n clicks, spaced `gap` seconds apart (with slight random
    // jitter in timing and colour, so it never sounds like a loop)
    function rattle(n, gap, vol, freq, delay) {
      var at = delay || 0;
      for (var i = 0; i < n; i++) {
        click(vol * (1 - i / (n * 2)), freq + (Math.random() - 0.5) * 400, 0.007 + Math.random() * 0.005, at);
        at += gap * (0.8 + Math.random() * 0.4);
      }
    }

    // --- the spinning reels: one stream of separate, clearly audible
    // "clack" clicks - like a ratchet or flapper on a spinning wheel - at
    // about 12 a second at full speed, slowing down audibly as the reels
    // slow, to a few a second just before they lock in. each clack has a
    // dry top and a little low body, varied slightly every time.
    var clackPhase = 0;
    function clack(vol) {
      click(vol, 1500 + Math.random() * 500, 0.012 + Math.random() * 0.006);
      noise({ from: 260 + Math.random() * 60, dur: 0.03, vol: vol * 0.8, filter: "lowpass" });
    }

    return {
      isMuted: function () { return muted; },
      setMuted: function (m) {
        muted = m;
        try { localStorage.setItem("lkw_sound", m ? "off" : "on"); } catch (e) {}
        if (m && ac) ac.suspend();
        else ensure();
      },
      // classic dry slot machine reel sounds: no tones, only clicks,
      // ratchet and the hard "ka-chunk" of a reel locking in.

      // lever pull: a few quick ratchet clicks, then the release clunk
      start: function () {
        rattle(4, 0.035, 0.1, 2400);
        noise({ from: 160, dur: 0.1, vol: 0.26, filter: "lowpass", delay: 0.14 });
        click(0.12, 1800, 0.012, 0.14);
      },
      // stop button: one short dry click
      stop: function () {
        click(0.12, 3000, 0.008);
      },
      // called every frame with the fastest moving reel's speed (0..1)
      // and the frame time: paces the clack stream
      spin: function (frac, dt) {
        if (muted || !(frac > 0.02)) { clackPhase = 0; return; }
        clackPhase += (3 + 9 * frac) * dt;     // 3 .. 12 clacks a second
        if (clackPhase >= 1) {
          clackPhase -= 1;
          clack(0.07 + 0.06 * frac);
        }
      },
      // a reel locking in: sharp click, then a dry low "chunk" right after
      land: function (i) {
        click(0.16, 2800, 0.008);
        noise({ from: 150 - i * 10, dur: 0.1, vol: 0.34, filter: "lowpass", delay: 0.022 });
        noise({ from: 480, dur: 0.05, vol: 0.07, q: 6, delay: 0.022 });
      },
      // win, once all reels have stopped: a faint classic slot win bell -
      // a small, high bell rung fast by a clapper ("drrrring"), fading out
      // over a bit under a second, with a sparkle of tiny random pings
      // above it (random pitches, so never a melody). pitch and timing
      // vary slightly on every spin.
      win: function () {
        click(0.035, 1900, 0.008);
        var base = 2500 + Math.random() * 400;
        var hits = 16, gap = 0.043 + Math.random() * 0.008;
        for (var k = 0; k < hits; k++) {
          var fade = Math.pow(1 - k / hits, 1.4);
          var when = 0.04 + k * gap + Math.random() * 0.006;
          partial(base, 0.011 * fade, 0.22, when);
          partial(base * 2.76, 0.004 * fade, 0.12, when);
        }
        for (var i = 0; i < 9; i++) {
          partial(3200 + Math.random() * 3200, 0.004 + Math.random() * 0.003, 0.14, 0.06 + Math.random() * 0.75);
        }
      },
      // the reveal grows / shrinks silently - the reels do the talking
      grow: function () {},
      shrink: function () {}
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
  // roughly equal share - a fresh deal on every page load (and whenever
  // the layout switches between one reel and three).
  var reels = [];
  function buildReels() {
  var deck = shuffle(IMAGES.slice());
  reels = [];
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
      // the tiles visible at the start (front + its neighbours) load first
      var k = Math.round(reel.angle / reel.step) % reel.n, dist = Math.min(Math.abs(i - k), reel.n - Math.abs(i - k));
      if (dist <= 1) img.setAttribute("fetchpriority", "high");
      img.decoding = "async";
      img.draggable = false;
      // fade in once loaded, instead of popping in
      img.addEventListener("load", function () { img.classList.add("loaded"); });
      img.src = tileSrc(name);
      img.alt = name.replace(/\.[^.]+$/, "");
      if (img.complete && img.naturalWidth) img.classList.add("loaded");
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
    reel.tagEl.innerHTML = "<span>reel" + (reels.indexOf(reel) + 1) + "</span><b></b><em></em>";
    reel.tagPosEl = reel.tagEl.querySelector("em");
    reel.tagNameEl = reel.tagEl.querySelector("b");
    reel.windowEl.appendChild(reel.tagEl);

    machine.insertBefore(reel.windowEl, outlines);
  });
  }
  function removeReels() {
    reels.forEach(function (reel) {
      reel.windowEl.remove();
      reel.tagEl.remove();   // (on phones it lives in the cabinet frame)
    });
  }
  buildReels();

  // --- reel shapes: a rounded rectangle, and on the middle reel a curved
  // notch in the bottom edge that hugs the oval logo button sitting half
  // over it. the same path clips the window and draws its glowing outline.
  // the fillet joining a horizontal edge (at height by) to the round end
  // of a capsule notch (circle radius b centred at (ex, by)), on the
  // outside: fx = where it leaves the edge, (tx, ty) = where it meets the
  // circle. dir +1 for the right end, -1 for the left
  function capsuleCorner(ex, by, b, f, dir) {
    if (!f) return { fx: ex + dir * b, tx: ex + dir * b, ty: by };
    var fx = ex + dir * Math.sqrt((b + f) * (b + f) - f * f);
    return { fx: fx, tx: ex + (fx - ex) * b / (b + f), ty: by - f * b / (b + f) };
  }
  // a name blob's chrome, top to bottom (y = the ring's outer edge, th =
  // the blob's height above it): a polished dome - dark rim, a sharp
  // highlight, softer metal where the name is stamped - and then, where it
  // lies over the ring, exactly the ring's own stripes (light, dark valley,
  // grey, white shine...), so the ring runs on through it without a seam
  function blobGradient(id, y, th, bez) {
    var old = document.getElementById(id);
    if (old) old.remove();
    var bwT = bez + 2.5, yt = y - th, yb = y + bwT + 3, yc = y + bwT / 2;
    var gr = svgEl("linearGradient", { id: id, gradientUnits: "userSpaceOnUse", x1: 0, y1: yt, x2: 0, y2: yb }, defs);
    function at(Y) { return Math.max(0, Math.min(1, (Y - yt) / (yb - yt))); }
    // (darker than they look: the lighting filter lifts broad flat areas)
    var stops = [
      [yt, "#2a2c31"], [yt + th * 0.08, "#ffffff"], [yt + th * 0.2, "#c4c7cc"],
      [yt + th * 0.5, "#878a91"], [yt + th * 0.7, "#9ea1a8"], [yt + th * 0.8, "#34363c"],
      [yt + th * 0.92, "#8a8d94"], [y, "#b3b6bc"]
    ];
    // the ring's stripes, hard-edged like its strokes (outside in, mirrored)
    var bands = [[0.5, "#c8cbd1"], [0.4, "#e6e8ec"], [0.28, "#3a3c42"], [0.18, "#9a9da4"], [0.075, "#ffffff"]];
    var prev = "#b3b6bc";
    bands.forEach(function (bd) {
      stops.push([yc - bd[0] * bez, prev], [yc - bd[0] * bez, bd[1]]);
      prev = bd[1];
    });
    for (var k = bands.length - 1; k >= 0; k--) {
      var col = k > 0 ? bands[k - 1][1] : "#c8cbd1";
      stops.push([yc + bands[k][0] * bez, bands[k][1]], [yc + bands[k][0] * bez, col]);
    }
    stops.push([yb, "#c8cbd1"]);
    stops.forEach(function (st) {
      svgEl("stop", { offset: at(st[0]).toFixed(4), "stop-color": st[1] }, gr);
    });
    return id;
  }
  // the blob's body (above the ring), top to bottom: the rim, a sharp
  // highlight, calm light chrome where the name is stamped, a thin dark
  // reflection band, and light again where it meets the ring's lit top
  function blobBodyGradient(id, y, th) {
    var old = document.getElementById(id);
    if (old) old.remove();
    var gr = svgEl("linearGradient", { id: id, gradientUnits: "userSpaceOnUse", x1: 0, y1: y - th, x2: 0, y2: y }, defs);
    // the middle, where the name is stamped, is an even light metal so the
    // dark lettering reads clearly; the shine stays at the rim and the edge
    [[0, "#9a9da4"], [0.07, "#ffffff"], [0.16, "#eceef1"], [0.26, "#dcdfe3"], [0.74, "#d2d5da"],
     [0.86, "#a3a6ad"], [0.93, "#55585f"], [1, "#e6e8eb"]].forEach(function (st) {
      svgEl("stop", { offset: st[0], "stop-color": st[1] }, gr);
    });
    return id;
  }
  // the outline of a display's name blob, running right to left along the
  // ring's outer edge (y): it swells up out of the ring through wide concave
  // fillets into a rounded mass. t = { w: width, h: height above y, f: fillet }
  function tabRL(cx, y, t) {
    var xR = cx + t.w / 2, xL = cx - t.w / 2, f = t.f, rc = t.rc || t.h / 2, top = y - t.h;
    return " H" + (xR + f) +
      " A" + f + "," + f + " 0 0 1 " + xR + "," + (y - f) +
      " V" + (top + rc) +
      " A" + rc + "," + rc + " 0 0 0 " + (xR - rc) + "," + top +
      " H" + (xL + rc) +
      " A" + rc + "," + rc + " 0 0 0 " + xL + "," + (top + rc) +
      " V" + (y - f) +
      " A" + f + "," + f + " 0 0 1 " + (xL - f) + "," + y;
  }
  // the blob as a filled area, reaching down over the ring's top (and under
  // the display, which covers its lower edge)
  function tabFill(cx, y, t, below) {
    return "M" + (cx + t.w / 2 + t.f) + "," + (y + below) + " V" + y + tabRL(cx, y, t) +
      " V" + (y + below) + " Z";
  }
  // just the blob's contour above the ring (for its dark edge line)
  function tabEdge(cx, y, t) {
    return "M" + (cx + t.w / 2 + t.f + 1) + "," + y + tabRL(cx, y, t) + " H" + (cx - t.w / 2 - t.f - 1);
  }
  function reelPath(x, y, w, h, r, notch, topCaps) {
    var d = "M" + (x + r) + "," + y;
    // capsule-shaped dips in the top edge (phone displays), left to right
    (topCaps || []).forEach(function (c) {
      var cxc = x + c.cx;
      d += " H" + (cxc - c.a) +
        " A" + c.b + "," + c.b + " 0 0 0 " + (cxc - c.a + c.b) + "," + (y + c.b) +
        " H" + (cxc + c.a - c.b) +
        " A" + c.b + "," + c.b + " 0 0 0 " + (cxc + c.a) + "," + y;
    });
    d += " H" + (x + w - r) + " A" + r + "," + r + " 0 0 1 " + (x + w) + "," + (y + r) +
      " V" + (y + h - r) + " A" + r + "," + r + " 0 0 1 " + (x + w - r) + "," + (y + h);
    if (notch && notch.capsule) {
      // a capsule: straight top, round ends - the display's own shape. the
      // bottom edge flows into it through a small fillet on each side
      // instead of meeting it at a sharp corner
      var cxn = x + w / 2, by = y + h, a = notch.rx, b = notch.ry, f = notch.f || 0;
      var cr = capsuleCorner(cxn + a - b, by, b, f, 1), cl = capsuleCorner(cxn - a + b, by, b, f, -1);
      d += " H" + cr.fx +
        " A" + f + "," + f + " 0 0 1 " + cr.tx + "," + cr.ty +
        " A" + b + "," + b + " 0 0 0 " + (cxn + a - b) + "," + (by - b) +
        " H" + (cxn - a + b) +
        " A" + b + "," + b + " 0 0 0 " + cl.tx + "," + cl.ty +
        " A" + f + "," + f + " 0 0 1 " + cl.fx + "," + by;
    } else if (notch) {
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
    var midW = (machine.clientWidth - (REEL_COUNT - 1) * gap) / REEL_COUNT;
    // big, but never wider than most of the middle reel (narrow screens)
    btnW = Math.min(Math.max(176, Math.min(30 * vmin, 360)), midW * 0.82);
    btnH = btnW * LOGO_ASPECT;
    button.style.width = btnW + "px";
    button.style.height = btnH + "px";
    if (outer) {
      // room below for the badge and the cabinet chin, above for the visor
      var cs = chromeSizes();
      outer.style.paddingBottom = (btnH * 0.62 + cs.p + cs.rim + 2 * vmin + 12) + "px";
      outer.style.paddingTop = (2 * vmin + 28 + Math.max(cs.p, frameTop()) + cs.crestH + cs.rim) + "px";
      // and at the sides for the frame and its bulging flanks
      var side = Math.max(4 * vmin, cs.p + cs.rim + 6) + "px";
      outer.style.paddingLeft = side;
      outer.style.paddingRight = side;
    }
  }

  // --- chrome: instead of glowing outlines, each reel window gets a
  // raised chrome bezel (dark edge, chrome band, highlight), and the whole
  // machine sits in a chrome cabinet like the front of a decorated truck:
  // an arched visor on top, gently bulging flanks, and a rounded chin
  // under the LKW badge.
  function svgEl(tag, attrs, parent) {
    var el = document.createElementNS(SVG_NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  // a solid liquid-chrome tube along one path, built like the ring of the
  // LKW badge: stacked strokes give its cross-section (dark edge, bright
  // chrome, a dark valley, a sharp highlight), and a lighting filter
  // (chromeFilter) turns the band into a raised, polished 3d surface
  // rings across the tube, outside in - modelled on the badge's chrome
  var CHROME_RINGS = [
    [1.0, "chrome-edge", 2.5],   // dark outer edge (+2.5px)
    [1.0, "chrome-band", 0],     // chrome base, with reflections along it
    [0.8, "chrome-light", 0],    // bright
    [0.56, "chrome-valley", 0],  // the dark band
    [0.36, "chrome-mid", 0],     // mid grey
    [0.15, "chrome-shine", 0]    // sharp white highlight
  ];
  function chromeStroke(group, d, width) {
    CHROME_RINGS.forEach(function (ring) {
      svgEl("path", { d: d, class: ring[1], "stroke-width": Math.max(1, width * ring[0] + ring[2]) }, group);
    });
  }
  // the 3d lighting, sized to the tube thickness: the band's shape is
  // blurred into a rounded "height map", lit from the top left; the
  // diffuse light shades it, the specular light adds the wet highlights
  function chromeFilter(id, width) {
    var old = document.getElementById(id);
    if (old) old.remove();
    // drawn over a fixed area around the whole machine - a box relative to
    // each shape would be zero-high for perfectly straight lines and hide them
    var W = machine.clientWidth, H = machine.clientHeight, m = 160;
    var f = svgEl("filter", { id: id, filterUnits: "userSpaceOnUse", x: -m, y: -m, width: W + 2 * m, height: H + 2 * m + btnH, "color-interpolation-filters": "sRGB" }, defs);
    svgEl("feGaussianBlur", { in: "SourceAlpha", stdDeviation: (width * 0.28).toFixed(2), result: "bump" }, f);
    var dif = svgEl("feDiffuseLighting", { in: "bump", surfaceScale: (width * 0.35).toFixed(2), diffuseConstant: "1.15", "lighting-color": "#ffffff", result: "shade" }, f);
    svgEl("feDistantLight", { azimuth: "225", elevation: "48" }, dif);
    var spec = svgEl("feSpecularLighting", { in: "bump", surfaceScale: (width * 0.35).toFixed(2), specularConstant: "1.25", specularExponent: "26", "lighting-color": "#ffffff", result: "spec" }, f);
    svgEl("feDistantLight", { azimuth: "225", elevation: "52" }, spec);
    svgEl("feComposite", { in: "spec", in2: "SourceAlpha", operator: "in", result: "specIn" }, f);
    // chrome colours x diffuse shading, then add the highlights
    svgEl("feComposite", { in: "SourceGraphic", in2: "shade", operator: "arithmetic", k1: "1.05", k2: "0.15", k3: "0", k4: "0", result: "lit" }, f);
    svgEl("feComposite", { in: "lit", in2: "specIn", operator: "arithmetic", k1: "0", k2: "1", k3: "0.85", k4: "0" }, f);
    return "url(#" + id + ")";
  }
  var cabinetSvg = svgEl("svg", { class: "cabinet", "aria-hidden": "true" });
  machine.insertBefore(cabinetSvg, machine.firstChild);
  var defs = svgEl("defs", {}, cabinetSvg);
  // polished chrome: bright and dark bands, like a curved reflection
  var g1 = svgEl("linearGradient", { id: "chromeGrad", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  [[0, "#f6f6f8"], [0.1, "#9a9da5"], [0.24, "#ffffff"], [0.4, "#55585f"], [0.5, "#1f2024"],
   [0.64, "#c8cbd1"], [0.82, "#8b8e96"], [1, "#f3f3f5"]].forEach(function (st) {
    svgEl("stop", { offset: st[0], "stop-color": st[1] }, g1);
  });
  // the name blobs' chrome: reflection bands like the ring's, kept darker
  // since the lighting filter brightens broad flat areas a lot
  var g3 = svgEl("linearGradient", { id: "chromeTab", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  [[0, "#d4d6db"], [0.16, "#eceef0"], [0.4, "#8d9097"], [0.58, "#5a5d64"], [0.76, "#b3b6bc"], [1, "#9a9da4"]].forEach(function (st) {
    svgEl("stop", { offset: st[0], "stop-color": st[1] }, g3);
  });
  // fades the ring out across a blob: shown at its feet, gone in between
  var g4 = svgEl("linearGradient", { id: "blobFade", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  [[0, "#fff"], [0.06, "#fff"], [0.3, "#000"], [0.7, "#000"], [0.94, "#fff"], [1, "#fff"]].forEach(function (st) {
    svgEl("stop", { offset: st[0], "stop-color": st[1] }, g4);
  });
  var g2 = svgEl("linearGradient", { id: "cabinetBody", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
  svgEl("stop", { offset: 0, style: "stop-color: var(--cabinet-top)" }, g2);
  svgEl("stop", { offset: 1, style: "stop-color: var(--cabinet-bottom)" }, g2);
  var cabinetGroup = svgEl("g", {}, cabinetSvg);

  function chromeSizes() {
    var vmin = Math.min(window.innerWidth, window.innerHeight) / 100;
    var p = Math.max(14, Math.min(30, vmin * 2.8));          // frame around the reels
    return {
      vmin: vmin,
      bezel: Math.max(7, Math.min(13, vmin * 1.15)),          // reel bezel thickness
      p: p,
      rim: Math.max(12, Math.min(26, vmin * 2.3)),            // cabinet rim thickness
      crestH: Math.max(8, p * 0.75)                           // height of the visor arch
    };
  }
  // the dark band between the outer frame and the reel frames' tops, where
  // each reel's path bar (/reel1/project/year) sits: its gap below the outer
  // frame and its height (on phones, above the displays instead)
  var LABEL_GAP = 6, LABEL_BAND = 30;
  // reel top edge -> centre of the outer frame's top
  function frameTop() {
    var mp = mobilePlates();
    if (mp) return mp.top;
    var cs = chromeSizes();
    return (cs.bezel + 2.5) / 2 + LABEL_GAP + LABEL_BAND + (cs.rim + 2.5) / 2;
  }
  var plateGeom = { show: false };
  // depth of the cabinet below the reels (reel bottom edge -> centre of
  // the outer rim): room for the badge's lower half
  function cabinetDepth(rim) { return btnH * 0.5 + rim * 0.3; }
  // phone held upright (one reel): there's no room beside the badge, so the
  // two displays sit on the reel's top edge instead, left and right - the
  // mirror image of the badge at the bottom: half over the edge, the reel
  // bezel bending down around them, their frames closing above, an even
  // gap from the cabinet's outer rim. (xs: centres as fractions of the
  // reel width; top: how far the cabinet's top edge sits above the reel)
  function mobilePlates() {
    if (REEL_COUNT !== 1) return null;
    var cs = chromeSizes();
    var ph = Math.max(22, Math.min(btnH * 0.28, 32)), pw = ph * 4.3;
    var dpad = Math.max(3, cs.bezel * 0.35) + (cs.bezel + 2.5) / 2;
    var bw = cs.bezel + 2.5, g = Math.max(7, cs.bezel * 0.8);
    var b = ph / 2 + dpad, a = pw / 2 + dpad;
    // (their name blobs hang below them, into the reel)
    // above them, under the outer frame's top edge, a band for the reel
    // label (/reel1/project/year)
    var th = plateTagH(2 * (b - bw / 2) + 1), band = 34;
    return { ph: ph, pw: pw, a: a, b: b, xs: [0.26, 0.74], th: th, g: g, band: band,
             top: b + bw / 2 + g + band + (cs.rim + 2.5) / 2 };
  }

  var mergedSlats = null;                 // lower halves of the display rings
  function shapeReels() {
    var cs = chromeSizes();
    var r = 10;
    var pad = Math.max(6, btnW * 0.045);
    var bezel = cs.bezel;
    var bezelFilter = chromeFilter("chromeBezel", bezel);
    while (outlines && outlines.firstChild) outlines.removeChild(outlines.firstChild);
    // the displays: centred on the bottom edge of the left and right
    // reels, half over it like the badge on the middle one. only with
    // three reels wide enough to hold them (not on a phone held upright)
    // the frame around it is a full capsule ring (centre line: the
    // display's edge + a small even gap + half the bezel)
    var dpad = Math.max(3, bezel * 0.35) + (bezel + 2.5) / 2;
    var ph = Math.max(22, Math.min(btnH * 0.3, 44));
    var pw = ph * 3.6;
    var sideW = REEL_COUNT === 3 ? reels[0].windowEl.offsetWidth : 0;
    plateGeom = {
      show: REEL_COUNT === 3 && sideW > pw + 2 * dpad + 2 * r + 16,
      h: ph, w: pw, a: pw / 2 + dpad, b: ph / 2 + dpad
    };
    drawCabinet(cs);
    reels.forEach(function (reel, i) {
      var w = reel.windowEl.offsetWidth, h = reel.windowEl.offsetHeight;
      var notch = null;
      if (i === Math.floor(REEL_COUNT / 2)) {
        notch = {
          rx: Math.min(btnW / 2 + pad, w / 2 - r - 1),
          ry: btnH / 2 + pad
        };
      } else if (plateGeom.show) {
        notch = { rx: plateGeom.a, ry: plateGeom.b, capsule: true, tab: plateTab(plateGeom.a, plateGeom.b) };
      }
      var mpR = mobilePlates();
      var topCaps = mpR ? mpR.xs.map(function (f) { return { cx: w * f, a: mpR.a, b: mpR.b }; }) : null;
      reel.windowEl.style.clipPath = 'path("' + reelPath(0, 0, w, h, r, notch, topCaps) + '")';
      // the reel label sits in the cabinet, in the dark band between the
      // outer frame and the reel's frame (on phones: above the displays),
      // as a fixed path bar as wide as the reel (less a margin), anchored
      // left - the path grows to the right inside it
      if (reel.tagEl.parentNode !== machine) machine.appendChild(reel.tagEl);
      reel.tagEl.classList.add("in-frame");
      var rx = reel.windowEl.offsetLeft, ry = reel.windowEl.offsetTop;
      var ringTop = ry - (mpR ? mpR.b : 0) - (bezel + 2.5) / 2;
      var bandH = mpR ? mpR.g + mpR.band : LABEL_GAP + LABEL_BAND;
      var inset = 6;
      reel.tagEl.style.left = (rx + inset) + "px";
      reel.tagEl.style.width = (w - 2 * inset) + "px";
      reel.tagEl.style.top = (ringTop - bandH / 2) + "px";
      if (outlines) {
        var g = svgEl("g", { filter: bezelFilter }, outlines);
        var ox = reel.windowEl.offsetLeft, oy = reel.windowEl.offsetTop;
        var dAll = reelPath(ox, oy, w, h, r, notch, topCaps);
        var bwT = bezel + 2.5;
        // the name blobs: solid chrome swelling out of the rings' tops
        // (drawn on the ring's outer edge line, covering the ring there)
        var blobs = [];
        // flip: mirrored about that line (a blob hanging below a ring)
        function addBlob(cx, y, t, flip) {
          blobs.push({ flip: flip, fill: tabFill(cx, y, t, bwT + 3), edge: tabEdge(cx, y, t),
                       x0: cx - t.w / 2 - t.f, x1: cx + t.w / 2 + t.f, y: y,
                       grad: blobGradient("blobGrad" + i + "_" + blobs.length, y, t.h, bezel),
                       body: tabFill(cx, y, t, 0.6),
                       bodyGrad: blobBodyGradient("blobBody" + i + "_" + blobs.length, y, t.h) });
        }
        if (notch && notch.tab) addBlob(ox + w / 2, oy + h - notch.ry - bwT / 2, notch.tab);
        // the top displays' frames close above the edge, as one shape; on
        // these the name blob hangs from the ring's bottom, into the reel
        (topCaps || []).forEach(function (c) {
          var cxc = ox + c.cx;
          addBlob(cxc, oy + c.b - bwT / 2, plateTab(c.a, c.b), oy + c.b);
          dAll += " M" + (cxc + c.a) + "," + oy +
            " A" + c.b + "," + c.b + " 0 0 0 " + (cxc + c.a - c.b) + "," + (oy - c.b) +
            " H" + (cxc - c.a + c.b) +
            " A" + c.b + "," + c.b + " 0 0 0 " + (cxc - c.a) + "," + oy;
        });
        // the blobs' chrome first, with its dark outline continuing the
        // ring's dark edge...
        function blobLayer(bl, parent) {
          return bl.flip == null ? parent :
            svgEl("g", { transform: "translate(0," + (2 * bl.flip) + ") scale(1,-1)" }, parent);
        }
        blobs.forEach(function (bl) {
          var p = blobLayer(bl, g);
          svgEl("path", { d: bl.fill, class: "chrome-tab", style: "fill: url(#" + bl.grad + ")" }, p);
          svgEl("path", { d: bl.edge, class: "chrome-blob-edge" }, p);
        });
        // ...then the ring over them, its stripes fading out softly where
        // they run into a blob (a mask), so one melts into the other; all
        // under one lighting filter, lit as one cast surface
        var ringG = g;
        if (blobs.length) {
          var mid = "blobMask" + i, oldM = document.getElementById(mid);
          if (oldM) oldM.remove();
          var W = machine.clientWidth, H = machine.clientHeight, mm = 200;
          var mk = svgEl("mask", { id: mid, maskUnits: "userSpaceOnUse", x: -mm, y: -mm, width: W + 2 * mm, height: H + 2 * mm }, defs);
          svgEl("rect", { x: -mm, y: -mm, width: W + 2 * mm, height: H + 2 * mm, fill: "#fff" }, mk);
          blobs.forEach(function (bl) {
            svgEl("rect", { x: bl.x0, y: bl.y - 2, width: bl.x1 - bl.x0, height: bwT + 5, fill: "url(#blobFade)" }, mk);
          });
          ringG = svgEl("g", { mask: "url(#" + mid + ")" }, g);
        }
        if (notch && notch.capsule) {
          // the display ring's lower half is part of the same chrome shape
          if (mergedSlats) dAll += i === 0 ? mergedSlats.left : mergedSlats.right;
        }
        // all of it as one shape: the chrome layers run straight through
        // the joints, so it reads as one cast piece
        chromeStroke(ringG, dAll, bezel);
        // the blobs' bodies above the ring once more, unlit and on top: the
        // lighting lifts broad flat areas almost to white, so the polished
        // bands (and the shine along the rim) are painted here in their
        // real contrast
        if (blobs.length) {
          var bodyG = svgEl("g", {}, outlines);
          blobs.forEach(function (bl) {
            var p = blobLayer(bl, bodyG);
            svgEl("path", { d: bl.body, style: "fill: url(#" + bl.bodyGrad + ")" }, p);
            svgEl("path", { d: bl.edge, class: "chrome-blob-rim" }, p);
          });
        }
      }
    });
  }

  // the two displays (total spins / seen), set into the side reels' frames
  var platesEls = [document.getElementById("plateSpins"), document.getElementById("plateSeen")];
  // the display's coloured area reaches right up to the chrome frame's inner
  // edge (like the badge): frame half-size (a, b) minus half the frame line
  function placePlateInFrame(el, show, x, y, a, b) {
    var bw = chromeSizes().bezel + 2.5;
    var h = 2 * (b - bw / 2) + 1;
    if (el) {
      el.style.setProperty("--ring-w", bw + "px");
      el.style.setProperty("--tag-h", plateTagH(h) + "px");
      el.style.setProperty("--tag-box", plateTagH(h) + "px");
      el.classList.toggle("tag-below", REEL_COUNT === 1);
    }
    placePlate(el, show, x, y, 2 * (a - bw / 2) + 1, h);
  }
  // the chrome name blob ("spins" / "seen") swelling out of the top of
  // each display's ring: its height above the ring
  function plateTagH(fieldH) { return Math.round(Math.max(17, fieldH * 0.5)); }
  // the blob for a display ring of half-size (a, b): as wide as the longer
  // name needs (measured), its feet never past the ring's straight top
  function plateTab(a, b) {
    var bw = chromeSizes().bezel + 2.5;
    var th = plateTagH(2 * (b - bw / 2) + 1);
    // wide concave joins and a round top: one continuous s-curve each side
    var f = Math.max(5, th * 0.55), rc = th - f;
    var textW = 0;
    platesEls.forEach(function (el) {
      var t = el && el.querySelector(".plate-tag");
      if (t && !el.classList.contains("hidden")) textW = Math.max(textW, t.scrollWidth);
    });
    if (!textW) textW = th * 2.4;
    var w = Math.min(textW + th * 1.1, 2 * (a - b - f) - 2);
    return { w: w, h: th, f: f, rc: rc };
  }
  function placePlate(el, show, x, y, w, h) {
    if (!el) return;
    el.classList.toggle("hidden", !show);
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.width = w + "px";
    el.style.setProperty("--plate-h", h + "px");
    fitPlates();
  }
  // the lettering stays inside the coloured displays: measured at full size,
  // then scaled down if it would run into the rounded ends - both displays
  // by the same amount, so their lettering is always the same size
  function fitPlates() {
    var els = [document.getElementById("plateSpins"), document.getElementById("plateSeen")];
    var fit = 1;
    els.forEach(function (el) {
      if (el) el.style.setProperty("--plate-fit", "1");
    });
    els.forEach(function (el) {
      if (!el || el.classList.contains("hidden") || !el.firstElementChild) return;
      var inner = el.firstElementChild;
      var h = el.offsetHeight, avail = el.offsetWidth - h * 0.6;
      var fs = parseFloat(getComputedStyle(inner).fontSize) || 0;
      var need = fs * 0.3 * Math.max(0, inner.children.length - 1);   // gaps
      for (var i = 0; i < inner.children.length; i++) need += inner.children[i].offsetWidth;
      need *= 1.06;   // italic lettering leans out past its box a little
      if (need > avail && need > 0) fit = Math.min(fit, avail / need);
    });
    els.forEach(function (el) {
      if (el) el.style.setProperty("--plate-fit", fit.toFixed(3));
    });
  }


  function drawCabinet(cs) {
    while (cabinetGroup.firstChild) cabinetGroup.removeChild(cabinetGroup.firstChild);
    var W = machine.clientWidth, H = machine.clientHeight;
    // safari clips what lies outside an svg's own box when the svg has a
    // css filter (the cabinet's shadow) - so the cabinet svg is made larger
    // than the reels by a margin on every side, and its drawing shifted back
    var M = 240;
    cabinetSvg.style.left = -M + "px";
    cabinetSvg.style.top = -M + "px";
    cabinetSvg.style.right = "auto";
    cabinetSvg.style.bottom = "auto";
    cabinetSvg.style.width = (W + 2 * M) + "px";
    cabinetSvg.style.height = (H + 2 * M) + "px";
    cabinetGroup.setAttribute("transform", "translate(" + M + "," + M + ")");
    var p = cs.p, rim = cs.rim, bezel = cs.bezel;
    var R = p + 14;                                           // corner radius
    var X0 = -p, X1 = W + p, Y0 = -Math.max(p, frameTop());
    var Y1 = H + cabinetDepth(rim);                           // bottom edge, under the side reels
    var cx = W / 2;
    var crestW = Math.min(W * 0.34, 520), crestH = cs.crestH, k = crestH * 1.6;
    var chinW = btnW + 2 * p, chinH = btnH * 0.12 + p * 0.9, kc = p * 1.2;
    var bulge = Math.max(3, p * 0.35);
    var d =
      "M" + (X0 + R) + "," + Y0 +
      // visor: a raised arch across the middle of the top edge
      " H" + (cx - crestW / 2 - k) +
      " C" + (cx - crestW / 2) + "," + Y0 + " " + (cx - crestW / 2) + "," + (Y0 - crestH) + " " + (cx - crestW / 2 + k) + "," + (Y0 - crestH) +
      " H" + (cx + crestW / 2 - k) +
      " C" + (cx + crestW / 2) + "," + (Y0 - crestH) + " " + (cx + crestW / 2) + "," + Y0 + " " + (cx + crestW / 2 + k) + "," + Y0 +
      " H" + (X1 - R) +
      " Q" + X1 + "," + Y0 + " " + X1 + "," + (Y0 + R) +
      // flanks bulge out a little
      " Q" + (X1 + bulge) + "," + ((Y0 + Y1) / 2) + " " + X1 + "," + (Y1 - R) +
      " Q" + X1 + "," + Y1 + " " + (X1 - R) + "," + Y1 +
      // chin: a rounded dip under the badge
      " H" + (cx + chinW / 2 + kc) +
      " C" + (cx + chinW / 2) + "," + Y1 + " " + (cx + chinW / 2) + "," + (Y1 + chinH) + " " + (cx + chinW / 2 - kc) + "," + (Y1 + chinH) +
      " H" + (cx - chinW / 2 + kc) +
      " C" + (cx - chinW / 2) + "," + (Y1 + chinH) + " " + (cx - chinW / 2) + "," + Y1 + " " + (cx - chinW / 2 - kc) + "," + Y1 +
      " H" + (X0 + R) +
      " Q" + X0 + "," + Y1 + " " + X0 + "," + (Y1 - R) +
      " Q" + (X0 - bulge) + "," + ((Y0 + Y1) / 2) + " " + X0 + "," + (Y0 + R) +
      " Q" + X0 + "," + Y0 + " " + (X0 + R) + "," + Y0 + " Z";
    svgEl("path", { d: d, class: "cabinet-body" }, cabinetGroup);
    // the displays sit on the side reels' bottom edge (see shapeReels).
    // the lower half of each display's capsule frame closes it underneath;
    // it's drawn as one shape with that reel's bezel (mergedSlats)
    var show = plateGeom.show;
    var pxL = show ? reels[0].windowEl.offsetLeft + reels[0].windowEl.offsetWidth / 2 : 0;
    var pxR = show ? reels[2].windowEl.offsetLeft + reels[2].windowEl.offsetWidth / 2 : 0;
    placePlateInFrame(platesEls[0], show, pxL, H, plateGeom.a, plateGeom.b);
    placePlateInFrame(platesEls[1], show, pxR, H, plateGeom.a, plateGeom.b);
    // phone held upright: displays on the reel's top edge, left and right
    var mp = mobilePlates();
    if (mp) {
      var rw = reels[0].windowEl, rx0 = rw.offsetLeft, ry0 = rw.offsetTop, rww = rw.offsetWidth;
      placePlateInFrame(platesEls[0], true, rx0 + rww * mp.xs[0], ry0, mp.a, mp.b);
      placePlateInFrame(platesEls[1], true, rx0 + rww * mp.xs[1], ry0, mp.a, mp.b);
    }
    mergedSlats = null;
    if (show) {
      var lower = function (px) {
        var qa = plateGeom.a, qb = plateGeom.b;
        return " M" + (px - qa) + "," + H +
          " A" + qb + "," + qb + " 0 0 0 " + (px - qa + qb) + "," + (H + qb) +
          " H" + (px + qa - qb) +
          " A" + qb + "," + qb + " 0 0 0 " + (px + qa) + "," + H;
      };
      mergedSlats = { left: lower(pxL), right: lower(pxR) };
    }
    // the chrome rim around the whole cabinet
    var rimGroup = svgEl("g", { filter: chromeFilter("chromeRim", rim) }, cabinetGroup);
    chromeStroke(rimGroup, d, rim);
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
    // half the drum - cap them (a phone's single reel may be taller, so the
    // machine fills the screen)
    machine.style.maxHeight = "";
    var faceW = reels[0].windowEl.clientWidth;
    var cap = REEL_COUNT === 1 ? 3.6 : 2.6;
    if (reels[0].windowEl.clientHeight > faceW * cap) {
      machine.style.maxHeight = (faceW * cap) + "px";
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
    alignGrid();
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
    // prefer images this visitor hasn't seen yet, so every spin can show
    // something new; once a project's images are all seen, any of them
    var unseen = left.filter(function (src) { return stats.seen.indexOf(src) < 0; });
    var pool = unseen.length ? unseen : left;
    var src = pool.length ? pool[Math.floor(Math.random() * pool.length)] : webpSrc(name);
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
        function grow() {
          showReveal(reel, picks[i]);
          glowWhile(reel, REVEAL_GROW);
        }
        if (imageReady[picks[i].src]) {
          later(i * REVEAL_STAGGER, grow);
          return;
        }
        // not loaded yet (slow connection): grow as soon as it arrives, as
        // long as there's still time before the reveal shrinks back
        var token = seqToken, deadline = performance.now() + REVEAL_GROW + REVEAL_HOLD - 800;
        loadImage(picks[i].src).then(function (src) {
          if (src && token === seqToken && performance.now() < deadline) grow();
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
      if (reel.lastFace !== undefined && face !== reel.lastFace && reel.state !== "idle") countTile();
      // actual turning speed this frame (also while easing into a stop,
      // where reel.speed isn't updated) - paces the clack sound
      reel.vel = (reel.state !== "idle" && dt > 0 && reel.prevAngle !== undefined)
        ? Math.abs(reel.angle - reel.prevAngle) / dt : 0;
      reel.prevAngle = reel.angle;
      reel.lastFace = face;
      render(reel);
    });
    if (state !== "idle") countSpinTime(dt * 1000, t);
    sfx.spin(Math.min(1, reels.reduce(function (m, r) { return Math.max(m, (r.vel || 0) / MAX_SPEED); }, 0)), dt);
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

  // the page's grid starts 1px outside the workspace's top left corner
  function alignGrid() {
    var page = document.querySelector(".workspace").getBoundingClientRect();
    reels.forEach(function (reel) {
      var r = reel.windowEl.getBoundingClientRect();
      reel.windowEl.style.setProperty("--grid-x", page.left - 1 - r.left - reel.windowEl.clientLeft + "px");
      reel.windowEl.style.setProperty("--grid-y", page.top - 1 - r.top - reel.windowEl.clientTop + "px");
    });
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
    applyGlow();
  }
  // set only on the parts that use it, not on the whole page: otherwise
  // safari redraws the chrome frame with its lighting filter on every colour
  // change, freezing the reels for most of a second as they start
  function applyGlow() {
    var color = GLOWS[colorIndex % GLOWS.length];
    [button].concat(Array.prototype.slice.call(machine.querySelectorAll(".reel-window, .plate"))).forEach(function (el) {
      el.style.setProperty("--glow", color);
    });
  }

  // attract mode, like an arcade cabinet waiting for a player: when the
  // logo hasn't been pressed for 5 seconds, it starts pulsing slowly and
  // evenly (the "attract" class, see index.html) until
  // someone presses it
  var ATTRACT_AFTER = 5000;
  var attractWait = null;
  function stopAttract() {
    clearTimeout(attractWait);
    button.classList.remove("attract");
  }
  function armAttract() {
    stopAttract();
    attractWait = setTimeout(function () {
      if (state === "idle") button.classList.add("attract");
    }, ATTRACT_AFTER);
  }

  function start() {
    if (state !== "idle") return;
    stopAttract();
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
    armAttract();
    machine.classList.remove("is-spinning");
    reels.forEach(showTag);
    recordSpin();
    // the phone was turned during the spin: switch layouts now instead
    // of revealing on reels that are about to be replaced
    if (pendingRebuild) { rebuildIfNeeded(); return; }
    runRevealSequence();
  }

  // --- workspace readouts, from what actually happens on the page:
  // spins, how many of all project images have been revealed, how long
  // the current/last spin ran, total time spent spinning, and the reels'
  // "seen" counts the different big images the visitor has been shown -
  // the ones that grow out of the reels after a spin (at most 3 new per
  // spin, and nothing for one seen before) - out of all that can appear:
  // every project image, plus the own image of each tile without a
  // project page. both counts start fresh with every load of the page.
  var TOTAL_IMAGES = Object.keys(PROJECT_IMAGES).reduce(function (n, k) { return n + PROJECT_IMAGES[k].length; }, 0) +
    IMAGES.filter(function (name) { return !LINKS[name]; }).length;
  var stats = { spins: 0, seen: [], spinMs: 0, tiles: 0 };
  var thisSpinMs = 0;
  // (counts aren't stored - every page load starts at zero)
  try { localStorage.removeItem("lkw_slots_stats4"); localStorage.removeItem("lkw_slots_stats3"); sessionStorage.removeItem("lkw_slots_stats2"); } catch (e) {}
  function saveStats() {}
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
  // reel tag: /reel1/landed project/its year
  function showTag(reel) {
    reel.tagNameEl.textContent = landedName(reel);
    reel.tagPosEl.textContent = PROJECT_YEARS[LINKS[reel.names[frontIndex(reel)]]] || "";
  }
  function clearTag(reel) {
    reel.tagNameEl.textContent = "";
    reel.tagPosEl.textContent = "";
  }
  // the chrome display plates in the cabinet
  var plateSpins = document.getElementById("plateSpinsValue"),
      plateSeen = document.getElementById("plateSeenValue");
  function renderStats() {
    setText(plateSpins, String(stats.spins));
    setText(plateSeen, stats.seen.length + "/" + TOTAL_IMAGES);
    fitPlates();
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
  function addSeen(src) {
    if (!src || stats.seen.indexOf(src) >= 0) return false;
    stats.seen.push(src);
    return true;
  }
  // a project image that grew out of a reel
  function markSeen(src) {
    if (!addSeen(src)) return;
    saveStats();
    renderStats();
  }
  renderStats();

  button.addEventListener("click", function () {
    stopAttract();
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
  armAttract();
  window.addEventListener("resize", layout);
  window.addEventListener("orientationchange", layout);

  // turning a phone switches between one reel and three - rebuilt right
  // away when the reels are still, or as soon as a running spin ends
  var pendingRebuild = false;
  function rebuildIfNeeded() {
    var want = ONE_REEL_QUERY.matches ? 1 : 3;
    if (want === REEL_COUNT) return;
    if (state !== "idle") { pendingRebuild = true; return; }
    pendingRebuild = false;
    cancelRevealSequence();
    removeReels();
    REEL_COUNT = want;
    buildReels();
    layout();
    reels.forEach(function (reel) { markFront(reel); showTag(reel); });
    applyGlow();   // the rebuilt reels are new elements
  }
  if (ONE_REEL_QUERY.addEventListener) ONE_REEL_QUERY.addEventListener("change", rebuildIfNeeded);
  else if (ONE_REEL_QUERY.addListener) ONE_REEL_QUERY.addListener(rebuildIfNeeded);
  window.addEventListener("resize", rebuildIfNeeded);
})();
