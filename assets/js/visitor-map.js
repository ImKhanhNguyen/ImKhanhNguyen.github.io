/* Visitor map with two looks, switched by the buttons above it:
   - Map:   flat world map (blue sea, white land, red dots), zoom with + / -, double-click, Ctrl + wheel, drag.
   - Globe: a globe that turns round by itself all the time (drag to turn it by hand).
   Numbers come from assets/data/visitors.json (written by the "Update visitor map" workflow from GoatCounter)
   plus assets/data/visitors-seed.json (earlier visitors typed in by hand). Tap or hover a dot for the place and its count. */
(function () {
  'use strict';
  var box = document.querySelector('.pv-visit-footer');
  if (!box) return;

  var SVGNS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }
  function load(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function build(world, data) {
    var list = (data && data.countries) || [];
    var total = data && data.total ? data.total : 0;
    var wrap = document.createElement('div');
    wrap.className = 'pv-vmap';

    var byName = {};
    Object.keys(world.countries).forEach(function (c) { byName[world.countries[c][2].toLowerCase()] = c; });

    /* countries are shown by their flag (assets/images/flags/xx.png); the name stays as tooltip and for screen readers,
       and is written out if there is no flag */
    function codeOf(c) { return c.code || byName[String(c.name).split(',').pop().trim().toLowerCase()] || ''; }
    function flagSrc(code) { return 'assets/images/flags/' + String(code).toLowerCase() + '.png'; }
    function flag(code, name) {
      if (!code) return document.createTextNode(name);
      var im = document.createElement('img');
      im.className = 'pv-flag'; im.alt = name; im.title = name;
      im.onerror = function () { if (im.parentNode) im.parentNode.replaceChild(document.createTextNode(name), im); };
      im.src = flagSrc(code);
      return im;
    }

    /* places are grouped by country: the caption and the list below count countries, not places */
    var byCountry = {}, names = [];
    list.forEach(function (c) {
      var code = c.code || byName[String(c.name).toLowerCase()];
      var nm = (code && world.countries[code]) ? world.countries[code][2] : c.name;
      var key = String(code || nm).toUpperCase();
      if (!byCountry[key]) { byCountry[key] = { name: nm, count: 0, cities: [], regions: [] }; names.push(key); }
      byCountry[key].count += c.count;
      var known = (c.regions || []).filter(function (r) { return r && r.name && !/unknown/i.test(r.name); });
      if (known.length) byCountry[key].regions = known;
      if (c.lat != null && c.lon != null && String(c.name).indexOf(',') > 0) {
        var cn0 = String(c.name).split(',')[0].trim(), cs = byCountry[key].cities, hit = null;
        cs.forEach(function (x) { if (x.name === cn0) hit = x; });
        if (!hit) { hit = { name: cn0, count: 0, details: [] }; cs.push(hit); }
        hit.count += c.count;
        if (c.detail) hit.details.push(c.detail + (c.count > 1 ? ' (' + c.count + ')' : ''));
      }
    });
    names.sort(function (a, b) { return byCountry[b].count - byCountry[a].count || byCountry[a].name.localeCompare(byCountry[b].name); });

    var recentBy = {};
    ((data && data.recent) || []).forEach(function (r) {
      var code = r.code || byName[String(r.name).toLowerCase()];
      var key = String(code || r.name).toUpperCase();
      recentBy[key] = (recentBy[key] || 0) + r.count;
    });
    var info = document.createElement('p');
    info.className = 'pv-vmap-info';
    var defaultText = total ? total + ' visitors from ' + names.length + (names.length === 1 ? ' country' : ' countries') : 'Visitor map';
    info.textContent = defaultText;
    function say(c) {
      var code = codeOf(c), w = world.countries[code], parts = String(c.name).split(',');
      info.textContent = '';
      if (parts.length > 1) info.appendChild(document.createTextNode(parts.slice(0, -1).join(',').trim() + ' '));
      info.appendChild(flag(code, w ? w[2] : parts[parts.length - 1].trim()));
      info.appendChild(document.createTextNode(': ' + c.count + (c.count === 1 ? ' visitor' : ' visitors')));
    }

    /* every place that gets a dot: [lat, lon] from its own coordinates, else the middle of its country */
    var max = list.reduce(function (m, c) { return Math.max(m, c.count); }, 1);
    var places = [];
    list.forEach(function (c) {
      var p = (c.lat != null && c.lon != null) ? [c.lat, c.lon] : (world.countries[c.code] || world.countries[byName[String(c.name).toLowerCase()]]);
      if (p) places.push({ c: c, lat: p[0], lon: p[1], k: Math.sqrt(c.count / max), recent: !!c.recent });
    });

    /* ---------- flat map (SVG) ---------- */
    var svg = el('svg', { viewBox: '0 6 360 148', role: 'img', 'aria-label': 'Map of visitor countries', preserveAspectRatio: 'xMidYMid meet' });
    svg.appendChild(el('path', { d: world.path, 'class': 'pv-vmap-land' }));
    var dots = [], active = null;
    places.forEach(function (pl) {
      var r = 2.5;   /* every dot the same size */
      var cx = pl.lon + 180, cy = 90 - pl.lat;
      var g = el('g', { 'class': 'pv-vmap-dot', tabindex: '0' });
      var hitC = el('circle', { cx: cx, cy: cy, r: Math.max(r + 4, 7), 'class': 'pv-vmap-hit' });
      var ptC = el('circle', { cx: cx, cy: cy, r: r, 'class': 'pv-vmap-pt' + (pl.recent ? ' now' : '') });
      var ringC = pl.recent ? el('circle', { cx: cx, cy: cy, r: r, 'class': 'pv-vmap-ring' }) : null;   /* orange pulse = someone visited lately */
      g.appendChild(hitC); if (ringC) g.appendChild(ringC); g.appendChild(ptC);
      var lab = null;
      if (pl.c.lat != null && pl.c.lon != null) {
        /* only a place with a city gets a name at its dot; the countries are named on the map itself */
        lab = el('text', { x: cx, y: cy, 'class': 'pv-vmap-label', 'pointer-events': 'none' });
        lab.textContent = String(pl.c.name).split(',')[0];
        lab.style.display = 'none';
        g.appendChild(lab);
      }
      dots.push({ hit: hitC, ring: ringC, pt: ptC, hr: Math.max(r + 4, 7), r: r, lab: lab, cx: cx, cy: cy, pri: pl.c.count, code: codeOf(pl.c), cn: (world.countries[pl.c.code] ? world.countries[pl.c.code][2] : String(pl.c.name).split(',').pop().trim()) });
      function show() { if (active) active.classList.remove('on'); active = g; g.classList.add('on'); say(pl.c); }
      g.addEventListener('mouseenter', show);
      g.addEventListener('focus', show);
      g.addEventListener('click', function (e) { e.stopPropagation(); show(); });
      svg.appendChild(g);
    });
    var clabs = [];
    names.forEach(function (k) {
      var w = world.countries[k];
      if (!w) return;
      var fl = el('g', { 'pointer-events': 'none', role: 'img', 'aria-label': byCountry[k].name });
      var im = el('image', { href: flagSrc(k), width: 1.5, height: 1, preserveAspectRatio: 'none' });
      var edge = el('rect', { width: 1.5, height: 1, 'class': 'pv-vmap-flagedge' });
      fl.appendChild(im); fl.appendChild(edge); svg.appendChild(fl);
      var lb = { g: fl, im: im, edge: edge, ratio: 1.5, x: w[1] + 180, y: 90 - w[0] };
      clabs.push(lb);
      var probe = new Image();   /* flags have different shapes: use the real one */
      probe.onload = function () {
        lb.ratio = probe.naturalWidth / probe.naturalHeight;
        im.setAttribute('width', lb.ratio); edge.setAttribute('width', lb.ratio);
        if (mode === 'map') apply();
      };
      probe.src = flagSrc(k);
    });
    var dorder = dots.filter(function (d) { return d.lab; }).sort(function (a, b) { return b.pri - a.pri; });
    function clearDot() { if (active) active.classList.remove('on'); active = null; info.textContent = defaultText; }
    svg.addEventListener('mouseleave', clearDot);
    svg.addEventListener('click', clearDot);

    var W = 360, H = 144, X0 = 0, Y0 = 2, MAXZ = 200;   /* latitude 88 N to 56 S: a little room above the Arctic, no empty sea far south */
    /* the frame always keeps one shape (ASPECT = height / width), whatever the zoom;
       at zoom 1 it shows the whole world */
    var ASPECT = H / W;
    var z = 1, cxv = 106 + 180, cyv = Y0 + H / 2, moved = false;
    function vh(zz) { return H / zz; }
    function vw(zz) { return vh(zz) / ASPECT; }
    function apply() {
      var w = vw(z), h = vh(z);
      svg.style.aspectRatio = w + ' / ' + h;
      cxv = Math.min(X0 + W - w / 2, Math.max(X0 + w / 2, cxv));
      cyv = Math.min(Y0 + H - h / 2, Math.max(Y0 + h / 2, cyv));
      svg.setAttribute('viewBox', (cxv - w / 2) + ' ' + (cyv - h / 2) + ' ' + w + ' ' + h);
      var k = 1 / z;   /* dots keep the same size on screen, so they never hide the place when zoomed in */
      var boxes = [];
      function free(b) {
        for (var i = 0; i < boxes.length; i++) { var o = boxes[i]; if (b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]) return false; }
        boxes.push(b); return true;
      }
      /* country flags first, then the city names (most visitors first); a name that would sit on another one stays hidden until you zoom in */
      clabs.forEach(function (c) {
        var s = Math.min(9, 5.4 * Math.pow(z, 0.45)) / z, y = c.y - 3.2 / z * Math.min(z, 2.2) - 2.2 / z, ww = c.ratio * s;
        c.g.setAttribute('transform', 'translate(' + (c.x - ww / 2) + ' ' + (y - s) + ') scale(' + s + ')');
        var on = free([c.x - ww / 2, y - s, c.x + ww / 2, y]);
        c.g.style.display = on ? '' : 'none';
      });
      dots.forEach(function (d) {
        d.pt.setAttribute('r', d.r * k); d.hit.setAttribute('r', d.hr * k);
        if (d.ring) d.ring.setAttribute('r', d.r * k);
      });
      dorder.forEach(function (d) {
        var fs = Math.min(13, 5.2 * Math.pow(z, 0.55)) / z;   /* the name grows a little when you zoom in */
        var x = d.cx + d.r * k + 1.5 / z, y = d.cy + 1.6 / z, ww = d.lab.textContent.length * 0.6 * fs;
        d.lab.setAttribute('x', x); d.lab.setAttribute('y', y);
        d.lab.style.fontSize = fs + 'px'; d.lab.style.strokeWidth = (fs * 0.28) + 'px';
        d.lab.style.display = free([x, y - fs * 0.9, x + ww, y + fs * 0.3]) ? '' : 'none';
      });
      var near = null, nd = 1e9;
      dots.forEach(function (d) { var q = (d.cx - cxv) * (d.cx - cxv) + (d.cy - cyv) * (d.cy - cyv); if (q < nd) { nd = q; near = d; } });
      if (near && z >= 2.5) { if (where.getAttribute('data-c') !== near.cn) { where.setAttribute('data-c', near.cn); where.textContent = ''; where.appendChild(flag(near.code, near.cn)); } where.style.display = mode === 'map' ? '' : 'none'; } else where.style.display = 'none';
      svg.style.touchAction = z > 1 ? 'none' : 'pan-y';
      svg.style.cursor = 'grab';
      bIn.disabled = z >= MAXZ; bOut.disabled = z <= 1;
    }
    function zoomAt(f, px, py) {
      var nz = Math.min(MAXZ, Math.max(1, z * f));
      if (nz === z) return;
      if (px == null) { px = cxv; py = cyv; }
      var rx = vw(nz) / vw(z), ry = vh(nz) / vh(z);
      cxv = px - (px - cxv) * rx; cyv = py - (py - cyv) * ry;
      z = nz; apply();
    }
    function toMap(e) {
      var b = svg.getBoundingClientRect(), w = vw(z), h = vh(z);
      return [cxv - w / 2 + (e.clientX - b.left) / b.width * w, cyv - h / 2 + (e.clientY - b.top) / b.height * h];
    }
    function mkBtn(txt, label, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', label); b.title = label;
      b.addEventListener('click', function (e) { e.stopPropagation(); fn(); });
      return b;
    }
    function gzoom(f) {
      gz = Math.min(GMAX, Math.max(1, gz * f));
      bIn.disabled = gz >= GMAX; bOut.disabled = gz <= 1;
      if (!running) drawGlobe();
    }
    var bIn = mkBtn('+', 'Zoom in', function () { if (mode === 'globe') gzoom(1.6); else zoomAt(1.6); });
    var bOut = mkBtn('−', 'Zoom out', function () { if (mode === 'globe') gzoom(1 / 1.6); else zoomAt(1 / 1.6); });
    var ctl = document.createElement('div');
    ctl.className = 'pv-vmap-zoom';
    ctl.appendChild(bIn); ctl.appendChild(bOut);
    svg.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && !e.metaKey) return;     /* plain wheel keeps scrolling the page */
      e.preventDefault();
      var p = toMap(e); zoomAt(e.deltaY < 0 ? 1.3 : 1 / 1.3, p[0], p[1]);
    }, { passive: false });
    svg.addEventListener('dblclick', function (e) { var p = toMap(e); zoomAt(2, p[0], p[1]); });
    svg.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      var sx = e.clientX, sy = e.clientY, ox = cxv, oy = cyv, b = svg.getBoundingClientRect();
      moved = false;
      function mv(ev) {
        var dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        moved = true; svg.style.cursor = 'grabbing';
        cxv = ox - dx / b.width * vw(z); cyv = oy - dy / b.height * vh(z); apply();
      }
      function up() {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        svg.style.cursor = 'grab';
        setTimeout(function () { moved = false; }, 0);
      }
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    svg.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);

    /* ---------- globe (canvas, orthographic projection) ---------- */
    var canvas = document.createElement('canvas');
    canvas.className = 'pv-vmap-globe';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Rotating globe of visitor places');
    var ctx = canvas.getContext && canvas.getContext('2d');
    var rings = [];                                   /* land outline as rings of [lat, lon] in radians */
    (function () {
      var cur = null, re = /([MLZ])|(-?\d*\.?\d+)/g, m, nums = [], cmd = '';
      function flush() { if (cur && cur.length > 2) rings.push(cur); }
      var tokens = [];
      while ((m = re.exec(world.path))) tokens.push(m[1] || parseFloat(m[2]));
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i];
        if (t === 'M') { flush(); cur = []; cmd = 'M'; }
        else if (t === 'L') { cmd = 'L'; }
        else if (t === 'Z') { flush(); cur = null; }
        else if (cur) {
          var x = t, y = tokens[++i];
          cur.push([(90 - y) * Math.PI / 180, (x - 180) * Math.PI / 180]);
        }
      }
      flush();
    })();
    var lon0 = 100 * Math.PI / 180, lat0 = 22 * Math.PI / 180;     /* start looking at Asia */
    var gdots = places.map(function (pl) { return { pl: pl, lat: pl.lat * Math.PI / 180, lon: pl.lon * Math.PI / 180, sx: 0, sy: 0, vis: false, r: 0 }; });
    var gW = 0, gR = 0, gR0 = 0, gz = 1, GMAX = 60, gcx = 0, gcy = 0, dpr = 1;
    var running = false, dragging = false, inView = true, raf = 0, last = 0, hoverDot = null;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    function sizeGlobe() {
      var w = canvas.clientWidth || 260;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      if (w === gW && canvas.width === Math.round(w * dpr)) return;
      gW = w;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * 0.98 * dpr);
      gR0 = w * 0.43; gcx = w / 2; gcy = w * 0.46;
    }
    function proj(lat, lon) {
      var dl = lon - lon0, cl = Math.cos(lat), sl = Math.sin(lat);
      var c = Math.sin(lat0) * sl + Math.cos(lat0) * cl * Math.cos(dl);
      return { x: cl * Math.sin(dl), y: Math.cos(lat0) * sl - Math.sin(lat0) * cl * Math.cos(dl), c: c };
    }
    function drawGlobe() {
      if (!ctx) return;
      sizeGlobe(); gR = gR0 * gz;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, gW, gW);
      /* soft shadow under the globe */
      ctx.save();
      ctx.translate(gcx, gcy + gR + gW * 0.045); ctx.scale(1, 0.12);
      var sh = ctx.createRadialGradient(0, 0, 0, 0, 0, gR * 0.85);
      sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(0, 0, gR * 0.85, 0, 6.2832); ctx.fill();
      ctx.restore();
      /* sea: white sphere with a little shading */
      var g = ctx.createRadialGradient(gcx - gR * 0.35, gcy - gR * 0.4, gR * 0.1, gcx, gcy, gR);
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#f4f7fa'); g.addColorStop(1, '#cfd8e0');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(gcx, gcy, gR, 0, 6.2832); ctx.fill();
      /* land */
      ctx.save();
      ctx.beginPath(); ctx.arc(gcx, gcy, gR, 0, 6.2832); ctx.clip();
      ctx.beginPath();
      for (var i = 0; i < rings.length; i++) {
        var ring = rings[i], any = false, pts = [];
        for (var j = 0; j < ring.length; j++) {
          var p = proj(ring[j][0], ring[j][1]);
          if (p.c > 0) any = true; else { var l = Math.sqrt(p.x * p.x + p.y * p.y) || 1; p.x /= l; p.y /= l; }
          pts.push(p);
        }
        if (!any) continue;
        for (j = 0; j < pts.length; j++) {
          var X = gcx + gR * pts[j].x, Y = gcy - gR * pts[j].y;
          if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
        }
        ctx.closePath();
      }
      ctx.fillStyle = '#3bb4f7'; ctx.fill();
      ctx.lineWidth = 0.5; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
      /* light on the left, a little dark on the right edge */
      var sh2 = ctx.createRadialGradient(gcx - gR * 0.35, gcy - gR * 0.4, gR * 0.2, gcx, gcy, gR * 1.02);
      sh2.addColorStop(0, 'rgba(255,255,255,0)'); sh2.addColorStop(1, 'rgba(20,50,90,.28)');
      ctx.fillStyle = sh2; ctx.fillRect(gcx - gR, gcy - gR, gR * 2, gR * 2);
      ctx.restore();
      /* dots (only the ones on the near side) */
      gdots.forEach(function (d) {
        var p = proj(d.lat, d.lon);
        d.vis = p.c > 0.02; d.sx = gcx + gR * p.x; d.sy = gcy - gR * p.y;
        d.r = 3.5;   /* every dot the same size */
        if (!d.vis) return;
        ctx.beginPath(); ctx.arc(d.sx, d.sy, d.r + (d === hoverDot ? 1.5 : 0), 0, 6.2832);
        ctx.fillStyle = d.pl.recent ? '#ff8c00' : (d === hoverDot ? '#7bff7b' : '#0f9d0f'); ctx.fill();
        ctx.lineWidth = 1; ctx.strokeStyle = '#fff'; ctx.stroke();
        if (d.pl.recent) {      /* pulse */
          var ph = (Date.now() % 1800) / 1800;
          ctx.beginPath(); ctx.arc(d.sx, d.sy, d.r + 2 + ph * 9, 0, 6.2832);
          ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,140,0,' + (0.7 * (1 - ph)) + ')'; ctx.stroke();
        }
      });
    }
    function tick(t) {
      raf = 0;
      if (!running) return;
      var dt = last ? Math.min(0.1, (t - last) / 1000) : 0;
      last = t;
      if (!dragging && !hoverDot && !still) lon0 += dt * 14 * Math.PI / 180;   /* about 14 degrees a second */
      drawGlobe();
      raf = requestAnimationFrame(tick);
    }
    function startGlobe() { if (running || !ctx) return; running = true; last = 0; if (!raf) raf = requestAnimationFrame(tick); }
    function stopGlobe() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
    function pick(e) {
      var b = canvas.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top, best = null, bd = 14;
      gdots.forEach(function (d) {
        if (!d.vis) return;
        var dd = Math.sqrt((d.sx - mx) * (d.sx - mx) + (d.sy - my) * (d.sy - my));
        if (dd < Math.max(bd, d.r + 4) && (!best || dd < bd)) { best = d; bd = dd; }
      });
      return best;
    }
    canvas.addEventListener('pointermove', function (e) {
      if (dragging) return;
      var d = pick(e);
      if (d !== hoverDot) { hoverDot = d; if (d) say(d.pl.c); else info.textContent = defaultText; if (!running) drawGlobe(); }
      canvas.style.cursor = d ? 'pointer' : 'grab';
    });
    canvas.addEventListener('pointerleave', function () { if (hoverDot) { hoverDot = null; info.textContent = defaultText; } });
    canvas.addEventListener('pointerdown', function (e) {
      var sx = e.clientX, sy = e.clientY, l0 = lon0, a0 = lat0, did = false;
      dragging = true; canvas.style.cursor = 'grabbing';
      function mv(ev) {
        var dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!did && Math.abs(dx) + Math.abs(dy) < 4) return;
        did = true;
        lon0 = l0 - dx / gR; lat0 = Math.max(-1.2, Math.min(1.2, a0 + dy / gR));
        if (!running) drawGlobe();
      }
      function up(ev) {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        dragging = false; canvas.style.cursor = 'grab';
        if (!did) { var d = pick(ev); hoverDot = d; if (d) say(d.pl.c); else info.textContent = defaultText; }   /* a tap on a phone */
      }
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    canvas.style.touchAction = 'pan-y';
    canvas.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault(); gzoom(e.deltaY < 0 ? 1.3 : 1 / 1.3);
    }, { passive: false });
    canvas.addEventListener('dblclick', function () { gzoom(2); });

    /* ---------- switch between the two looks ---------- */
    var mode = 'map';
    var stage = document.createElement('div');
    stage.className = 'pv-vmap-stage';
    stage.appendChild(svg); stage.appendChild(ctl); stage.appendChild(canvas);
    /* when zoomed in the middle of the country is out of sight, so its flag is also shown in the corner */
    var where = document.createElement('div');
    where.style.cssText = 'position:absolute;top:6px;left:6px;z-index:3;display:none;padding:2px 9px;border-radius:10px;background:rgba(255,255,255,.9);color:#0b2a45;font:700 12px/1.5 Roboto,system-ui,sans-serif;pointer-events:none';
    stage.appendChild(where);

    var bar = document.createElement('div');
    bar.className = 'pv-vmap-modes';
    var modeBtns = {};
    [['map', 'Map'], ['globe', 'Globe']].forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = m[1]; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { setMode(m[0]); });
      modeBtns[m[0]] = b; bar.appendChild(b);
    });
    function setMode(m) {
      mode = m; store('pv-vmap-mode', m);
      var flat = m === 'map';
      svg.style.display = flat ? '' : 'none';
      if (!flat) { bIn.disabled = gz >= GMAX; bOut.disabled = gz <= 1; where.style.display = 'none'; }
      canvas.style.display = flat ? 'none' : 'block';
      Object.keys(modeBtns).forEach(function (k) { modeBtns[k].setAttribute('aria-pressed', k === m ? 'true' : 'false'); });
      info.textContent = defaultText; hoverDot = null;
      if (flat) { stopGlobe(); apply(); }
      else { sizeGlobe(); drawGlobe(); if (inView && !document.hidden) startGlobe(); }
    }
    /* the globe only spins while it can be seen */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        inView = es[0].isIntersecting;
        if (mode === 'globe') { if (inView && !document.hidden) startGlobe(); else stopGlobe(); }
      }).observe(stage);
    }
    document.addEventListener('visibilitychange', function () {
      if (mode !== 'globe') return;
      if (document.hidden) stopGlobe(); else if (inView) startGlobe();
    });
    window.addEventListener('resize', function () { if (mode === 'globe') { sizeGlobe(); if (!running) drawGlobe(); } });

    var main = document.createElement('div');
    main.className = 'pv-vmap-main';
    main.appendChild(bar);
    main.appendChild(stage);
    main.appendChild(info);
    var key = document.createElement('p');   /* what the orange dot means */
    key.className = 'pv-vmap-info';   /* same colour as the line above it */
    key.style.cssText = 'margin:2px 0 0;font-size:12px';
    key.innerHTML = '<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:#ff8c00;box-shadow:0 0 0 3px rgba(255,140,0,.35);margin:0 7px 0 2px;vertical-align:middle"></span>Recent visitor (24h)';
    main.appendChild(key);
    var more = document.createElement('a');   /* shortcut to the mapmyvisitors page with the places of the visitors */
    more.href = 'https://mapmyvisitors.com/web/1c9yt'; more.target = '_blank'; more.rel = 'noopener';
    more.textContent = 'Visitor details \u2197';
    more.style.cssText = 'display:inline-block;margin-top:2px;font-size:12px;color:inherit;opacity:.85;text-decoration:underline;text-underline-offset:3px';
    main.appendChild(more);
    wrap.appendChild(main);

    /* ---------- country list, most visitors first; click a country to open its cities ---------- */
    if (names.length) {
      var side = document.createElement('div');
      side.className = 'pv-vmap-side';
      var head = document.createElement('p');
      head.className = 'pv-vmap-head';
      head.textContent = 'Visitors by country';
      side.appendChild(head);
      var ul = document.createElement('ul');
      ul.className = 'pv-vmap-list';
      var panel = document.createElement('p');          /* cities of the country that was clicked, in one line */
      panel.className = 'pv-vmap-cities';
      panel.hidden = true;
      var openLi = null;
      names.forEach(function (k) {
        var cities = byCountry[k].cities.sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
        var li = document.createElement('li');
        li.className = 'pv-vmap-country';
        var code = world.countries[k] ? k : '';
        var n = document.createElement('span'); n.appendChild(flag(code, byCountry[k].name));
        var v = document.createElement('b'); v.textContent = byCountry[k].count;
        li.appendChild(n); li.appendChild(v);
        ul.appendChild(li);
        var regions = byCountry[k].regions || [];
        if (cities.length || regions.length) {
          li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-expanded', 'false'); li.classList.add('has-cities');
          var toggle = function () {
            var open = li.getAttribute('aria-expanded') !== 'true';
            if (openLi && openLi !== li) openLi.setAttribute('aria-expanded', 'false');
            li.setAttribute('aria-expanded', open ? 'true' : 'false');
            openLi = open ? li : null;
            panel.hidden = !open;
            if (open) {
              var txt = ':  ' + cities.map(function (ct) {
                return ct.name + (ct.details.length ? ' \u2013 ' + ct.details.join(', ') : '') + ' ' + ct.count;
              }).join('   \u00B7   ');
              if (regions.length) txt += (cities.length ? '\n' : '') + 'Regions (live): ' + regions.map(function (r) { return r.name + ' ' + r.count; }).join('   \u00B7   ');
              panel.textContent = '';
              panel.appendChild(flag(code, byCountry[k].name));
              panel.appendChild(document.createTextNode(txt));
            }
          };
          li.addEventListener('click', toggle);
          li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
        }
      });
      side.appendChild(ul);
      side.appendChild(panel);
      /* who visited lately (last 24 hours): the cities their browsers reported, plus countries whose city is not known */
      var rItems = [];
      var rGroups = {};   /* the same places that have an orange dot, grouped by country (A-Z), cities A-Z inside each country */
      list.forEach(function (c) {
        if (!c.recent) return;
        var hasCity = c.lat != null && c.lon != null, parts = String(c.name).split(','), country = hasCity ? parts[parts.length - 1].trim() : c.name;
        (rGroups[country] = rGroups[country] || []).push({ city: hasCity ? parts[0].trim() : '', n: c.rcount || c.count });
      });
      Object.keys(rGroups).sort(function (a, b) { return a.localeCompare(b); }).forEach(function (country) {
        var g = rGroups[country].sort(function (a, b) { return a.city.localeCompare(b.city); }), total = g.reduce(function (s, x) { return s + x.n; }, 0);
        var named = g.filter(function (x) { return x.city; });
        rItems.push({ name: country, code: byName[country.toLowerCase()] || '', txt: ' ' + total + (named.length ? ' (' + g.map(function (x) { return (x.city || 'other') + ' ' + x.n; }).join(', ') + ')' : '') });
      });
      if (rItems.length) {
        var rec = document.createElement('p');
        rec.className = 'pv-vmap-recent';
        var dot = document.createElement('span'); dot.textContent = '\u25CF '; dot.style.color = '#ff8c00';
        var strong = document.createElement('b'); strong.textContent = 'Recent visitors (24h): ';
        rec.appendChild(dot); rec.appendChild(strong);
        rItems.forEach(function (it, i) {
          if (i) rec.appendChild(document.createTextNode('  \u00B7  '));
          rec.appendChild(flag(it.code, it.name));
          rec.appendChild(document.createTextNode(it.txt));
        });
        side.appendChild(rec);
      }
      wrap.appendChild(side);
    }

    box.innerHTML = '';
    box.appendChild(wrap);
    setMode(store('pv-vmap-mode') === 'map' || !ctx ? 'map' : 'globe');
  }

  var base = 'assets/data/';
  Promise.all([
    window.VISITOR_WORLD ? Promise.resolve() : load(base + 'world-map.js'),
    fetch(base + 'visitors.json?t=' + Date.now()).then(function (r) { return r.ok ? r.json() : { countries: [], total: 0 }; }).catch(function () { return { countries: [], total: 0 }; }),
    fetch(base + 'visitors-seed.json?t=' + Date.now()).then(function (r) { return r.ok ? r.json() : { countries: [] }; }).catch(function () { return { countries: [] }; })
  ]).then(function (res) {
    /* earlier visitors (typed in by hand in visitors-seed.json) are added to the live GoatCounter numbers */
    var merged = {}, order = [];
    (res[2].countries || []).concat(res[1].countries || []).forEach(function (c) {
      var key = (c.lat != null && c.lon != null) ? c.lat + ',' + c.lon + (c.detail ? '|' + c.detail : '') : String(c.code || c.name).toUpperCase();
      if (!merged[key]) {
        var wc = (c.lat == null && c.code && window.VISITOR_WORLD) ? window.VISITOR_WORLD.countries[c.code] : null;   /* a dot without a city is named after its country */
        merged[key] = { code: c.code, name: wc ? wc[2] : c.name, lat: c.lat, lon: c.lon, detail: c.detail, count: 0 }; order.push(key);
      }
      if (c.regions && c.regions.length) merged[key].regions = c.regions;
      merged[key].count += c.count;
      if (c.seen && !(merged[key].seen > c.seen)) merged[key].seen = c.seen;      /* optional: when a hand-typed visitor came, so it stays orange for 24 hours */
    });
    /* cities the visitors' browsers reported (live): they have a place on the map, so take them off the country-level dot */
    var liveCountry = {}, cityTotal = {};
    (res[1].countries || []).forEach(function (c) { if (c.code) liveCountry[c.code] = c.count; });
    (res[1].cities || []).forEach(function (c) {
      var w = window.VISITOR_WORLD && window.VISITOR_WORLD.countries[c.code];
      if (!w || c.lat == null || c.lon == null || !(c.count > 0)) return;
      var key = c.lat + ',' + c.lon;
      if (!merged[key]) { merged[key] = { code: c.code, name: c.city + ', ' + w[2], lat: c.lat, lon: c.lon, count: 0 }; order.push(key); }
      merged[key].count += c.count;
      cityTotal[c.code] = (cityTotal[c.code] || 0) + c.count;
    });
    Object.keys(cityTotal).forEach(function (code) {
      var cut2 = Math.min(cityTotal[code], liveCountry[code] || 0);
      if (merged[code]) merged[code].count -= cut2;
    });
    var list = order.map(function (k) { return merged[k]; }).filter(function (c) { return c.count > 0; });
    list.sort(function (a, b) { return b.count - a.count; });
    var total = list.reduce(function (s, c) { return s + c.count; }, 0);
    /* the last-7-days numbers must follow the same corrections as the totals: take off the own visits (negative seed lines) and never exceed the country total */
    var cut = {}, sum = {};
    (res[2].countries || []).forEach(function (c) { if (c.count < 0 && c.code) cut[c.code] = (cut[c.code] || 0) + c.count; });
    list.forEach(function (c) { if (c.code) sum[c.code] = (sum[c.code] || 0) + c.count; });
    var recent = (res[1].recent || []).map(function (r) {
      var n = r.count + (cut[r.code] || 0);
      n = Math.min(n, sum[r.code] != null ? sum[r.code] : n);
      return { code: r.code, name: r.name, count: n };
    }).filter(function (r) { return r.count > 0; });
    /* orange = somebody visited lately (last 24 hours): a city reported by a visitor's browser, or the middle of a country for a visit whose city is unknown */
    var rcKey = {}, rcCode = {};
    (res[1].recent_cities || []).forEach(function (c) { rcKey[c.lat + ',' + c.lon] = c.count; });
    recent.forEach(function (r) { if (r.code) rcCode[r.code] = r.count; });
    list.forEach(function (c) {
      if (c.seen && Date.now() - Date.parse(c.seen) < 864e5) { c.recent = true; c.rcount = c.count; }
      if (c.lat != null && c.lon != null) { if (rcKey[c.lat + ',' + c.lon]) { c.recent = true; c.rcount = rcKey[c.lat + ',' + c.lon]; } }
      else if (c.code && rcCode[c.code]) { c.recent = true; c.rcount = Math.min(c.count, rcCode[c.code]); }
    });
    if (window.VISITOR_WORLD) build(window.VISITOR_WORLD, { countries: list, total: total, recent: recent, recent_cities: res[1].recent_cities || [], updated: res[1].updated });
  }).catch(function () { /* the map is optional; the footer simply stays empty */ });
})();
