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
    function flagSrc(code) {
      var normalized = String(code).toLowerCase();
      return 'assets/images/flags/' + normalized + (normalized === 'ir' ? '.svg' : '.png');
    }
    function flag(code, name) {
      if (!code) return document.createTextNode(name);
      var wrap = document.createElement('span');
      wrap.className = 'pv-flag-wrap';
      wrap.setAttribute('data-tooltip', name);
      var im = document.createElement('img');
      im.className = 'pv-flag'; im.alt = name;
      im.onerror = function () { if (im.parentNode) im.parentNode.replaceChild(document.createTextNode(name), im); };
      im.src = flagSrc(code);
      wrap.appendChild(im);
      return wrap;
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
      /* city names (most visitors first); a name that would sit on another one stays hidden until you zoom in */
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
      if (!flat) { bIn.disabled = gz >= GMAX; bOut.disabled = gz <= 1; }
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
    /* "Visitor details", opened under the map by its button: places, latest visits, visits per day, pages, browsers. Nothing here has IP addresses. */
    var WORDS = {
      en: { open: 'Visitor details', country: 'Country', city: 'City', n: 'Visitors', other: 'Not specified', recent: 'Recent visitor (24h)', total: 'Total', own: 'IP list (only you see this)',
        today: 'Today', yest: 'Yesterday', d7: 'Last 7 days', d30: 'Last 30 days', people: 'Visitors in total', lands: 'Countries', chart: 'Page visits per day', latest: 'Latest visits', time: 'Time', places: 'Countries and cities', pages: 'Pages', browsers: 'Browsers', systems: 'Systems',
        note: 'Today, yesterday, 7 and 30 days count page visits: a visitor who opens two pages counts twice. Times are in your time zone, to the hour. This list shows no IP addresses.' },
      vi: { open: 'Chi ti\u1EBFt kh\u00E1ch truy c\u1EADp', country: 'Qu\u1ED1c gia', city: 'Th\u00E0nh ph\u1ED1', n: 'S\u1ED1 kh\u00E1ch', other: 'Kh\u00F4ng r\u00F5', recent: 'Kh\u00E1ch g\u1EA7n \u0111\u00E2y (24 gi\u1EDD)', total: 'T\u1ED5ng', own: 'Danh s\u00E1ch IP (ch\u1EC9 b\u1EA1n th\u1EA5y)',
        today: 'H\u00F4m nay', yest: 'H\u00F4m qua', d7: '7 ng\u00E0y qua', d30: '30 ng\u00E0y qua', people: 'T\u1ED5ng s\u1ED1 kh\u00E1ch', lands: 'Qu\u1ED1c gia', chart: 'L\u01B0\u1EE3t xem trang m\u1ED7i ng\u00E0y', latest: 'L\u01B0\u1EE3t gh\u00E9 g\u1EA7n nh\u1EA5t', time: 'Th\u1EDDi gian', places: 'Qu\u1ED1c gia v\u00E0 th\u00E0nh ph\u1ED1', pages: 'Trang', browsers: 'Tr\u00ECnh duy\u1EC7t', systems: 'H\u1EC7 \u0111i\u1EC1u h\u00E0nh',
        note: 'H\u00F4m nay, h\u00F4m qua, 7 v\u00E0 30 ng\u00E0y t\u00EDnh theo l\u01B0\u1EE3t xem trang: m\u1ED9t kh\u00E1ch m\u1EDF hai trang \u0111\u01B0\u1EE3c t\u00EDnh hai l\u01B0\u1EE3t. Th\u1EDDi gian theo m\u00FAi gi\u1EDD c\u1EE7a b\u1EA1n, ch\u00EDnh x\u00E1c \u0111\u1EBFn gi\u1EDD. Danh s\u00E1ch n\u00E0y kh\u00F4ng hi\u1EC3n th\u1ECB \u0111\u1ECBa ch\u1EC9 IP.' },
      ko: { open: '\uBC29\uBB38\uC790 \uC0C1\uC138', country: '\uAD6D\uAC00', city: '\uB3C4\uC2DC', n: '\uBC29\uBB38\uC790 \uC218', other: '\uBBF8\uD655\uC778', recent: '\uCD5C\uADFC \uBC29\uBB38\uC790 (24\uC2DC\uAC04)', total: '\uD569\uACC4', own: 'IP \uBAA9\uB85D (\uBCF8\uC778\uC5D0\uAC8C\uB9CC \uD45C\uC2DC)',
        today: '\uC624\uB298', yest: '\uC5B4\uC81C', d7: '\uCD5C\uADFC 7\uC77C', d30: '\uCD5C\uADFC 30\uC77C', people: '\uCD1D \uBC29\uBB38\uC790', lands: '\uAD6D\uAC00', chart: '\uC77C\uBCC4 \uD398\uC774\uC9C0 \uBC29\uBB38', latest: '\uCD5C\uADFC \uBC29\uBB38', time: '\uC2DC\uAC04', places: '\uAD6D\uAC00 \uBC0F \uB3C4\uC2DC', pages: '\uD398\uC774\uC9C0', browsers: '\uBE0C\uB77C\uC6B0\uC800', systems: '\uC6B4\uC601\uCCB4\uC81C',
        note: '\uC624\uB298, \uC5B4\uC81C, 7\uC77C, 30\uC77C\uC740 \uD398\uC774\uC9C0 \uBC29\uBB38 \uC218\uC785\uB2C8\uB2E4. \uD55C \uBC29\uBB38\uC790\uAC00 \uB450 \uD398\uC774\uC9C0\uB97C \uC5F4\uBA74 \uB450 \uBC88\uC73C\uB85C \uC9D1\uACC4\uB429\uB2C8\uB2E4. \uC2DC\uAC04\uC740 \uC0AC\uC6A9\uC790\uC758 \uC2DC\uAC04\uB300 \uAE30\uC900\uC774\uBA70 \uC2DC \uB2E8\uC704\uB85C \uD45C\uC2DC\uB429\uB2C8\uB2E4. \uC774 \uD398\uC774\uC9C0\uC5D0\uB294 IP \uC8FC\uC18C\uAC00 \uD45C\uC2DC\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.' }
    };
    var PAGES = {
      'index.html': ['Home', 'Trang ch\u1EE7', '\uD648'], 'index_research.html': ['Research', 'Nghi\u00EAn c\u1EE9u', '\uC5F0\uAD6C'], 'index_publications.html': ['Publications', 'C\u00F4ng b\u1ED1', '\uB17C\uBB38'],
      'index_news.html': ['News', 'Tin t\u1EE9c', '\uC18C\uC2DD'], 'index_cv.html': ['CV', 'L\u00FD l\u1ECBch khoa h\u1ECDc', '\uC774\uB825\uC11C'], 'index_contact.html': ['Contact', 'Li\u00EAn h\u1EC7', '\uC5F0\uB77D\uCC98'],
      'index_research_aerial_robotics.html': ['Aerial Robotics', 'Robot bay', '\uACF5\uC911 \uB85C\uBD07'], 'index_research_aquatic_robotics.html': ['Aquatic Robotics', 'Robot d\u01B0\u1EDBi n\u01B0\u1EDBc', '\uC218\uC911 \uB85C\uBD07'], 'index_research_multilocomotion.html': ['Multi-modal Robots', 'Robot \u0111a ph\u01B0\u01A1ng th\u1EE9c', '\uB2E4\uC911 \uC774\uB3D9 \uB85C\uBD07']
    };
    function lang() { var l = (document.documentElement.lang || 'en').slice(0, 2); return WORDS[l] ? l : 'en'; }
    function mk(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    var page = mk('div'), links = mk('p', 'pv-vd-links'), openBtn = mk('button', 'pv-vd-open');
    page.id = 'pv-visitors'; page.hidden = true;
    openBtn.type = 'button'; openBtn.setAttribute('aria-expanded', 'false'); openBtn.setAttribute('aria-controls', 'pv-visitors');
    openBtn.addEventListener('click', function () {
      page.hidden = !page.hidden;
      openBtn.setAttribute('aria-expanded', page.hidden ? 'false' : 'true');
      labels();
    });
    links.appendChild(openBtn);
    main.appendChild(links);

    function fillPage() {
      var w = WORDS[lang()], L = lang(), dt = data.detail || null, dn = null;
      try { dn = new Intl.DisplayNames([L], { type: 'region' }); } catch (e) { /* English names */ }
      function country(k, fallback) { if (dn && world.countries[k]) { try { return dn.of(k) || fallback; } catch (e) { /* English name */ } } return fallback; }
      function flagImg(k) { var im = mk('img'); im.alt = ''; im.onerror = function () { im.remove(); }; im.src = flagSrc(k); return im; }
      function section(title, cls) { var s = mk('section', 'pv-vp-sec ' + (cls || '')); s.appendChild(mk('h3', '', title)); return s; }
      function table(heads) {
        var tb = mk('table'), hr = mk('tr'), th = mk('thead'), body = mk('tbody'), sc = mk('div', 'pv-vp-scroll');
        heads.forEach(function (s) { var c = mk('th', '', s); c.scope = 'col'; hr.appendChild(c); });
        th.appendChild(hr); tb.appendChild(th); tb.appendChild(body); sc.tabIndex = 0; sc.appendChild(tb);
        return { box: sc, table: tb, body: body };
      }
      function day(iso, o) { return new Intl.DateTimeFormat(L, Object.assign({ month: 'short', day: 'numeric' }, o)).format(new Date(iso)); }
      function recentDot() { var d = mk('i', 'pv-vd-dot'); d.title = w.recent; d.setAttribute('role', 'img'); d.setAttribute('aria-label', w.recent); return d; }
      page.textContent = '';

      /* numbers at the top */
      var tiles = mk('dl', 'pv-vp-tiles');
      function tile(name, n) { var d = mk('div'); d.appendChild(mk('dt', '', name)); d.appendChild(mk('dd', '', Number(n).toLocaleString(L))); tiles.appendChild(d); }
      if (dt) {
        var ds = dt.days.map(function (x) { return x.n; }), sum = function (a) { return a.reduce(function (s, x) { return s + x; }, 0); };
        tile(w.today, ds[ds.length - 1]); tile(w.yest, ds[ds.length - 2]); tile(w.d7, sum(ds.slice(-7))); tile(w.d30, sum(ds));
      }
      tile(w.people, total); tile(w.lands, names.length);
      page.appendChild(tiles);
      if (dt) page.appendChild(mk('p', 'pv-vp-note', w.note));

      /* page visits per day */
      if (dt) {
        var sec = section(w.chart), top = Math.max.apply(null, ds.concat(1)), step = 1;
        [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000].some(function (s) { step = s; return s * 4 >= top; });
        var axis = Math.ceil(top / step) * step, plot = mk('div', 'pv-vp-plot'), bars = mk('div', 'pv-vp-bars'), read = mk('table', 'pv-vp-sr');
        for (var g = 0; g <= axis; g += step) { var gl = mk('span', 'pv-vp-grid', g.toLocaleString(L)); gl.style.bottom = (g / axis * 100) + '%'; plot.appendChild(gl); }
        read.appendChild(mk('caption', '', w.chart));
        dt.days.forEach(function (x, i) {
          var b = mk('div', 'pv-vp-bar'), f = mk('i'), label = day(x.d, { timeZone: 'UTC' }), tr = mk('tr');
          f.style.height = (x.n / axis * 100) + '%'; b.setAttribute('data-tip', label + ': ' + x.n); b.appendChild(f);
          if ((dt.days.length - 1 - i) % 7 === 0) b.appendChild(mk('span', '', label));
          bars.appendChild(b);
          tr.appendChild(mk('th', '', label)); tr.appendChild(mk('td', '', x.n)); read.appendChild(tr);
        });
        bars.setAttribute('aria-hidden', 'true');
        plot.appendChild(bars); sec.appendChild(plot); sec.appendChild(read); page.appendChild(sec);
      }

      var two = mk('div', 'pv-vp-two'); page.appendChild(two);
      /* latest visits */
      if (dt && dt.visits.length) {
        var s1 = section(w.latest), t1 = table([w.time, w.city, w.country]);
        dt.visits.forEach(function (v) {
          var tr = mk('tr'), hour = v.t.length > 10, c = mk('td');
          tr.appendChild(mk('td', '', day(v.t, hour ? { hour: 'numeric' } : { timeZone: 'UTC' })));
          tr.appendChild(mk('td', '', v.city + (v.n > 1 ? ' \u00D7' + v.n : '')));
          c.appendChild(flagImg(v.code)); c.appendChild(document.createTextNode(country(v.code, world.countries[v.code] ? world.countries[v.code][2] : v.code)));
          tr.appendChild(c); t1.body.appendChild(tr);
        });
        s1.appendChild(t1.box); two.appendChild(s1);
      }
      /* countries and cities */
      var s2 = section(w.places), t2 = table([w.country, w.city, w.n]);
      t2.table.className = 'pv-vp-places';
      names.forEach(function (k) {
        var rows = {}, order = [];
        list.forEach(function (c) {
          if (String(c.code || byName[String(c.name).toLowerCase()] || c.name).toUpperCase() !== k) return;
          var city = (c.lat != null && c.lon != null && String(c.name).indexOf(',') > 0) ? String(c.name).split(',')[0].trim() : '';
          if (!rows[city]) { rows[city] = { city: city, n: 0, recent: false }; order.push(city); }
          rows[city].n += c.count;
          if (c.recent) rows[city].recent = true;
        });
        order.sort(function (a, b) { return (a ? 0 : 1) - (b ? 0 : 1) || rows[b].n - rows[a].n || a.localeCompare(b); });
        order.forEach(function (c, i) {
          var r = rows[c], tr = mk('tr', i ? '' : 'pv-vp-first');
          if (!i) {
            var td = mk('th'); td.scope = 'row'; td.rowSpan = order.length;
            if (world.countries[k]) td.appendChild(flagImg(k));
            td.appendChild(document.createTextNode(country(k, byCountry[k].name) + ' (' + byCountry[k].count + ')')); tr.appendChild(td);
          }
          var tc = mk('td', r.city ? '' : 'pv-vp-other', r.city || w.other);
          if (r.recent) tc.appendChild(recentDot());
          tr.appendChild(tc); tr.appendChild(mk('td', '', r.n)); t2.body.appendChild(tr);
        });
      });
      s2.appendChild(t2.box);
      if (list.some(function (c) { return c.recent; })) { var nt = mk('p', 'pv-vp-note'); nt.appendChild(recentDot()); nt.appendChild(document.createTextNode(w.recent)); s2.appendChild(nt); }
      two.appendChild(s2);

      /* pages, browsers, systems */
      if (dt) {
        var three = mk('div', 'pv-vp-three'); page.appendChild(three);
        [[w.pages, dt.pages.map(function (x) { var q = PAGES[x.page]; return { name: q ? q[{ en: 0, vi: 1, ko: 2 }[L]] : x.page, count: x.count }; })], [w.browsers, dt.browsers], [w.systems, dt.systems]].forEach(function (it) {
          if (!it[1].length) return;
          var s = section(it[0]), ul = mk('ul', 'pv-vp-rank'), hi = Math.max.apply(null, it[1].map(function (x) { return x.count; }));
          it[1].forEach(function (x) {
            var li = mk('li'), f = mk('i'); f.style.width = (x.count / hi * 100) + '%';
            li.appendChild(mk('span', '', x.name || w.other)); li.appendChild(mk('b', '', x.count.toLocaleString(L))); li.appendChild(f); ul.appendChild(li);
          });
          s.appendChild(ul); three.appendChild(s);
        });
      }
    }

    /* Owner only: the link to the visitor list that has IP addresses is never written here. It is kept in the owner's own browser,
       set once by opening  index.html#visitor-link=<address>  and removed with  index.html#visitor-link=off  */
    var set = /^#visitor-link=(.+)$/.exec(location.hash);
    if (set) {
      try { if (set[1] === 'off') localStorage.removeItem('pv-visitor-link'); else store('pv-visitor-link', decodeURIComponent(set[1])); } catch (e) { /* ignore */ }
      history.replaceState(null, '', location.pathname + location.search);
    }
    var own = store('pv-visitor-link'), more = null;
    if (own && own.indexOf('https://mapmyvisitors.com/') === 0) {
      more = mk('a', 'pv-vd-own');
      more.href = own; more.target = '_blank'; more.rel = 'noopener noreferrer';
      links.appendChild(more);
    }
    function labels() {
      var w = WORDS[lang()];
      openBtn.textContent = w.open + (page.hidden ? ' \u25BE' : ' \u25B4');
      if (more) more.textContent = w.own + ' \u2197';
      if (!page.hidden) fillPage();
    }
    labels();
    new MutationObserver(labels).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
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
    box.appendChild(page);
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
    if (window.VISITOR_WORLD) build(window.VISITOR_WORLD, { countries: list, total: total, recent: recent, recent_cities: res[1].recent_cities || [], detail: res[1].detail, updated: res[1].updated });
  }).catch(function () { /* the map is optional; the footer simply stays empty */ });
})();
