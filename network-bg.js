// Animated node network behind the home-page hero.
// Runs only while visible; static frame for reduced-motion users.
(function () {
  var canvas = document.querySelector('.hero-canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var hero = canvas.parentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, dpr = 1, nodes = [], running = false, visible = true, raf = 0;
  var mouse = { x: -9999, y: -9999 };
  var LINK = 140, colors = {};

  function readColors() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    colors = dark
      ? { dot: '226,177,60', line: '127,178,240', a: 0.55 }
      : { dot: '184,134,11', line: '31,95,168', a: 0.45 };
  }

  function resize() {
    var r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var target = Math.max(24, Math.min(90, Math.round(W * H / 11000)));
    while (nodes.length < target) nodes.push(make());
    nodes.length = target;
    nodes.forEach(function (n) { n.x = Math.min(n.x, W); n.y = Math.min(n.y, H); });
  }

  function make() {
    var a = Math.random() * Math.PI * 2, s = 0.12 + Math.random() * 0.25;
    return { x: Math.random() * W, y: Math.random() * H, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 1 + Math.random() * 1.6 };
  }

  function step() {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      // gentle pull toward the cursor
      var dx = mouse.x - n.x, dy = mouse.y - n.y, d2 = dx * dx + dy * dy;
      if (d2 < 160 * 160 && d2 > 1) { var f = 0.012 / Math.sqrt(d2); n.vx += dx * f; n.vy += dy * f; }
      var sp = Math.hypot(n.vx, n.vy), max = 0.6;
      if (sp > max) { n.vx *= max / sp; n.vy *= max / sp; }
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK) {
          ctx.strokeStyle = 'rgba(' + colors.line + ',' + (1 - d / LINK) * 0.28 + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    ctx.fillStyle = 'rgba(' + colors.dot + ',' + colors.a + ')';
    for (var k = 0; k < nodes.length; k++) {
      var n = nodes[k];
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    }
  }

  function loop() {
    if (!running) return;
    step(); draw();
    raf = requestAnimationFrame(loop);
  }
  function start() { if (reduce || running || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  readColors(); resize(); draw(); start();

  window.addEventListener('resize', function () { resize(); draw(); });
  hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -9999; });
  document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }).observe(hero);
  }
  new MutationObserver(function () { readColors(); draw(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
