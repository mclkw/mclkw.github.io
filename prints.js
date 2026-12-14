// the work page shows a print of one project behind the title list:
// - with a mouse (or keyboard): the project whose title is hovered
// - on phones and touch screens: the first title starts out highlighted, and
//   scrolling moves the highlight - and its picture - from one to the next
// one picture per project in /images/prints/ (greyscale jpg named after the
// project's address, max 1800px); a project without one just shows none
document.addEventListener("DOMContentLoaded", function () {
  var list = document.getElementById("worklist");
  if (!list) return;
  // same condition as the mobile rules in theme.css
  var mobile = window.matchMedia("(hover: none), (pointer: coarse), (max-width: 640px)");
  var FADE = 600;              // ms, a bit longer than the css fade
  var want = null, layer = null, cache = {}, timer = null;

  function slug(a) { return a.getAttribute("href").replace(/\//g, ""); }
  function load(name) {
    if (!cache[name]) { cache[name] = new Image(); cache[name].src = "/images/prints/" + name + ".jpg"; }
    return cache[name];
  }
  function fadeOut() {
    if (!layer) return;
    var old = layer;
    layer = null;
    old.classList.remove("on");
    setTimeout(function () { old.remove(); }, FADE);
  }
  function hide() {
    clearTimeout(timer);
    want = null;
    document.body.classList.remove("printing");
    fadeOut();
  }
  // every picture fades in on a layer of its own while the last one fades
  // out, so quick changes in a row blend instead of jumping
  function show(name) {
    if (name === want) return;
    want = name;
    var img = load(name);
    img.decode().then(function () {
      if (want !== name) return;
      fadeOut();
      layer = document.createElement("div");
      layer.className = "print";
      layer.style.backgroundImage = "linear-gradient(#0b49d6, #0b49d6), url('" + img.src + "')";
      document.body.appendChild(layer);
      void layer.offsetWidth;   // start from invisible, then fade in
      layer.classList.add("on");
      document.body.classList.add("printing");
    }, function () {            // no picture for this one
      if (want !== name) return;
      fadeOut();
      document.body.classList.remove("printing");
    });
  }
  function soon(name, ms) { clearTimeout(timer); timer = setTimeout(function () { show(name); }, ms); }

  // --- mouse and keyboard
  function from(e) {
    if (mobile.matches) return;
    var a = e.target.closest("a");
    if (a) soon(slug(a), 60);
  }
  function leave() { if (!mobile.matches) hide(); }
  list.addEventListener("mouseover", from);
  list.addEventListener("focusin", from);
  list.addEventListener("mouseleave", leave);
  list.addEventListener("focusout", leave);

  // --- phones: the title nearest the reading line is highlighted. the line
  // starts at the first title, sinks a little during the first bit of
  // scrolling, then stays a third of the way down the list
  var REST = 0.33, current = null, queued = false;
  function titles() { return Array.prototype.slice.call(list.querySelectorAll("a")); }
  function setCurrent(a) {
    if (a === current) return;
    if (current) current.classList.remove("current");
    current = a;
    if (a) a.classList.add("current");
  }
  function update() {
    queued = false;
    if (!mobile.matches) return;
    var items = titles();
    if (!items.length) { setCurrent(null); hide(); return; }
    var top = list.getBoundingClientRect().top;
    var first = items[0].offsetHeight / 2 + 18;
    var line = top + Math.min(first + Math.max(0, list.scrollTop) * 0.25, Math.max(first, list.clientHeight * REST));
    var best = 0, dist = Infinity;
    items.forEach(function (a, i) {
      var r = a.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - line);
      if (d < dist) { dist = d; best = i; }
    });
    if (items[best] === current) return;
    setCurrent(items[best]);
    // the title reacts at once; the picture waits a moment, so flicking
    // through the list doesn't load and flash every one on the way
    soon(slug(items[best]), want ? 110 : 0);
    [best + 1, best + 2].forEach(function (i) { if (items[i]) load(slug(items[i])); });
  }
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }
  // the highlighted title switches to the bold font, which is wider: break
  // every title where its bold version would break, so nothing re-wraps
  function unsetBreaks(a) {
    if (!a.classList.contains("set")) return;
    a.classList.remove("set");
    Array.prototype.forEach.call(a.querySelectorAll("br"), function (b) { b.remove(); });
  }
  function setBreaks(a) {
    unsetBreaks(a);
    // one span per word (once), then the tag box
    if (!a.querySelector(".word")) {
      [a, a.querySelector(".tag-wrap")].forEach(function (el) {
        var text = el && el.firstChild;
        if (!text || text.nodeType !== 3) return;
        var parts = document.createDocumentFragment();
        text.textContent.split(/( +)/).forEach(function (bit) {
          if (!bit) return;
          if (!bit.trim()) { parts.appendChild(document.createTextNode(bit)); return; }
          var w = document.createElement("span");
          w.className = "word";
          w.textContent = bit;
          parts.appendChild(w);
        });
        el.replaceChild(parts, text);
      });
    }
    var bold = a.classList.contains("current");
    a.classList.add("current");
    var bits = Array.prototype.slice.call(a.querySelectorAll(".word, .tag-path"));
    var rects = bits.map(function (b) { return b.getBoundingClientRect(); });
    if (!bold) a.classList.remove("current");
    bits.forEach(function (b, i) {
      if (i && rects[i].left < rects[i - 1].right - 1) b.parentNode.insertBefore(document.createElement("br"), b);
    });
    a.classList.add("set");
  }
  var brokenAt = null;
  // room below the last title, so it can reach the reading line too
  function fit() {
    var items = titles(), last = items[items.length - 1];
    var width = mobile.matches ? list.clientWidth : 0;
    if (width !== brokenAt) {
      brokenAt = width;
      items.forEach(width ? setBreaks : unsetBreaks);
    }
    list.style.paddingBottom = mobile.matches && last
      ? Math.max(18, list.clientHeight * (1 - REST) - last.offsetHeight / 2) + "px" : "";
    if (!mobile.matches && current) { setCurrent(null); hide(); }
    list.dispatchEvent(new Event("scroll"));   // updates the scrollbar and the highlight
  }
  list.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", fit);
  // the list is rebuilt by the filter menu, and moves when the text above
  // it is unfolded
  new MutationObserver(function () { current = null; brokenAt = null; fit(); }).observe(list, { childList: true });
  if (window.ResizeObserver) new ResizeObserver(fit).observe(list);
  fit();
});
