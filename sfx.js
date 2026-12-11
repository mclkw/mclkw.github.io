// minimal sound for the pages with a bouncing corner logo (index, about):
// a muffled knock each time the logo hits a wall, in the same dry,
// industrial style as the front page's slot machine sounds (synthesized
// with the Web Audio API, no files). shares the front page's on/off choice
// ("lkw_sound") and wires up the header's speaker toggle if there is one.
// browsers only allow sound once the visitor has interacted with the site:
// it starts on page load where that's allowed (e.g. after arriving via a
// link on this site in chrome), otherwise on the first click, tap or key.
(function () {
  var ac = null, master = null, noiseBuf = null, lastKnock = 0;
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

  function create() {
    if (ac) return ac;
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
    noiseBuf = ac.createBuffer(1, Math.round(ac.sampleRate * 1), ac.sampleRate);
    var d = noiseBuf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return ac;
  }
  // start the sound as early as the browser allows: right away on page
  // load (chrome/edge allow that when the visitor arrived by clicking a
  // link on this site), otherwise on the first click, tap or key press
  function unlock() {
    if (muted) return;
    var c = create();
    if (c && c.state === "suspended") {
      var p = c.resume();
      if (p && p.catch) p.catch(function () {});
    }
  }
  unlock();
  ["pointerdown", "pointerup", "click", "keydown", "touchstart", "touchend"].forEach(function (ev) {
    window.addEventListener(ev, unlock, { passive: true });
  });
  // a tab coming back into view may have had its sound suspended
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && ac && ac.state !== "running") unlock();
  });

  function burst(filter, freq, q, vol, len) {
    var t = ac.currentTime;
    var src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noiseBuf;
    f.type = filter; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t, Math.random() * 0.8); src.stop(t + len + 0.02);
  }

  window.lkwSfx = {
    // a muffled thump with a dry click on top, slightly varied each time
    knock: function () {
      if (muted || !ac || ac.state !== "running") return;
      var now = performance.now();
      if (now - lastKnock < 80) return;   // a corner hit is one knock, not two
      lastKnock = now;
      burst("lowpass", 170 + Math.random() * 50, 1, 0.22, 0.09);
      burst("bandpass", 1300 + Math.random() * 400, 2.5, 0.07, 0.018);
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("soundToggle");
    if (!btn) return;
    function sync() {
      btn.classList.toggle("off", muted);
      btn.setAttribute("aria-pressed", muted ? "false" : "true");
      btn.setAttribute("aria-label", muted ? "sound off" : "sound on");
    }
    btn.addEventListener("click", function () {
      muted = !muted;
      try { localStorage.setItem("lkw_sound", muted ? "off" : "on"); } catch (e) {}
      if (muted && ac) ac.suspend();
      else unlock();
      sync();
    });
    sync();
  });
})();
