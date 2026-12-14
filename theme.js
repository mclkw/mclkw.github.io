// shared blue/white theme (see /styles/theme.css). loaded in the <head>
// without defer, so the saved choice is applied before the first paint and
// a white-mode visitor never sees a blue flash.
(function () {
  var root = document.documentElement;
  // white is the default; blue only for visitors who picked it
  var saved = null;
  try { saved = localStorage.getItem("lkw_theme"); } catch (e) {}
  if (saved !== "blue") root.setAttribute("data-theme", "light");

  // on pages with a bouncing corner logo, the glow (header line, hovers)
  // takes that logo's colour
  var LOGO_GLOWS = {
    "logolila": "#b15cff", "logoorange": "#ff8a1f", "logoblau": "#2f8cff",
    "logorot": "#ff2b45", "logogruen": "#3fdc4a"
  };
  function glowFromLogo() {
    var logo = document.getElementById("cornerlogo");
    if (!logo) return;
    // project pages get a random one of the four logo colours each visit;
    // picked here (rather than in corner-logo.js, which skips it once a
    // src is set) so the glow can match it before anything is drawn
    if (logo.hasAttribute("data-random-logo") && !logo.getAttribute("src")) {
      var colors = ["logolila", "logoorange", "logoblau", "logorot"];
      logo.src = "/images/" + colors[Math.floor(Math.random() * colors.length)] + ".webp";
    }
    var m = (logo.getAttribute("src") || "").match(/(logo[a-z]+)\.webp/);
    if (m && LOGO_GLOWS[m[1]]) root.style.setProperty("--glow", LOGO_GLOWS[m[1]]);
  }
  // corner-logo.js calls this again when a click changes the logo's colour
  window.lkwGlowFromLogo = glowFromLogo;

  // volume slider next to the speaker icon: slides out on hover (devices
  // with a mouse; on touch screens the phone's own volume buttons do this).
  // the setting is shared by every page's sounds
  function addVolumeSlider() {
    var btn = document.getElementById("soundToggle");
    if (!btn || btn.parentNode.classList.contains("sound-ctl")) return;
    var wrap = document.createElement("span");
    wrap.className = "sound-ctl";
    btn.parentNode.insertBefore(wrap, btn);
    var slider = document.createElement("input");
    slider.type = "range";
    slider.min = "0";
    slider.max = "1";
    slider.step = "0.05";
    slider.className = "volume";
    slider.setAttribute("aria-label", "volume");
    var v = 0.8;
    try { var s = localStorage.getItem("lkw_volume"); if (s !== null) v = parseFloat(s); } catch (e) {}
    slider.value = String(isNaN(v) ? 0.8 : v);
    function paint() { slider.style.setProperty("--fill", (slider.value * 100) + "%"); }
    paint();
    slider.addEventListener("input", function () {
      paint();
      try { localStorage.setItem("lkw_volume", slider.value); } catch (e) {}
      window.dispatchEvent(new CustomEvent("lkw-volume", { detail: parseFloat(slider.value) }));
    });
    wrap.appendChild(slider);
    wrap.appendChild(btn);
  }

  document.addEventListener("DOMContentLoaded", function () {
    glowFromLogo();
    addVolumeSlider();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { root.classList.add("glow-anim"); });
    });
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    function isWhite() { return root.getAttribute("data-theme") === "light"; }
    function sync() {
      btn.setAttribute("aria-pressed", isWhite() ? "true" : "false");
      btn.setAttribute("aria-label", isWhite() ? "white mode, switch to blue" : "blue mode, switch to white");
    }
    btn.addEventListener("click", function () {
      var white = !isWhite();
      if (white) root.setAttribute("data-theme", "light");
      else root.removeAttribute("data-theme");
      try { localStorage.setItem("lkw_theme", white ? "light" : "blue"); } catch (e) {}
      sync();
    });
    sync();
  });
})();
