// the work page shows a print of the project whose title is hovered
// (mouse / keyboard) or, on touch screens, reached while scrolling the list.
// one picture per project in /images/prints/ (greyscale jpg named after the
// project's address, max 1800px); a project without one just shows none
document.addEventListener("DOMContentLoaded", function () {
  var list = document.getElementById("worklist");
  if (!list) return;
  var layers = [0, 1].map(function () { var d = document.createElement("div"); d.className = "print"; document.body.appendChild(d); return d; });
  var top = 0, now = "", want = "", cache = {}, timer = null;
  function slug(a) { return a.getAttribute("href").replace(/\//g, ""); }
  function load(name) {
    if (!cache[name]) { cache[name] = new Image(); cache[name].src = "/images/prints/" + name + ".jpg"; }
    return cache[name];
  }
  function hide() {
    clearTimeout(timer);
    want = now = "";
    document.body.classList.remove("printing");
    layers.forEach(function (l) { l.classList.remove("on"); });
  }
  function show(name) {
    if (name === want) return;
    want = name;
    var img = load(name);
    (img.decode ? img.decode() : Promise.resolve()).then(function () {
      if (want !== name || now === name) return;
      now = name; top = 1 - top;
      layers[top].style.backgroundImage = "linear-gradient(#0b49d6, #0b49d6), url('" + img.src + "')";
      document.body.classList.add("printing");
      layers[top].classList.add("on"); layers[1 - top].classList.remove("on");
    }, function () { if (want === name) hide(); });   // no picture chosen
  }
  // a short wait, so sweeping across the list doesn't flicker through all
  function soon(name, ms) { clearTimeout(timer); timer = setTimeout(function () { show(name); }, ms); }
  if (window.matchMedia("(hover: none)").matches) {
    list.addEventListener("scroll", function () {
      var max = list.scrollHeight - list.clientHeight, box = list.getBoundingClientRect();
      if (list.scrollTop < 8 || max <= 0) { hide(); return; }
      // the reading line moves down the list with the scroll position, so
      // the first and last titles get their turn too
      var y = box.top + box.height * Math.min(1, list.scrollTop / max), best = null, dist = Infinity;
      var items = Array.prototype.slice.call(list.querySelectorAll("a"));
      items.forEach(function (a, i) {
        var r = a.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - y);
        if (d < dist) { dist = d; best = i; }
      });
      if (best === null) return;
      soon(slug(items[best]), 90);
      if (items[best + 1]) load(slug(items[best + 1]));
    }, { passive: true });
  } else {
    var from = function (e) { var a = e.target.closest("a"); if (a) soon(slug(a), 60); };
    list.addEventListener("mouseover", from);
    list.addEventListener("focusin", from);
    list.addEventListener("mouseleave", hide);
    list.addEventListener("focusout", hide);
  }
});
