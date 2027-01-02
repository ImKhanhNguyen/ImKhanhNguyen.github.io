/* Main page, Research: draws the flight path down the left edge, and moves the robots along it while scrolling. */
(function () {
  var dv = document.querySelector('.dv'), svg = document.querySelector('.dv-trail');
  if (!dv || !svg) { return; }
  var paths = svg.querySelectorAll('.dv-path'), reveal = svg.querySelector('#dv-reveal'), robots = svg.querySelectorAll('.dv-robot'), fade = svg.querySelector('#dv-ink');
  var tabs = dv.querySelectorAll('.dv-tabs a');
  var shown = false, x = 0, height = 1, waterY = 0, surfaceY = 0, airY = 0, floorY = 0, spots = [], waiting = false;

  function build() {
    stage();
    var box = (orbit ? pin : dv).getBoundingClientRect();
    if (!box.width || getComputedStyle(svg).display === 'none') { shown = false; return; }
    height = box.height;
    svg.setAttribute('viewBox', '0 0 ' + box.width + ' ' + height);
    x = (dv.querySelector('.dv-paper').getBoundingClientRect().left - box.left) / 2; // middle of the free left margin
    paths.forEach(function (p) { p.setAttribute('d', 'M' + x + ' 0V' + height); });
    reveal.style.strokeDasharray = height;
    shown = true;
    if (orbit) { // the path runs down the left edge of the fixed picture
      x = parseFloat(pin.style.getPropertyValue('--lx')) / 2; paths.forEach(function (p) { p.setAttribute('d', 'M' + x + ' 0V' + height); });
      surfaceY = height * .6; waterY = height * .8; floorY = height; airY = Infinity;
      fade.setAttribute('y2', height); [].forEach.call(fade.children, function (s, i) { s.setAttribute('offset', i / 9); s.setAttribute('stop-color', '#fff'); });
      spots = []; move(); return;
    }
    var sea = dv.querySelector('.dv-surface'), r = sea.getBoundingClientRect();
    surfaceY = r.top - box.top;
    airY = dv.querySelector('.dv-thin').getBoundingClientRect().top - box.top + 45; // the Earth's edge is lower at the side of the page
    waterY = r.bottom - box.top - parseFloat(getComputedStyle(sea, '::before').height);
    var ball = getComputedStyle(dv.querySelector('.dv-globe')).borderTopLeftRadius === '50%';
    if (ball) { airY = Infinity; } // drawn as a ball: the robots stay beside it, in space
    floorY = dv.querySelector('.dv-water').getBoundingClientRect().bottom - box.top - 50; // the round underside of the Earth
    // The path is brown on Mars, white in space and in the water, blue in the air.
    var at = function (name, side) { return (dv.querySelector(name).getBoundingClientRect()[side] - box.top) / height; };
    var mars = at('.dv-mars', 'top'), top = at('.dv-mars', 'bottom'), end = at('.dv-thin', 'top'), wet = waterY / height;
    fade.setAttribute('y2', height);
    [[0, '#fff'], [mars, '#fff'], [mars, ball ? '#fff' : '#5a1f08'], [top, ball ? '#fff' : '#5a1f08'], [top, '#fff'], [end, '#fff'], [end, ball ? '#fff' : '#1c5a8f'], [wet, ball ? '#fff' : '#1c5a8f'], [wet, '#fff'], [1, '#fff']].forEach(function (s, i) {
      fade.children[i].setAttribute('offset', s[0]); fade.children[i].setAttribute('stop-color', s[1]);
    });
    spots = []; // the path changed: place every robot again
    move();
  }
  function mark(now) {
    tabs.forEach(function (tab, i) { tab.classList.toggle('dv-on', i === now); if (i === now) { tab.setAttribute('aria-current', 'true'); } else { tab.removeAttribute('aria-current'); } });
  }
  function move() {
    waiting = false;
    var q = orbit ? planets() : 0;
    if (small) { mark(topic); return; }
    if (!shown) { return; }
    var goal = orbit ? Math.max(110, Math.min(height - 24, q * height)) : Math.max(40, Math.min(height - 50, innerHeight * .55 - dv.getBoundingClientRect().top));
    reveal.style.strokeDashoffset = height - Math.max(0, goal - 30);
    // Only the robot of the part being read is bright. The flying robot is yellow on Mars and dark in the air of the Earth.
    var now = goal < surfaceY ? 0 : goal < waterY ? 1 : 2;
    robots.forEach(function (robot, i) { robot.classList.toggle('dv-rest', i !== now); });
    mark(now);
    robots[0].classList.toggle('dv-earth', goal > airY);
    // Flying robot, flying fish, fish: each follows the reader inside its own part and waits at the edge of it.
    [[40, surfaceY - 50], [surfaceY + 50, waterY - 50], orbit ? [waterY + 40, floorY - 30] : [waterY + 55, floorY - 50]].forEach(function (part, i) {
      var y = Math.max(part[0], Math.min(part[1], goal)), old = spots[i];
      if (y === old) { return; }
      robots[i].setAttribute('transform', 'translate(' + x + ' ' + y + ') rotate(90)');
      if (old !== undefined) { robots[i].classList.toggle('dv-up', y < old); } // it faces the way the reader scrolls
      spots[i] = y;
    });
  }
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  /* One fixed picture (sizes below: wide screens). Mars carries everything about Mars, the Earth everything about the Earth. Scrolling turns
     them around each other; both stay in sight. If the Earth is taller than the window it then slides up under the reader.
     Real proportion: Mars is 0.53 times as wide as the Earth. The one in front is nearer and therefore drawn larger. */
  var pin = document.createElement('div'); pin.className = 'dv-pin';
  while (dv.firstChild) { pin.appendChild(dv.firstChild); }
  dv.appendChild(pin);
  function ball(name, inside) { var b = document.createElement('div'); b.className = 'dv-ball dv-ball-' + name; b.setAttribute('aria-hidden', 'true'); b.innerHTML = '<i></i>' + inside; pin.insertBefore(b, pin.firstChild); return b; }
  var mars = ball('mars', ''), earth = ball('earth', '<div class="dv-sea"></div>'), wide = matchMedia('(min-width: 1180px) and (min-height: 540px)');
  var orbit = false, BAR = 56, H = 0, step = 0, L = 0, cx = 0, size = {}, faceMars = dv.querySelector('.dv-group'), faceEarth = dv.querySelector('.dv-globe');
  function stage() {
    var root = document.documentElement; VH = root.clientHeight; // does not change when a phone hides its address bar
    small = !wide.matches && root.clientWidth < 1180 && VH >= 520; orbit = wide.matches || small;
    dv.classList.toggle('dv-orbit', orbit); dv.classList.toggle('dv-wide', orbit && !small); dv.classList.toggle('dv-small', small);
    if (!orbit) { dv.style.height = pin.style.cssText = faceMars.style.cssText = faceEarth.style.cssText = ''; return; }
    if (small) { stageSmall(); return; }
    BAR = 56; faceMars.style.clipPath = faceEarth.style.clipPath = '';
    var w = document.documentElement.clientWidth, left = Math.max(96, Math.min(150, (w - 1080) / 2)), room = w - 62 - left;
    H = innerHeight - BAR; step = innerHeight * .8; cx = left + room / 2;
    var u = Math.min(room / 1200, Math.max(.86, Math.min(1.15, (H - 40) / 1060))), um = Math.min(u * 1.2, (H - 40) / 660);
    size = { marsFront: 660 * um, marsBack: 330 * u, earthFront: 1060 * u, earthBack: 620 * u };
    L = Math.max((size.earthFront + 46 - H) / .7, innerHeight * .9); // scrolling spent on the Earth
    dv.style.height = H + step * 1.5 + L + 'px'; pin.style.top = BAR + 'px'; pin.style.height = H + 'px';
    pin.style.setProperty('--lx', Math.max(96, (w - 1080) / 2) + 'px');
    // the sea begins at the water line of the drawing
    var leap = dv.querySelector('.dv-leap').getBoundingClientRect(), globe = faceEarth.getBoundingClientRect();
    earth.style.setProperty('--half', -680 * (1 - (leap.top + .85 * leap.height - globe.top) / globe.height) - 24 + 'px');
  }
  /* Phones and tablets: the planet in front is a circle about as tall as the screen. Its contents travel inside it at the speed
     of the finger and are cut at its round edge; on the Earth the sea rises with them. Between the two, both planets are seen whole. */
  var small = false, VH = 0, topic = 0, S = {}, PAD = 50;
  function stageSmall() {
    var w = document.documentElement.clientWidth, top = Math.round(Math.min(104, w * .24));
    var bar = document.querySelector('header.site-header'), row = bar && bar.querySelector('.pv-jump'); // the section row closes while reading on
    BAR = bar ? Math.round(row ? row.getBoundingClientRect().top - bar.getBoundingClientRect().top : bar.offsetHeight) : 0; H = VH - BAR;
    var D = Math.max(H - top - 12, Math.min(1.5 * w, 700)), cw = Math.min(w - 44, .68 * D, 560);
    pin.style.top = BAR + 'px'; pin.style.height = H + 'px'; pin.style.setProperty('--cw', cw + 'px');
    var room = Math.min(D, H - top) - PAD - 72;
    var far = function (face) { return face.offsetHeight - room; }, at = function (face, name, part) { // place on the sheet, without the scaling
      var f = face.getBoundingClientRect(), r = dv.querySelector(name).getBoundingClientRect(); return (r.top + part * r.height - f.top) * cw / f.width; };
    var m = far(faceMars), e = far(faceEarth);
    S = { w: w, top: top, D: D, cw: cw, m: Math.max(0, m), e: Math.max(0, e), m0: Math.min(0, m) / 2, e0: Math.min(0, e) / 2, line: at(faceEarth, '.dv-leap', .85) };
    S.t0 = S.m + VH * .15; S.t1 = S.t0 + VH * .9;
    S.multi = Math.min(S.e, at(faceEarth, '.dv-surface', 0)); S.aqua = Math.min(S.e, at(faceEarth, '.dv-water', 0));
    dv.style.height = H + S.t1 + S.e + VH * .12 + 'px';
  }
  function planetsSmall() {
    var y = Math.max(0, BAR - dv.getBoundingClientRect().top), w = S.w, D = S.D, R = D / 2, m = ease((y - S.t0) / (S.t1 - S.t0)), f = m * Math.PI, side = Math.sin(f); m = (1 - Math.cos(f)) / 2;
    var sm = Math.min(S.m, y) + S.m0, se = Math.max(0, Math.min(S.e, y - S.t1)) + S.e0, mid = S.top + R;
    var way = function (a, half, b) { return a + (b - a) * m + (half - (a + b) / 2) * side; }; // from a to b, passing by half
    var size = function (a, half, b) { return Math.exp(way(Math.log(a), Math.log(half), Math.log(b))); };
    var u = Math.min(w, 620);
    var put = function (b, face, base, x, y, d, s, front) {
      var k = d / D, c = R - PAD + s; // c: the place on the sheet that lies at the centre of the planet
      b.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + d / base + ')'; b.style.zIndex = front ? 3 : 1;
      var seen = Math.max(0, Math.min(1, (front ? Math.abs(m - .5) : 0) * 5 - 1.4));
      face.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + k + ') translate(' + -S.cw / 2 + 'px,' + -c + 'px)';
      face.style.clipPath = 'circle(' + (R - 3) + 'px at ' + S.cw / 2 + 'px ' + c + 'px)';
      face.style.zIndex = front ? 4 : 2; face.style.opacity = seen; face.style.visibility = seen ? 'visible' : 'hidden';
    };
    put(mars, faceMars, 480, way(w / 2, w / 2 - .31 * u, w / 2 - .31 * u), way(mid, H * .56, S.top * .72), size(D, .3 * u, .27 * u), sm, m < .5);
    put(earth, faceEarth, 680, way(w / 2 + .27 * u, w / 2 + .18 * u, w / 2), way(S.top * 1.02, H * .44, mid), size(.46 * u, .56 * u, D), se, m >= .5);
    mars.firstChild.style.opacity = m; earth.firstChild.style.opacity = 1 - m; earth.lastChild.style.opacity = m;
    earth.style.setProperty('--half', Math.max(-30, Math.min(700, (PAD - se + S.line) * 680 / D)) - 704 + 'px');
    topic = m < .5 || se < S.multi - VH * .3 ? 0 : se < (S.multi + S.aqua) / 2 ? 1 : 2;
    return 0;
  }
  function ease(v) { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); }
  function planets() { // returns how far the reader is, from 0 to 1
    if (small) { return planetsSmall(); }
    var y = Math.max(0, BAR - dv.getBoundingClientRect().top), m = ease((y / step - .5) / .9), e = Math.max(0, Math.min(1, (y - 1.5 * step) / L)), slide = ease((e - .05) / .75);
    var f = m * Math.PI, side = Math.sin(f); m = (1 - Math.cos(f)) / 2;
    var mix = function (a, b) { return a + (b - a) * m; };
    var put = function (b, face, base, own, x, y, d, front) {
      b.style.transform = 'translate(' + (cx + x) + 'px,' + y + 'px) scale(' + d / base + ')'; b.style.zIndex = front ? 3 : 1;
      var seen = Math.max(0, Math.min(1, (front ? Math.abs(m - .5) : 0) * 4 - .6)); // words travel with their planet and fade when it goes behind
      face.style.transform = 'translate(' + (cx + x) + 'px,' + y + 'px) scale(' + d / own + ')'; face.style.zIndex = front ? 4 : 2; face.style.opacity = seen; face.style.visibility = seen ? 'visible' : 'hidden';
    };
    var s = size, tall = s.earthFront + 30 > H, from = tall ? 30 + s.earthFront / 2 : (H + 14) / 2, to = tall ? H - 16 - s.earthFront / 2 : from;
    put(mars, faceMars, 480, 660, mix(-.31 * s.marsFront, .42 * s.earthFront) + .34 * s.marsFront * side, mix((H + 20) / 2, H * (.25 + (tall ? .5 * slide : 0))), mix(s.marsFront, s.marsBack), m < .5);
    put(earth, faceEarth, 680, 1060, mix(.4 * s.earthBack, -.06 * s.earthFront) - .42 * s.earthBack * side, mix(H / 2 - 20, from + (to - from) * slide), mix(s.earthBack, s.earthFront), m >= .5);
    mars.firstChild.style.opacity = m; earth.firstChild.style.opacity = 1 - m;
    earth.lastChild.style.opacity = m;
    return e > 0 ? .45 + .55 * e : .45 * Math.min(1, y / (1.5 * step));
  }
  function go(e, smooth) { scrollTo({ top: dv.getBoundingClientRect().top + scrollY - BAR + (e < 0 ? 0 : small ? S.t1 + (e < .5 ? S.multi : S.aqua) : 1.5 * step + e * L), behavior: smooth && !still.matches ? 'smooth' : 'auto' }); }
  function hash() { var i = { '#topic-aerial': -1, '#topic-multimodal': .45, '#topic-aquatic': .9 }[location.hash]; if (orbit && i !== undefined) { go(i); } }
  // A tab brings the middle of its topic to the robot's height (the first one: its beginning).
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function (e) {
      if (orbit) { e.preventDefault(); go([-1, .45, .9][i], true); return; }
      if (!shown) { return; }
      e.preventDefault();
      var middle = [innerHeight * .55 - 95, (surfaceY + waterY) / 2, (waterY + floorY) / 2][i];
      scrollTo({ top: dv.getBoundingClientRect().top + scrollY + middle - innerHeight * .55, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
  // A finger lights up the words it touches, as the pointer does.
  addEventListener('touchstart', function (e) {
    var text = e.target.closest && e.target.closest('.dv-text');
    dv.querySelectorAll('.dv-lit').forEach(function (x) { if (x !== text) { x.classList.remove('dv-lit'); } });
    if (text && dv.contains(text)) { text.classList.add('dv-lit'); }
  }, { passive: true });
  function queue() { if (!waiting) { waiting = true; requestAnimationFrame(move); } }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', build); addEventListener('load', function () { build(); hash(); }); addEventListener('hashchange', hash);
  var watch = new ResizeObserver(build); [dv, faceMars, faceEarth].forEach(function (x) { watch.observe(x); });
  new MutationObserver(function () { setTimeout(build, 50); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  build();
})();
