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
    var defaultText = total ? total + ' visitors from ' + list.length + (list.length === 1 ? ' country' : ' countries') : 'Visitor map';
    info.textContent = defaultText;

    var byName = {};
    Object.keys(world.countries).forEach(function (c) { byName[world.countries[c][2].toLowerCase()] = c; });
    var max = list.reduce(function (m, c) { return Math.max(m, c.count); }, 1);
    var active = null;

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
      var p = world.countries[c.code] || world.countries[byName[String(c.name).toLowerCase()]];
      if (!p) return;
      var r = 2.2 + 3.6 * Math.sqrt(c.count / max);
      var cx = p[1] + 180, cy = 90 - p[0];
      var g = el('g', { 'class': 'pv-vmap-dot', tabindex: '0' });
      g.appendChild(el('circle', { cx: cx, cy: cy, r: Math.max(r + 4, 7), 'class': 'pv-vmap-hit' }));
      g.appendChild(el('circle', { cx: cx, cy: cy, r: r, 'class': 'pv-vmap-pt' }));
      g.addEventListener('mouseenter', function () { show(g, c); });
      g.addEventListener('focus', function () { show(g, c); });
      g.addEventListener('click', function (e) { e.stopPropagation(); show(g, c); });
      svg.appendChild(g);
    });
    svg.addEventListener('mouseleave', clear);
    svg.addEventListener('click', clear);
    wrap.appendChild(svg);
    wrap.appendChild(info);
    box.innerHTML = '';
    box.appendChild(wrap);
  }

  var base = 'assets/data/';
  Promise.all([
    window.VISITOR_WORLD ? Promise.resolve() : load(base + 'world-map.js'),
    fetch(base + 'visitors.json?t=' + Date.now()).then(function (r) { return r.ok ? r.json() : { countries: [], total: 0 }; }).catch(function () { return { countries: [], total: 0 }; })
  ]).then(function (res) {
    if (window.VISITOR_WORLD) build(window.VISITOR_WORLD, res[1]);
  }).catch(function () { /* the map is optional; the footer simply stays empty */ });
})();
