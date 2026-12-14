// Client-side SVG -> High-Res PNG exporter for /infographics/
(function () {
  'use strict';

  document.querySelectorAll('[data-download-png]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-download-png');
      var filename = btn.getAttribute('data-filename') || (id + '.png');
      var svg = document.querySelector('[data-infographic-svg="' + id + '"]');
      if (!svg) return;

      var serializer = new XMLSerializer();
      var svgStr = serializer.serializeToString(svg);
      var blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.onload = function () {
        var canvas = document.createElement('canvas');
        canvas.width = 1200;
        canvas.height = 860;
        var ctx = canvas.getContext('2d');
        ctx.fillStyle = '#0B1324';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        var a = document.createElement('a');
        a.download = filename;
        a.href = canvas.toDataURL('image/png');
        document.body.appendChild(a);
        a.click();
        a.remove();
      };
      img.src = url;
    });
  });
})();
