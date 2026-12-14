// TechClick AI Security Academy — Animated Neural Network Background Canvas
// Lightweight, GPU-friendly, theme-aware (dark/light), respects prefers-reduced-motion
(function () {
  'use strict';

  var canvas = document.getElementById('ai-neural-bg');
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 0;
  var height = 0;
  var nodes = [];
  var pulses = [];
  var mouse = { x: -9999, y: -9999, active: false };
  var rafId = null;
  var paused = false;

  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var targetCount = Math.max(26, Math.min(64, Math.floor((width * height) / 24000)));
    if (nodes.length !== targetCount) {
      nodes = [];
      for (var i = 0; i < targetCount; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 0.16 + Math.random() * 0.28;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.5 + Math.random() * 1.9,
          hue: i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'violet' : 'indigo',
          phase: Math.random() * Math.PI * 2,
        });
      }
      pulses = [];
    }
  }

  function getPalette() {
    if (isLight()) {
      return {
        indigo: 'rgba(79, 70, 229, 0.38)',
        violet: 'rgba(124, 58, 237, 0.34)',
        cyan: 'rgba(8, 145, 178, 0.4)',
        lineRgb: '79, 70, 229',
        lineAlpha: 0.13,
        mouseLineRgb: '8, 145, 178',
        pulseColor: 'rgba(8, 145, 178, 0.75)',
      };
    }
    return {
      indigo: 'rgba(129, 140, 248, 0.72)',
      violet: 'rgba(167, 139, 250, 0.72)',
      cyan: 'rgba(34, 211, 238, 0.82)',
      lineRgb: '99, 102, 241',
      lineAlpha: 0.22,
      mouseLineRgb: '34, 211, 238',
      pulseColor: 'rgba(34, 211, 238, 0.95)',
    };
  }

  function drawFrame(time) {
    ctx.clearRect(0, 0, width, height);
    var pal = getPalette();
    var maxDist = width < 768 ? 115 : 152;
    var maxDistSq = maxDist * maxDist;

    // Update node positions
    if (!reduceMotion) {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        else if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        else if (n.y > height + 20) n.y = -20;
      }
    }

    // Draw synaptic edges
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

          // Occasionally spawn a glowing data-packet pulse along active edges
          if (!reduceMotion && pulses.length < 14 && Math.random() < 0.00055) {
            pulses.push({ a: na, b: nb, t: 0, speed: 0.012 + Math.random() * 0.014 });
          }
        }
      }

      // Subtle mouse-proximity neural link
      if (mouse.active) {
        var mdx = na.x - mouse.x;
        var mdy = na.y - mouse.y;
        var mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < 185 * 185) {
          var mAlpha = (1 - Math.sqrt(mDistSq) / 185) * 0.34;
          ctx.strokeStyle = 'rgba(' + pal.mouseLineRgb + ',' + mAlpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // Draw traveling neural data pulses
    if (!reduceMotion && pulses.length) {
      for (var p = pulses.length - 1; p >= 0; p--) {
        var pulse = pulses[p];
        pulse.t += pulse.speed;
        if (pulse.t >= 1) {
          pulses.splice(p, 1);
          continue;
        }
        var px = pulse.a.x + (pulse.b.x - pulse.a.x) * pulse.t;
        var py = pulse.a.y + (pulse.b.y - pulse.a.y) * pulse.t;
        ctx.fillStyle = pal.pulseColor;
        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw glowing nodes
    for (var k = 0; k < nodes.length; k++) {
      var node = nodes[k];
      var pulseScale = reduceMotion ? 1 : 0.85 + 0.25 * Math.sin((time || 0) * 0.002 + node.phase);
      ctx.fillStyle = pal[node.hue];
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r * pulseScale, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduceMotion && !paused) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  window.addEventListener('resize', resize, { passive: true });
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
    if (!paused && !reduceMotion) {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(drawFrame);
    }
  });

  // Re-render once immediately if theme toggles while reduced-motion is enabled
  var observer = new MutationObserver(function () {
    if (reduceMotion) drawFrame(0);
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  resize();
  drawFrame(0);
})();
