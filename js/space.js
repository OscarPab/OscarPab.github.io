/* Fondo animado: sistema solar en canvas 2D.
   No usa WebGL ni librerías, así que funciona en cualquier navegador y no puede tumbar la página. */
(function () {
  'use strict';
  var canvas = document.getElementById('space');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var w = 0, h = 0, stars = [], running = false, visible = true, last = 0, t = 0;
  var px = 0, py = 0, tx = 0, ty = 0; // paralaje suave con el puntero

  var planets = [
    { r: 0.16, size: 3.2, color: '#4fd1c5', speed: 0.8 },
    { r: 0.23, size: 4.6, color: '#f6ad55', speed: 0.6 },
    { r: 0.31, size: 4.8, color: '#3182ce', speed: 0.42 },
    { r: 0.39, size: 4.0, color: '#e53e3e', speed: 0.31 },
    { r: 0.50, size: 8.0, color: '#d69e2e', speed: 0.2, ring: true },
    { r: 0.62, size: 7.0, color: '#ecc94b', speed: 0.15 }
  ];
  planets.forEach(function (p, i) { p.a = i * 1.1 + 0.6; });

  function seed() {
    var n = Math.min(320, Math.round((w * h) / 6500));
    stars = [];
    for (var i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.3 + 0.2,
        p: Math.random() * 6.28, s: 0.6 + Math.random() * 1.8,
        d: 0.2 + Math.random() * 0.8
      });
    }
  }

  function resize() {
    var rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#070b18');
    g.addColorStop(1, '#101a3a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // estrellas
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.s + s.p));
      ctx.globalAlpha = reduce ? 0.7 : a;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(s.x + px * 14 * s.d, s.y + py * 14 * s.d, s.r, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    var wide = w > 820;
    var cx = (wide ? w * 0.74 : w * 0.5) + px * 22, cy = (wide ? h * 0.46 : h * 0.3) + py * 14;
    var base = (wide ? Math.min(w * 0.55, h * 1.1) : Math.max(w, h) * 0.42);
    var tilt = 0.34;

    // resplandor del Sol
    var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, base * 0.5);
    glow.addColorStop(0, 'rgba(251,191,36,.55)');
    glow.addColorStop(0.25, 'rgba(251,146,60,.18)');
    glow.addColorStop(1, 'rgba(251,146,60,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // órbitas
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(148,163,184,.16)';
    planets.forEach(function (p) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, p.r * base * 1.7, p.r * base * 1.7 * tilt, 0, 0, 6.2832);
      ctx.stroke();
    });

    // planetas ordenados por profundidad (los de atrás primero)
    var items = planets.map(function (p) {
      var ang = p.a + t * p.speed * 0.35;
      var rx = p.r * base * 1.7;
      return { p: p, x: cx + Math.cos(ang) * rx, y: cy + Math.sin(ang) * rx * tilt, z: Math.sin(ang) };
    }).sort(function (a, b) { return a.z - b.z; });

    var sunDrawn = false;
    function sun() {
      var sr = Math.max(14, base * 0.055);
      var sg = ctx.createRadialGradient(cx - sr * 0.3, cy - sr * 0.3, 1, cx, cy, sr);
      sg.addColorStop(0, '#fff7c2');
      sg.addColorStop(0.5, '#fbbf24');
      sg.addColorStop(1, '#f97316');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(cx, cy, sr, 0, 6.2832);
      ctx.fill();
      sunDrawn = true;
    }

    items.forEach(function (it) {
      if (!sunDrawn && it.z >= 0) sun();
      var size = it.p.size * (1 + it.z * 0.28) * Math.max(0.8, Math.min(1.5, base / 600));
      if (it.p.ring) {
        ctx.strokeStyle = 'rgba(236,201,75,.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(it.x, it.y, size * 2, size * 0.7, -0.35, 0, 6.2832);
        ctx.stroke();
      }
      var pg = ctx.createRadialGradient(it.x - size * 0.35, it.y - size * 0.35, 0.5, it.x, it.y, size);
      pg.addColorStop(0, '#fff');
      pg.addColorStop(0.25, it.p.color);
      pg.addColorStop(1, 'rgba(0,0,0,.6)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(it.x, it.y, size, 0, 6.2832);
      ctx.fill();
    });
    if (!sunDrawn) sun();
  }

  function frame(now) {
    if (!running) return;
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    t += dt;
    px += (tx - px) * 0.04;
    py += (ty - py) * 0.04;
    draw();
    requestAnimationFrame(frame);
  }

  function start() {
    if (running || reduce || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  }
  function stop() { running = false; }

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      visible ? start() : stop();
    }, { threshold: 0 }).observe(canvas);
  }
  if (!reduce) {
    window.addEventListener('pointermove', function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  resize();
  start();
})();
