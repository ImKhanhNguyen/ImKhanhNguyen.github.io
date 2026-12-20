/* Visitor map: one red dot per country that has visited, sized by the number of visitors.
   Numbers come from assets/data/visitors.json (written by the "Update visitor map" workflow from GoatCounter).
   Tap or hover a dot to see the country and its count. */
(function () {
  'use strict';
  var box = document.querySelector('.pv-visit-footer');
  if (!box) return;

  function el(tag, attrs, text) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }

  function load(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function build(world, data) {
    var list = (data && data.countries) || [];
    var wrap = document.createElement('div');
    wrap.className = 'pv-vmap';
    var svg = el('svg', { viewBox: '0 6 360 148', role: 'img', 'aria-label': 'Map of visitor countries', preserveAspectRatio: 'xMidYMid meet' });
    svg.appendChild(el('path', { d: world.path, 'class': 'pv-vmap-land' }));
    var info = document.createElement('p');
    info.className = 'pv-vmap-info';
    var total = data && data.total ? data.total : 0;
    var byName = {};
    Object.keys(world.countries).forEach(function (c) { byName[world.countries[c][2].toLowerCase()] = c; });

    /* places are grouped by country: the caption and the list below count countries, not places */
    var byCountry = {}, names = [];
    list.forEach(function (c) {
      var code = c.code || byName[String(c.name).toLowerCase()];
      var nm = (code && world.countries[code]) ? world.countries[code][2] : c.name;
      var key = String(code || nm).toUpperCase();
      if (!byCountry[key]) { byCountry[key] = { name: nm, count: 0, cities: [] }; names.push(key); }
      byCountry[key].count += c.count;
      if (c.lat != null && c.lon != null && String(c.name).indexOf(',') > 0) {
        var cn0 = String(c.name).split(',')[0].trim(), cs = byCountry[key].cities, hit = null;
        cs.forEach(function (x) { if (x.name === cn0) hit = x; });
        if (!hit) { hit = { name: cn0, count: 0, details: [] }; cs.push(hit); }
        hit.count += c.count;
        if (c.detail) hit.details.push(c.detail + (c.count > 1 ? ' (' + c.count + ')' : ''));
      }
    });
    names.sort(function (a, b) { return byCountry[b].count - byCountry[a].count || byCountry[a].name.localeCompare(byCountry[b].name); });

    var defaultText = total ? total + ' visitors from ' + names.length + (names.length === 1 ? ' country' : ' countries') : 'Visitor map';
    info.textContent = defaultText;
    var max = list.reduce(function (m, c) { return Math.max(m, c.count); }, 1);
    var active = null;
    var dots = [];

    function show(dot, c) {
      if (active) active.classList.remove('on');
      active = dot; dot.classList.add('on');
      info.textContent = c.name + ': ' + c.count + (c.count === 1 ? ' visitor' : ' visitors');
    }
    function clear() {
      if (active) active.classList.remove('on');
      active = null; info.textContent = defaultText;
    }

    list.forEach(function (c) {
      var p = (c.lat != null && c.lon != null) ? [c.lat, c.lon] : (world.countries[c.code] || world.countries[byName[String(c.name).toLowerCase()]]);
      if (!p) return;
      var r = 2.2 + 3.6 * Math.sqrt(c.count / max);
      var cx = p[1] + 180, cy = 90 - p[0];
      var g = el('g', { 'class': 'pv-vmap-dot', tabindex: '0' });
      var hitC = el('circle', { cx: cx, cy: cy, r: Math.max(r + 4, 7), 'class': 'pv-vmap-hit' });
      var ptC = el('circle', { cx: cx, cy: cy, r: r, 'class': 'pv-vmap-pt' });
      g.appendChild(hitC);
      g.appendChild(ptC);
      dots.push({ hit: hitC, pt: ptC, hr: Math.max(r + 4, 7), r: r });
      g.addEventListener('mouseenter', function () { show(g, c); });
      g.addEventListener('focus', function () { show(g, c); });
      g.addEventListener('click', function (e) { e.stopPropagation(); show(g, c); });
      svg.appendChild(g);
    });
    svg.addEventListener('mouseleave', clear);
    svg.addEventListener('click', clear);
    /* zoom and pan: buttons, double-click, Ctrl + wheel, drag when zoomed in */
    var W = 360, H = 148, X0 = 0, Y0 = 6, MAXZ = 12;
    var z = 1, cxv = X0 + W / 2, cyv = Y0 + H / 2, moved = false;
    function apply() {
      var w = W / z, h = H / z;
      cxv = Math.min(X0 + W - w / 2, Math.max(X0 + w / 2, cxv));
      cyv = Math.min(Y0 + H - h / 2, Math.max(Y0 + h / 2, cyv));
      svg.setAttribute('viewBox', (cxv - w / 2) + ' ' + (cyv - h / 2) + ' ' + w + ' ' + h);
      var k = 1 / Math.pow(z, 0.65);
      dots.forEach(function (d) { d.pt.setAttribute('r', d.r * k); d.hit.setAttribute('r', d.hr * k); });
      svg.style.touchAction = z > 1 ? 'none' : 'pan-y';
      svg.style.cursor = z > 1 ? 'grab' : '';
      bIn.disabled = z >= MAXZ; bOut.disabled = z <= 1; bReset.disabled = z === 1;
    }
    function zoomAt(f, px, py) {            /* px, py: point in map units that stays under the cursor */
      var nz = Math.min(MAXZ, Math.max(1, z * f));
      if (nz === z) return;
      if (px == null) { px = cxv; py = cyv; }
      var r = z / nz;
      cxv = px - (px - cxv) * r; cyv = py - (py - cyv) * r;
      z = nz; apply();
    }
    function toMap(e) {
      var b = svg.getBoundingClientRect(), w = W / z, h = H / z;
      return [cxv - w / 2 + (e.clientX - b.left) / b.width * w, cyv - h / 2 + (e.clientY - b.top) / b.height * h];
    }
    function mkBtn(txt, label, fn) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = txt; b.setAttribute('aria-label', label); b.title = label;
      b.addEventListener('click', function (e) { e.stopPropagation(); fn(); });
      return b;
    }
    var bIn = mkBtn('+', 'Zoom in', function () { zoomAt(1.6); });
    var bOut = mkBtn('−', 'Zoom out', function () { zoomAt(1 / 1.6); });
    var bReset = mkBtn('↺', 'Reset view', function () { z = 1; cxv = X0 + W / 2; cyv = Y0 + H / 2; apply(); });
    var ctl = document.createElement('div');
    ctl.className = 'pv-vmap-zoom';
    ctl.appendChild(bIn); ctl.appendChild(bOut); ctl.appendChild(bReset);
    svg.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && !e.metaKey) return;     /* plain wheel keeps scrolling the page */
      e.preventDefault();
      var p = toMap(e); zoomAt(e.deltaY < 0 ? 1.3 : 1 / 1.3, p[0], p[1]);
    }, { passive: false });
    svg.addEventListener('dblclick', function (e) { var p = toMap(e); zoomAt(2, p[0], p[1]); });
    svg.addEventListener('pointerdown', function (e) {
      if (z <= 1 || (e.pointerType === 'mouse' && e.button !== 0)) return;
      var sx = e.clientX, sy = e.clientY, ox = cxv, oy = cyv, b = svg.getBoundingClientRect();
      moved = false;
      function mv(ev) {
        var dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        moved = true; svg.style.cursor = 'grabbing';
        cxv = ox - dx / b.width * (W / z); cyv = oy - dy / b.height * (H / z); apply();
      }
      function up() {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        svg.style.cursor = z > 1 ? 'grab' : '';
        setTimeout(function () { moved = false; }, 0);
      }
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    svg.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);

    var stage = document.createElement('div');
    stage.className = 'pv-vmap-stage';
    var useLeaflet = !!window.L, mapDiv = null;
    if (useLeaflet) {
      /* real street map (OpenStreetMap tiles) through Leaflet; the drawn SVG map above is only the fallback */
      mapDiv = document.createElement('div');
      mapDiv.className = 'pv-vmap-leaflet';
      stage.appendChild(mapDiv);
    } else {
      stage.appendChild(svg);
      stage.appendChild(ctl);
    }
    wrap.appendChild(stage);
    wrap.appendChild(info);
    if (!useLeaflet) apply();

    /* country list, most visitors first */
    if (names.length) {
      var ul = document.createElement('ul');
      ul.className = 'pv-vmap-list';
      names.forEach(function (k) {
        var cities = byCountry[k].cities.sort(function (a, b) { return b.count - a.count || a.name.localeCompare(b.name); });
        /* visitors counted by country only (no city known) show up as their own line, so the lines add up */
        var known = cities.reduce(function (s, x) { return s + x.count; }, 0);
        if (cities.length && byCountry[k].count > known) cities = cities.concat([{ name: 'City not known', count: byCountry[k].count - known, details: [] }]);
        var li = document.createElement('li');
        li.className = 'pv-vmap-country';
        var n = document.createElement('span'); n.textContent = (cities.length ? '▸ ' : '') + byCountry[k].name;
        var v = document.createElement('b'); v.textContent = byCountry[k].count;
        li.appendChild(n); li.appendChild(v);
        ul.appendChild(li);
        var rows = cities.map(function (ct) {
          var cl = document.createElement('li');
          cl.className = 'pv-vmap-city';
          cl.hidden = true;
          var cn = document.createElement('span'); cn.textContent = ct.name + (ct.details.length ? ' – ' + ct.details.join(', ') : '');
          var cv = document.createElement('b'); cv.textContent = ct.count;
          cl.appendChild(cn); cl.appendChild(cv);
          ul.appendChild(cl);
          return cl;
        });
        if (rows.length) {
          li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-expanded', 'false');
          var toggle = function () {
            var open = li.getAttribute('aria-expanded') !== 'true';
            li.setAttribute('aria-expanded', open ? 'true' : 'false');
            n.textContent = (open ? '▾ ' : '▸ ') + byCountry[k].name;
            rows.forEach(function (r) { r.hidden = !open; });
          };
          li.addEventListener('click', toggle);
          li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
        }
      });
      wrap.appendChild(ul);
    }
    box.innerHTML = '';
    box.appendChild(wrap);

    if (useLeaflet) {
      var map = L.map(mapDiv, { minZoom: 0, maxZoom: 18, zoomSnap: 0.5, worldCopyJump: true, scrollWheelZoom: false, attributionControl: false }).setView([25, 15], 0);
      L.control.attribution({ prefix: '<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>' }).addTo(map);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
      }).addTo(map);
      var pts = [];
      list.forEach(function (c) {
        var p = (c.lat != null && c.lon != null) ? [c.lat, c.lon] : (world.countries[c.code] || world.countries[byName[String(c.name).toLowerCase()]]);
        if (!p) return;
        pts.push([p[0], p[1]]);
        var m = L.circleMarker([p[0], p[1]], {
          radius: 5 + 6 * Math.sqrt(c.count / max), color: '#ffffff', weight: 1.5,
          fillColor: '#e3162f', fillOpacity: 0.9
        }).addTo(map);
        var txt = c.name + ': ' + c.count + (c.count === 1 ? ' visitor' : ' visitors');
        m.on('mouseover click', function () { info.textContent = txt; });
        m.on('mouseout', function () { info.textContent = defaultText; });
      });
      /* start with every visitor place in view; recheck the size once the footer has finished laying out */
      function fit() { map.invalidateSize(); if (pts.length) map.fitBounds(pts, { padding: [16, 16], maxZoom: 3 }); }
      fit(); setTimeout(fit, 400); window.addEventListener('load', fit);
      /* plain wheel keeps scrolling the page; Ctrl + wheel zooms the map */
      mapDiv.addEventListener('wheel', function (e) {
        if (!e.ctrlKey && !e.metaKey) return;
        e.preventDefault();
        if (e.deltaY < 0) map.zoomIn(0.5); else map.zoomOut(0.5);
      }, { passive: false });
    }
  }

  function loadLeaflet() {
    if (window.L) return Promise.resolve();
    var css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = 'assets/vendor/leaflet/leaflet.css';
    document.head.appendChild(css);
    return load('assets/vendor/leaflet/leaflet.js').catch(function () { /* fall back to the drawn map */ });
  }

  var base = 'assets/data/';
  Promise.all([
    window.VISITOR_WORLD ? Promise.resolve() : load(base + 'world-map.js'),
    loadLeaflet(),
    fetch(base + 'visitors.json?t=' + Date.now()).then(function (r) { return r.ok ? r.json() : { countries: [], total: 0 }; }).catch(function () { return { countries: [], total: 0 }; }),
    fetch(base + 'visitors-seed.json?t=' + Date.now()).then(function (r) { return r.ok ? r.json() : { countries: [] }; }).catch(function () { return { countries: [] }; })
  ]).then(function (res) {
    /* earlier visitors (typed in by hand in visitors-seed.json) are added to the live GoatCounter numbers */
    var merged = {}, order = [];
    (res[3].countries || []).concat(res[2].countries || []).forEach(function (c) {
      var key = (c.lat != null && c.lon != null) ? c.lat + ',' + c.lon + (c.detail ? '|' + c.detail : '') : String(c.code || c.name).toUpperCase();
      if (!merged[key]) { merged[key] = { code: c.code, name: c.name, lat: c.lat, lon: c.lon, detail: c.detail, count: 0 }; order.push(key); }
      merged[key].count += c.count;
    });
    var list = order.map(function (k) { return merged[k]; });
    list.sort(function (a, b) { return b.count - a.count; });
    var total = list.reduce(function (s, c) { return s + c.count; }, 0);
    if (window.VISITOR_WORLD) build(window.VISITOR_WORLD, { countries: list, total: total });
  }).catch(function () { /* the map is optional; the footer simply stays empty */ });
})();
