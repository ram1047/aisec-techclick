// TechClick AI Security Academy — Non-Blocking Background Neural Network Canvas
// Starts after first paint (zero load blocking), throttled ~30fps, dpr=1, theme-aware, respects prefers-reduced-motion.
(function () {
  'use strict';

  var canvas = document.getElementById('ai-neural-bg');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d', { alpha: true });
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var width = 0;
  var height = 0;
  var nodes = [];
  var pulses = [];
  var mouse = { x: -9999, y: -9999, active: false };
  var rafId = null;
  var paused = false;
  var lastFrame = 0;
  var pal = null;

  function refreshPalette() {
    var light = document.documentElement.getAttribute('data-theme') === 'light';
    pal = light
      ? {
          indigo: 'rgba(79, 70, 229, 0.36)',
          violet: 'rgba(124, 58, 237, 0.32)',
          cyan: 'rgba(8, 145, 178, 0.38)',
          lineRgb: '79, 70, 229',
          lineAlpha: 0.13,
          mouseLineRgb: '8, 145, 178',
          pulseColor: 'rgba(8, 145, 178, 0.72)',
        }
      : {
          indigo: 'rgba(129, 140, 248, 0.68)',
          violet: 'rgba(167, 139, 250, 0.68)',
          cyan: 'rgba(34, 211, 238, 0.78)',
          lineRgb: '99, 102, 241',
          lineAlpha: 0.21,
          mouseLineRgb: '34, 211, 238',
          pulseColor: 'rgba(34, 211, 238, 0.92)',
        };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    // dpr=1 for ambient background cuts GPU fill-rate by 75% with zero visual loss
    canvas.width = width;
    canvas.height = height;

    var maxNodes = width < 768 ? 16 : 32;
    var targetCount = Math.max(14, Math.min(maxNodes, Math.floor((width * height) / 38000)));
    if (nodes.length !== targetCount) {
      nodes = [];
      for (var i = 0; i < targetCount; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 0.24 + Math.random() * 0.38;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.6 + Math.random() * 1.8,
          hue: i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'violet' : 'indigo',
          phase: Math.random() * Math.PI * 2,
        });
      }
      pulses = [];
    }
  }

  function drawFrame(time) {
    if (!reduceMotion && !paused) {
      rafId = window.requestAnimationFrame(drawFrame);
      if (time && time - lastFrame < 33) return; // ~30fps smooth ambient cap
      lastFrame = time || 0;
    }

    ctx.clearRect(0, 0, width, height);
    var maxDist = width < 768 ? 115 : 155;
    var maxDistSq = maxDist * maxDist;

    if (!reduceMotion) {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -16) n.x = width + 16;
        else if (n.x > width + 16) n.x = -16;
        if (n.y < -16) n.y = height + 16;
        else if (n.y > height + 16) n.y = -16;
      }
    }

    ctx.lineWidth = 1;
    for (var a = 0; a < nodes.length; a++) {
      var na = nodes[a];
      for (var b = a + 1; b < nodes.length; b++) {
        var nb = nodes[b];
        var dx = na.x - nb.x;
        var dy = na.y - nb.y;
        var distSq = dx * dx + dy * dy;
        if (distSq < maxDistSq) {
          var alpha = (1 - Math.sqrt(distSq) / maxDist) * pal.lineAlpha;
          ctx.strokeStyle = 'rgba(' + pal.lineRgb + ',' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(nb.x, nb.y);
          ctx.stroke();

          if (!reduceMotion && pulses.length < 10 && Math.random() < 0.0012) {
            pulses.push({ a: na, b: nb, t: 0, speed: 0.02 + Math.random() * 0.02 });
          }
        }
      }

      if (mouse.active) {
        var mdx = na.x - mouse.x;
        var mdy = na.y - mouse.y;
        var mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < 175 * 175) {
          var mAlpha = (1 - Math.sqrt(mDistSq) / 175) * 0.3;
          ctx.strokeStyle = 'rgba(' + pal.mouseLineRgb + ',' + mAlpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    if (!reduceMotion && pulses.length) {
      ctx.fillStyle = pal.pulseColor;
      ctx.beginPath();
      for (var p = pulses.length - 1; p >= 0; p--) {
        var pulse = pulses[p];
        pulse.t += pulse.speed;
        if (pulse.t >= 1) { pulses.splice(p, 1); continue; }
        var px = pulse.a.x + (pulse.b.x - pulse.a.x) * pulse.t;
        var py = pulse.a.y + (pulse.b.y - pulse.a.y) * pulse.t;
        ctx.moveTo(px + 2.2, py);
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    for (var k = 0; k < nodes.length; k++) {
      var node = nodes[k];
      var pulseScale = reduceMotion ? 1 : 0.88 + 0.2 * Math.sin((time || 0) * 0.002 + node.phase);
      ctx.fillStyle = pal[node.hue];
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r * pulseScale, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function start() {
    refreshPalette();
    resize();
    canvas.classList.add('is-ready');
    drawFrame(0);

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    }, { passive: true });

    window.addEventListener('mousemove', function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', function () {
      mouse.active = false;
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      paused = document.hidden;
      if (paused && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!paused && !reduceMotion && !rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    });

    var observer = new MutationObserver(function () {
      refreshPalette();
      if (reduceMotion) drawFrame(0);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  // Defer background animation start until after first paint so page loads immediately
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(start, { timeout: 180 });
  } else {
    window.setTimeout(start, 40);
  }
})();
