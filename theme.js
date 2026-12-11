// shared light/dark theme (see /styles/theme.css). loaded in the <head>
// without defer, so the saved choice is applied before the first paint and
// a light-mode visitor never sees a dark flash.
(function () {
  var root = document.documentElement;
  try {
    if (localStorage.getItem("lkw_theme") === "light") root.setAttribute("data-theme", "light");
  } catch (e) {}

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

  document.addEventListener("DOMContentLoaded", function () {
    glowFromLogo();
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { root.classList.add("glow-anim"); });
    });
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    function sync() {
      var light = root.getAttribute("data-theme") === "light";
      btn.setAttribute("aria-pressed", light ? "true" : "false");
      btn.setAttribute("aria-label", light ? "dark mode" : "light mode");
    }
    btn.addEventListener("click", function () {
      var light = root.getAttribute("data-theme") !== "light";
      if (light) root.setAttribute("data-theme", "light");
      else root.removeAttribute("data-theme");
      try { localStorage.setItem("lkw_theme", light ? "light" : "dark"); } catch (e) {}
      sync();
    });
    sync();
  });
})();
