(function () {
  // shared DVD-style bounce physics, used on every page so a logo can
  // hand off mid-flight (position + velocity) across a real navigation.
  function startBounce(cfg) {
    var x = cfg.x, y = cfg.y;
    var vx = cfg.vx, vy = cfg.vy;
    var last = performance.now();
    var startTime = last;
    var stopped = false;

    function frame(now) {
      if (stopped) return;
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      var speed = cfg.speed();
      x += vx * speed * dt;
      y += vy * speed * dt;

      var b = cfg.bounds();
      var bounced = false;
      if (x <= b.minX) { x = b.minX; vx = Math.abs(vx); bounced = true; }
      else if (x >= b.maxX) { x = b.maxX; vx = -Math.abs(vx); bounced = true; }
      if (y <= b.minY) { y = b.minY; vy = Math.abs(vy); bounced = true; }
      else if (y >= b.maxY) { y = b.maxY; vy = -Math.abs(vy); bounced = true; }
      if (bounced && cfg.onBounce) cfg.onBounce();

      if (cfg.onFrame) cfg.onFrame(x, y, vx, vy);

      if (cfg.duration != null && (now - startTime) >= cfg.duration) {
        stopped = true;
        if (cfg.onDone) cfg.onDone({ x: x, y: y, vx: vx, vy: vy });
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    function stop() { stopped = true; }
    // sends the logo off at a random angle into a different quadrant than
    // the one it's heading for, so the turn is always clearly visible
    stop.redirect = function () {
      var turns = [[-1, 1], [1, -1], [-1, -1]];
      var turn = turns[Math.floor(Math.random() * turns.length)];
      var ang = (20 + Math.random() * 40) * (Math.PI / 180);
      vx = Math.cos(ang) * (vx < 0 ? -1 : 1) * turn[0];
      vy = Math.sin(ang) * (vy < 0 ? -1 : 1) * turn[1];
    };
    return stop;
  }

  window.startBounce = startBounce;
})();
