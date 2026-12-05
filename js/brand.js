/* GREEN TURF branding helpers (modification of Cricket Masters). Classic script; exposes window.GT.
   GREEN is drawn green, TURF white, with the logo image beside the name. The logo file is optional:
   assets/brand/green-turf-logo.png. For file:// use, run tools/embed-logo.py once (writes assets/logo-data.js). */
(function () {
  'use strict';
  const GT = window.GT = window.GT || {};
  GT.GREEN = '#22c55e'; GT.WHITE = '#ffffff';
  GT.LOGO_PATH = 'assets/brand/green-turf-logo.png';
  GT.logoSrc = () => window.GT_LOGO_DATA || GT.LOGO_PATH;
  let cached = null;
  /* Resolves to an <img> that is safe to draw into a WebGL canvas texture, or null (missing file / tainted canvas). */
  GT.loadLogo = function () {
    if (cached) return cached;
    cached = new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        try {
          if (!(img.naturalWidth > 0)) return resolve(null);
          const c = document.createElement('canvas'); c.width = c.height = 2;
          const x = c.getContext('2d'); x.drawImage(img, 0, 0, 2, 2); x.getImageData(0, 0, 1, 1); /* throws if tainted (file://) */
          resolve(img);
        } catch (e) { resolve(null); }
      };
      img.onerror = () => resolve(null);
      img.src = GT.logoSrc();
    });
    return cached;
  };
  /* "GREEN TURF ARENA" -> [["GREEN",green],["TURF",white],["ARENA",white]] */
  GT.segs = text => String(text).split(' ').map((w, i) => [w, i === 0 ? GT.GREEN : GT.WHITE]);
  /* Draws [logo] word word ... Anchor x (cx) is the centre, left edge or right edge depending on opts.align. */
  GT.drawLockup = function (ctx, cx, cy, maxW, h, segs, logo, outline, opts) {
    const align = (opts && opts.align) || 'center', FONT = 'Arial, Helvetica, sans-serif';
    let fs = h * 0.6; const setFont = () => { ctx.font = `italic 900 ${fs}px ${FONT}`; };
    setFont();
    const space = ctx.measureText(' ').width;
    const textW = () => segs.reduce((w, s, i) => w + ctx.measureText(s[0]).width + (i ? space : 0), 0);
    const aspect = logo ? logo.naturalWidth / logo.naturalHeight : 0;
    let logoH = h * 0.92, logoW = logo ? Math.min(logoH * aspect, h * 1.6) : 0, gap = logo ? h * 0.14 : 0;
    let total = logoW + gap + textW();
    if (total > maxW) { const k = maxW / total; fs *= k; logoH *= k; logoW *= k; gap *= k; setFont(); total = logoW + gap + textW(); }
    let x = align === 'left' ? cx : align === 'right' ? cx - total : cx - total / 2;
    ctx.save();
    if (logo) { ctx.drawImage(logo, x, cy - logoH / 2, logoW, logoH); x += logoW + gap; }
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    segs.forEach((s, i) => {
      if (i) x += space;
      const y = cy + fs * 0.04;
      if (outline) { ctx.lineWidth = fs * 0.14; ctx.strokeStyle = 'rgba(4,22,10,.9)'; ctx.strokeText(s[0], x, y); }
      ctx.fillStyle = s[1]; ctx.fillText(s[0], x, y);
      x += ctx.measureText(s[0]).width;
    });
    ctx.restore();
  };
  /* DOM logos (<img class="gt-logo">): use embedded data if present, remove the image if the file is missing. */
  document.addEventListener('error', e => { const t = e.target; if (t && t.classList && t.classList.contains('gt-logo')) t.remove(); }, true);
  document.addEventListener('DOMContentLoaded', () => {
    if (window.GT_LOGO_DATA) document.querySelectorAll('img.gt-logo').forEach(i => { i.src = window.GT_LOGO_DATA; });
  });
})();
