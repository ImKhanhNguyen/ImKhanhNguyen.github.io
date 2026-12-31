// Light/dark theme toggle. Loaded in <head> so the saved theme applies before the page paints.
(() => {
    const root = document.documentElement;
    const key = 'narom-theme';

    try {
        if (localStorage.getItem(key) === 'dark') root.setAttribute('data-theme', 'dark');
    } catch (error) { /* storage blocked: stay in light mode */ }

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';

        const render = () => {
            const dark = root.getAttribute('data-theme') === 'dark';
            // drawn icons: a filled crescent for dark mode, a sun with rays for light mode
            button.innerHTML = dark
                ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5" fill="currentColor"/><g stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M19.4 4.6l-2.1 2.1M6.7 17.3l-2.1 2.1"/></g></svg>'
                : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 14.8A9.5 9.5 0 0 1 9.2 3a9.5 9.5 0 1 0 11.8 11.8z"/></svg>';
            button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
            button.setAttribute('aria-label', button.title);
        };

        button.addEventListener('click', () => {
            const dark = root.getAttribute('data-theme') !== 'dark';
            if (dark) root.setAttribute('data-theme', 'dark');
            else root.removeAttribute('data-theme');
            try { localStorage.setItem(key, dark ? 'dark' : 'light'); } catch (error) { /* ignore */ }
            render();
        });

        render();
        (document.querySelector('.header-tools') || (() => {
            const box = document.createElement('div');
            box.className = 'header-tools';
            (document.querySelector('.custom-background > nav') || document.querySelector('.custom-background .bottom-meta') || document.body).appendChild(box);
            return box;
        })()).appendChild(button);
    });
})();

// CV link: always fetch the newest PDF instead of a copy cached or saved on the phone.
(() => {
    document.addEventListener('click', (event) => {
        const link = event.target.closest && event.target.closest('a[href*="CV_Nguyen_Full"]');
        if (!link) return;
        const now = new Date();
        const file = (link.getAttribute('href').split('?')[0].match(/CV_Nguyen_Full(_vi|_ko)?\.pdf$/) || [])[0];
        if (!file) return;
        const suffix = (file.match(/_(vi|ko)\.pdf$/) || [])[1];
        link.setAttribute('href', 'assets/docs/' + file + '?v=' + now.getTime());       // new URL, so no cache
        link.setAttribute('download', 'CV_Khanh_Nguyen' + (suffix ? '_' + suffix : '') + '.pdf'); // same name every time
    }, true);
})();

// Owner's browsers: opening any page with #owner at the end of the address stops the visit counter in that browser, whatever the network.
// It only ever switches the counting off (GoatCounter's own #toggle-goatcounter switches it on again).
(() => {
    const off = () => {
        if (location.hash !== '#owner') return;
        let done = false;
        try { localStorage.setItem('skipgc', 't'); done = localStorage.getItem('skipgc') === 't'; } catch (error) { /* storage blocked */ }
        history.replaceState(null, '', location.pathname + location.search);
        const tell = () => alert(done ? '\u0110\u00e3 t\u1eaft \u0111\u1ebfm l\u01b0\u1ee3t gh\u00e9 tr\u00ean tr\u00ecnh duy\u1ec7t n\u00e0y.' : 'Tr\u00ecnh duy\u1ec7t n\u00e0y kh\u00f4ng cho l\u01b0u c\u00e0i \u0111\u1eb7t, n\u00ean v\u1eabn b\u1ecb \u0111\u1ebfm.');
        if (document.readyState === 'complete') tell(); else window.addEventListener('load', () => setTimeout(tell, 300));
    };
    off(); // runs in <head>, before the counter is loaded, so this very visit is not counted either
    window.addEventListener('hashchange', off);
})();

// Clicks on links to other websites (LinkedIn, ResearchGate, DOI ...): only the name of the website is counted, as a GoatCounter event.
// The counter runs on the published site only; own browsers with skipgc are left out by GoatCounter itself.
(() => {
    const count = (event) => {
        if (event.type === 'auxclick' && event.button !== 1) return; // the middle button opens a new tab, the right one only a menu
        const link = event.target.closest && event.target.closest('a[href]');
        if (!link || !/^https?:$/.test(link.protocol) || link.host === location.host || /(^|\.)mapmyvisitors\.com$/.test(link.hostname)) return;
        if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'out:' + link.hostname.replace(/^www\./, ''), title: 'link', event: true });
    };
    document.addEventListener('click', count, true);
    document.addEventListener('auxclick', count, true);
})();

// Mark the current page in every menu bar (used for the underline).
document.addEventListener('DOMContentLoaded', () => {
    const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('nav .btn').forEach((button) => {
        const link = button.querySelector('a');
        const href = link && link.getAttribute('href');
        if (!link || !href || href.toLowerCase() === page || (page.startsWith('index_research') && href.toLowerCase() === 'index_research.html')) button.classList.add('is-current');
    });
});

// Sticky header: the NaRoM banner stays on screen. The menu row closes once you scroll down past
// 20% of the page and comes back as soon as you scroll up.
document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('.custom-background');
    const header = banner && banner.closest('header');
    const nav = banner && banner.querySelector(':scope > nav');
    if (!header || !nav) return;
    header.classList.add('site-header');
    const measure = () => document.documentElement.style.setProperty('--hdr-h', header.offsetHeight + 'px');
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    let last = window.scrollY;
    const update = () => {
        const y = window.scrollY;
        const range = document.documentElement.scrollHeight - window.innerHeight;
        const hidden = header.classList.contains('nav-hidden');
        if (y < last - 4 || y <= 0) {
            header.classList.remove('nav-hidden');
        } else if (y > last + 4 && range > 0 && y / range > 0.2 && !hidden) {
            const row = header.querySelector('.pv-jump'); // the top bar stays; only the section row closes
            header.style.setProperty('--nav-h', (row ? header.getBoundingClientRect().bottom - row.getBoundingClientRect().top : 0) + 'px');
            header.classList.add('nav-hidden');
        }
        if (Math.abs(y - last) > 4 || y <= 0) last = y;
    };
    window.addEventListener('scroll', update, { passive: true });
});
// Second menu row: mark the section that is clicked or currently on screen.
document.addEventListener('DOMContentLoaded', () => {
    const links = Array.from(document.querySelectorAll('.pv-jump a[href^="#"]'));
    if (!links.length) return;
    const mark = (active) => links.forEach((link) => link.classList.toggle('on', link === active));
    let clickedAt = 0;
    links.forEach((link) => link.addEventListener('click', () => { clickedAt = Date.now(); mark(link); }));
    const follow = () => {
        if (Date.now() - clickedAt < 1200) return; // keep the clicked item while the page glides to it
        let active = null;
        links.forEach((link) => {
            const section = document.getElementById(link.getAttribute('href').slice(1));
            if (section && section.getBoundingClientRect().top < Math.max(window.innerHeight * 0.4, 230)) active = link;
        });
        mark(active);
    };
    window.addEventListener('scroll', follow, { passive: true });
    window.addEventListener('load', follow);
    /* Mouse over a part of the page: light up the item for that part. */
    window.addEventListener('mousemove', (event) => {
        if (event.target.closest('header, footer, .custom-background-end')) return;
        let active = null;
        links.forEach((link) => {
            const section = document.getElementById(link.getAttribute('href').slice(1));
            if (section && section.getBoundingClientRect().top <= event.clientY) active = link;
        });
        if (active) mark(active);
    }, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(follow).observe(document.body); /* lists that load later */
});
// Home profile: stretch the photo from the top of the name to the last e-mail line, and space the
// research interests so that they end on that same line (works for every language).
(() => {
    const fit = () => {
        const name = document.querySelector('.pv-info h1');
        const mail = document.querySelector('.pv-aff a:last-of-type');
        const photo = document.querySelector('.pv-photo img');
        const lead = document.querySelector('.pv-interests .pv-lead');
        if (!name || !mail || !photo || !lead) return;
        photo.style.height = photo.style.marginTop = lead.style.lineHeight = '';
        if (window.innerWidth <= 900) return;
        const size = (el) => parseFloat(getComputedStyle(el).fontSize);
        const nameBox = name.getBoundingClientRect();
        const top = nameBox.top + (nameBox.height - size(name) * 0.72) / 2;      // top of the capital letters
        const lines = mail.getClientRects();
        const bottom = lines[lines.length - 1].bottom - size(mail) * 0.18;       // just under the last e-mail line
        photo.style.marginTop = (top - photo.parentElement.getBoundingClientRect().top) + 'px';
        // the photo keeps its own size (set in home.css); only its top is aligned with the name
    };
    window.addEventListener('load', () => {
        const info = document.querySelector('.pv-info');
        if (!info) return;
        fit();
        window.addEventListener('resize', fit);
        if (document.fonts) document.fonts.ready.then(fit);
        if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(fit)).observe(info); // language change
    });
})();
// Home full biography: share the width of the first two columns so that both end at the same height.
document.addEventListener('DOMContentLoaded', () => {
    const bio = document.getElementById('pvbio');
    if (!bio) return;
    let lastWidth = -1;
    const balance = () => {
        const paragraphs = bio.querySelectorAll(':scope > p');
        bio.style.gridTemplateColumns = '';
        if (window.innerWidth <= 900 || paragraphs.length < 3 || !bio.offsetWidth) return;
        let first = 1, second = 1, best = null;
        for (let i = 0; i < 14; i++) {
            const columns = `minmax(0, ${first}fr) minmax(0, ${second}fr) minmax(0, 1fr)`;
            bio.style.gridTemplateColumns = columns;
            const a = paragraphs[0].offsetHeight, b = paragraphs[1].offsetHeight;
            if (!best || Math.abs(a - b) < best.gap) best = { gap: Math.abs(a - b), columns };
            if (a === b) break;
            const step = Math.pow(b / a, 0.35);
            first /= step;
            second *= step;
        }
        bio.style.gridTemplateColumns = best.columns;
    };
    const later = () => setTimeout(balance, 60);
    window.addEventListener('load', later);
    if (document.fonts) document.fonts.ready.then(later);
    if (window.ResizeObserver) new ResizeObserver(() => { if (bio.offsetWidth !== lastWidth) { lastWidth = bio.offsetWidth; later(); } }).observe(bio);
    new MutationObserver(later).observe(bio, { childList: true, subtree: true }); // language change
});

// Keep the language and theme buttons at the top, in the banner, on every screen size.
document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('.custom-background');
    const tools = banner && banner.querySelector('.header-tools');
    if (tools) banner.appendChild(tools);
});

// Menu button: a side panel that lists every section of the website.
// Built before i18n.js runs, so the language switch translates the links like any other menu.
document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('.custom-background');
    if (!banner) return;
    const menu = [
        ['HOME', 'index.html', [['About', '#about'], ['Publication statistics', '#statistics'], ['Biography', '#biography'], ['Research', '#research'], ['Papers', '#papers'], ['Awards', '#awards'], ['This year\u2019s news', '#more']]],
        ['RESEARCH', 'index_research.html', [['Aerial Robotics', '#aerial'], ['Aquatic Robotics', '#aquatic'], ['Multi-modal Robots', '#multimodal'], ['Research projects', '#projects']]],
        ['PUBLICATIONS', 'index_publications.html', [['Journals', '#journal-publications-list'], ['Conferences', '#conference-publications-list']]],
        ['NEWS', 'index_news.html', [['Papers', '#papers'], ['Awards', '#awards'], ['More news', '#more']]],
        ['CV', 'index_cv.html', []],
        ['CONTACT', 'index_contact.html', []]
    ]
        // listed in alphabetical order, not in the order of the sections on the page; CV and CONTACT have no subsections and come last
        .map(([title, href, links]) => [title, href, links.slice().sort((a, b) => a[0].localeCompare(b[0]))])
        .sort((a, b) => (b[2].length > 0) - (a[2].length > 0) || (a[2].length ? a[0].localeCompare(b[0]) : 0));


    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pv-menu-btn';
    button.setAttribute('aria-label', 'Menu');
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h14M3 18h18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

    const shade = document.createElement('div');
    shade.className = 'pv-drawer-shade';
    const drawer = document.createElement('div'); // not <nav>: the page styles every nav as a button grid
    drawer.className = 'pv-drawer';
    drawer.setAttribute('aria-label', 'All sections');
    drawer.innerHTML = '<button type="button" class="pv-drawer-close" aria-label="Close">\u00d7</button>'
        + menu.map(([title, page, items]) => `<div class="pv-drawer-group"><a class="pv-drawer-title" href="${page}">${title}</a>`
            + items.map(([label, anchor]) => `<a href="${page}${anchor}">${label}</a>`).join('') + '</div>').join('');

    banner.prepend(button);
    document.documentElement.append(shade, drawer); // outside <body>, which is transformed and would drag them along

    const show = (open) => {
        document.documentElement.classList.toggle('pv-drawer-open', open);
        button.setAttribute('aria-expanded', String(open));
    };
    button.addEventListener('click', () => show(!document.documentElement.classList.contains('pv-drawer-open')));
    shade.addEventListener('click', () => show(false));
    drawer.addEventListener('click', (event) => { if (event.target.closest('a, .pv-drawer-close')) show(false); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') show(false); });
});

// Search: a magnifying-glass button that looks through the text of the site's own pages.
// The pages are read only when the search is first opened. The text searched is the English source.
document.addEventListener('DOMContentLoaded', () => {
    const tools = document.querySelector('.header-tools');
    if (!tools) return;
    const pages = [
        ['index.html', 'Home'], ['index_research.html', 'Research'], ['index_publications.html', 'Publications'], ['index_news.html', 'News'], ['index_cv.html', 'CV'], ['index_contact.html', 'Contact'],
        ['index_research_aerial_robotics.html', 'Aerial Robotics'], ['index_research_aquatic_robotics.html', 'Aquatic Robotics'], ['index_research_multilocomotion.html', 'Multi-modal Robots']
    ];
    const words = { en: ['Search this website', 'No results'], vi: ['T\u00ecm trong trang web', 'Kh\u00f4ng c\u00f3 k\u1ebft qu\u1ea3'], ko: ['\uc0ac\uc774\ud2b8 \uac80\uc0c9', '\uacb0\uacfc \uc5c6\uc74c'] };
    const say = (i) => (words[document.documentElement.lang] || words.en)[i];

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pv-search-btn';
    button.setAttribute('aria-label', 'Search');
    button.title = 'Search';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></g></svg>';
    tools.prepend(button);

    const panel = document.createElement('div');
    panel.className = 'pv-search';
    panel.innerHTML = '<div class="pv-search-box"><input type="search" autocomplete="off"><button type="button" class="pv-search-close" aria-label="Close">\u00d7</button></div><div class="pv-search-results"></div>';
    document.documentElement.appendChild(panel); // outside <body>, which is transformed
    const input = panel.querySelector('input');
    const results = panel.querySelector('.pv-search-results');

    let index = null;
    const build = () => index || (index = Promise.all(pages.map(([file, name]) => fetch(file)
        .then((response) => (response.ok ? response.text() : ''))
        .then((html) => {
            const main = new DOMParser().parseFromString(html, 'text/html').querySelector('main');
            const entries = [];
            let anchor = '';
            (main ? Array.from(main.querySelectorAll('*')) : []).forEach((element) => {
                if (element.id) anchor = element.id;
                if (!element.matches('h1, h2, h3, h4, p, li, td, summary')) return;
                const text = element.textContent.replace(/\s+/g, ' ').trim();
                if (text.length > 2) entries.push({ name, text, href: file + (anchor ? '#' + anchor : '') });
            });
            return entries;
        })
        .catch(() => []))).then((lists) => lists.flat()));

    const find = () => {
        const query = input.value.trim().toLowerCase();
        results.textContent = '';
        if (query.length < 2) return;
        build().then((entries) => {
            if (input.value.trim().toLowerCase() !== query) return; // a newer search is already running
            results.textContent = '';
            const seen = new Set();
            const hits = entries.filter((entry) => {
                if (!entry.text.toLowerCase().includes(query) || seen.has(entry.text)) return false;
                seen.add(entry.text);
                return true;
            }).slice(0, 40);
            if (!hits.length) { results.textContent = say(1); return; }
            hits.forEach((hit) => {
                const link = document.createElement('a');
                link.href = hit.href;
                const at = hit.text.toLowerCase().indexOf(query);
                const from = Math.max(0, at - 60);
                const where = document.createElement('small');
                where.textContent = hit.name;
                const line = document.createElement('span');
                const mark = document.createElement('mark');
                mark.textContent = hit.text.slice(at, at + query.length);
                line.append((from ? '\u2026' : '') + hit.text.slice(from, at), mark,
                    hit.text.slice(at + query.length, at + query.length + 90) + (hit.text.length > at + query.length + 90 ? '\u2026' : ''));
                link.append(where, line);
                results.appendChild(link);
            });
        });
    };

    const show = (open) => {
        document.documentElement.classList.toggle('pv-search-open', open);
        if (!open) return;
        document.documentElement.classList.remove('pv-drawer-open');
        input.placeholder = say(0);
        build();
        setTimeout(() => input.focus(), 50);
    };
    button.addEventListener('click', () => show(!document.documentElement.classList.contains('pv-search-open')));
    input.addEventListener('input', find);
    panel.addEventListener('click', (event) => { if (event.target.closest('a, .pv-search-close')) show(false); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') show(false); });
    const menuButton = document.querySelector('.pv-menu-btn');
    if (menuButton) menuButton.addEventListener('click', () => show(false));
});

// Logo: make both tagline lines exactly as wide as the word "NaRoM", whatever font is loaded.
document.addEventListener('DOMContentLoaded', () => {
    const name = document.querySelector('.custom-background .narom');
    const tag = document.querySelector('.custom-background .subtitle p');
    if (!name || !tag) return;
    const lines = ['Nature-inspired', 'Robotic Motion'].map((text) => {
        const line = document.createElement('span');
        line.textContent = text;
        line.style.cssText = 'display:block;width:max-content;white-space:nowrap';
        return line;
    });
    tag.replaceChildren(...lines);
    const fit = () => {
        const range = document.createRange();
        range.selectNodeContents(name);
        const width = range.getBoundingClientRect().width;
        if (!width) return;
        name.closest('.logo-section').style.width = Math.ceil(width) + 'px';
        lines.forEach((line) => { line.style.fontSize = '12px'; line.style.letterSpacing = '0px'; });
        // smaller type than would fill the width; letter spacing makes up the rest
        const size = 0.86 * 12 * width / Math.max(...lines.map((line) => line.getBoundingClientRect().width));
        lines.forEach((line) => {
            line.style.fontSize = size + 'px';
            // the shorter line gets a little letter spacing so that both end together
            const natural = line.getBoundingClientRect().width;
            line.style.letterSpacing = ((width - natural) / line.textContent.length) + 'px';
        });
    };
    fit();
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);
    if (document.fonts) document.fonts.ready.then(fit);
});

// Logo mark: a robot under a pair of maple seeds, one on each side as wings, with flapping wings and a fish tail, beside the NaRoM name (with its R in red).
document.addEventListener('DOMContentLoaded', () => {
    const box = document.querySelector('.custom-background > .bottom-meta');
    const name = document.querySelector('.custom-background .narom');
    if (!box || !name) return;
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap';
    font.addEventListener('load', () => document.fonts && document.fonts.ready.then(() => window.dispatchEvent(new Event('resize'))));
    document.head.appendChild(font);

    name.innerHTML = 'Na<i>R</i>oM';
    box.insertAdjacentHTML('afterbegin',
        '<svg class="pv-mark" preserveAspectRatio="none" viewBox="-15 1 104 90" aria-hidden="true">'
        + '<g transform="translate(0 29)"><path class="pv-mark-body" d="M24-7h26v2.6H24z"/>'
        + '<g transform="translate(11 0)"><path class="pv-mark-wing" opacity="0.5" d="M38-9C47-12 56-19 67-19c8 0 10 8 7 13-4 6-14 7-22 6-6-1-11-1-14-2z"/><path class="pv-mark-body" d="M36-9C46-13 56-20 67-20c5 0 8 3 9 6-4-3-9-4-14-3-8 2-14 7-22 11z"/><path class="pv-mark-seedvein" d="M45-10C48-7 51-3 56-1M52-14C56-10 60-4 65-1M60-17C65-13 68-8 70-3"/></g>'
        + '<g transform="matrix(-1 0 0 1 63 0)"><path class="pv-mark-wing" opacity="0.5" d="M38-9C47-12 56-19 67-19c8 0 10 8 7 13-4 6-14 7-22 6-6-1-11-1-14-2z"/><path class="pv-mark-body" d="M36-9C46-13 56-20 67-20c5 0 8 3 9 6-4-3-9-4-14-3-8 2-14 7-22 11z"/><path class="pv-mark-seedvein" d="M45-10C48-7 51-3 56-1M52-14C56-10 60-4 65-1M60-17C65-13 68-8 70-3"/></g>'
        + '<ellipse class="pv-mark-body" cx="24" cy="-6" rx="7" ry="5.4" transform="rotate(18 24 -6)"/>'
        + '<ellipse class="pv-mark-body" cx="50" cy="-6" rx="7" ry="5.4" transform="rotate(-18 50 -6)"/></g>'
        + '<path class="pv-mark-body" d="M37 4c8 5 10 16 8 27H29c-2-11 0-22 8-27zM33 34h8a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3zM34.5 45h5a2.5 2.5 0 0 1 2.5 2.5v2a2.5 2.5 0 0 1-2.5 2.5h-5a2.5 2.5 0 0 1-2.5-2.5v-2a2.5 2.5 0 0 1 2.5-2.5z"/>'
        + '<g transform="translate(37 57) scale(0.68 -0.68) translate(-37 0)">'
        + '<path class="pv-mark-cho" d="M33-3C30-12 22-20 17-30C13-38 14-45 19-45C25-45 30-36 33-27C36-18 37-10 38-4zM41-3C44-12 52-20 57-30C61-38 60-45 55-45C49-45 44-36 41-27C38-18 37-10 36-4z"/>'
        + '<path class="pv-mark-chovein" d="M35-6C32-18 25-29 19-41M33.500-8C28-18 21-27 17-37M36-10C35-22 29-33 23-41M39-6C42-18 49-29 55-41M40.500-8C46-18 53-27 57-37M38-10C39-22 45-33 51-41"/>'
        + '</g>'
        + '<circle class="pv-mark-chonut" cx="37" cy="57" r="6"/><path class="pv-mark-chovein" d="M32 56Q37 60 42 56"/>'
        + '<circle cx="37" cy="18" r="4.4" fill="#fff"/><circle class="pv-mark-body" cx="37" cy="18" r="1.8"/></svg>');
});

// Footer like publisher and institution sites: what NaRoM is, every section, links to Contact and CV, and copyright.
// Built before i18n.js runs, so the link names are translated like the menus.
document.addEventListener('DOMContentLoaded', () => {
    const funders = document.querySelector('.funders');
    if (!funders) return;
    // listed in alphabetical order, not in the order of the sections above
    const columns = [
        ['HOME', [['index.html#about', 'About'], ['index.html#biography', 'Biography'], ['index.html#statistics', 'Publication statistics']]],
        ['RESEARCH', [['index_research.html#aerial', 'Aerial Robotics'], ['index_research.html#aquatic', 'Aquatic Robotics'], ['index_research.html#multimodal', 'Multi-modal Robots'], ['index_research.html#projects', 'Research projects']]],
        ['PUBLICATIONS', [['index_publications.html#journal-publications-list', 'Journals'], ['index_publications.html#conference-publications-list', 'Conferences']]],
        ['NEWS', [['index_news.html#papers', 'Papers'], ['index_news.html#awards', 'Awards'], ['index_news.html#more', 'More news']]]
    ]
        .map(([title, links]) => [title, links.slice().sort((a, b) => a[1].localeCompare(b[1]))])
        .sort((a, b) => a[0].localeCompare(b[0]));

    const about = {
        en: ['Nature-inspired Robotic Motion', 'Contact'],
        vi: ['Chuy\u1ec3n \u0111\u1ed9ng Robot L\u1ea5y c\u1ea3m h\u1ee9ng t\u1eeb T\u1ef1 nhi\u00ean', 'Li\u00ean h\u1ec7'],
        ko: ['\uc790\uc5f0 \ubaa8\ubc29 \ub85c\ubd07 \uc6b4\ub3d9', '\uc5f0\ub77d\ucc98']
    };
    const footer = document.createElement('div');
    footer.className = 'pv-foot';
    footer.innerHTML = '<div class="pv-foot-about"><p class="pv-foot-name">NaRoM</p><p class="pv-foot-tag"></p></div>'
        + columns.map(([title, links]) => `<div class="pv-foot-col"><a class="pv-foot-title" href="${links[0][0].split('#')[0].startsWith('assets') ? 'index.html' : links[0][0].split('#')[0]}">${title}</a>`
            + links.map(([href, label]) => `<a href="${href}">${label}</a>`).join('') + '</div>').join('')
        + '<div class="pv-foot-col pv-foot-contact"><a class="pv-foot-title" href="index_contact.html"></a><a class="pv-foot-title" href="index_cv.html">CV</a></div>'
        + `<p class="pv-foot-copy">\u00a9 ${new Date().getFullYear()} Khanh Nguyen \u00b7 NaRoM</p>`;
    funders.after(footer);

    const write = () => {
        const words = about[document.documentElement.lang] || about.en;
        footer.querySelector('.pv-foot-tag').textContent = words[0];
        footer.querySelector('.pv-foot-contact .pv-foot-title').textContent = words[1];
    };
    write();
    new MutationObserver(write).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});

// Footer: only the NaRoM name, without the Konkuk seal; the copyright line keeps the last row.
document.addEventListener('DOMContentLoaded', () => {
    const seal = document.querySelector('.ku-seal-bottom');
    const foot = document.querySelector('.pv-foot');
    if (!seal || !foot) return;
    const about = foot.querySelector('.pv-foot-about');
    const head = document.createElement('div');
    head.className = 'pv-foot-head';
    const nm = about.querySelector('.pv-foot-name');
    // the N of the logo: two Dipterocarp fruits (a nut and its wings) point-reflected, same drawing as the header, in the footer's text colour
    nm.setAttribute('aria-label', 'NaRoM');
    const drawN = () => {
        if (!window.pvNLogo) return;
        const vb = window.pvNLogo.vb;
        nm.innerHTML = `<svg class="pv-foot-n pv-wordfish" viewBox="${vb.map((n) => n.toFixed(2)).join(' ')}" aria-hidden="true">${window.pvNLogo.svg}</svg>aRoM`;
    };
    nm.textContent = 'NaRoM';
    drawN();
    document.addEventListener('pv-n-ready', drawN);    head.append(nm);
    about.prepend(head);
    seal.remove(); // the university seal is shown on the Contact page, by the address
    const row = document.createElement('div');
    row.className = 'pv-foot-last';
    row.append(foot.querySelector('.pv-foot-copy'));
    foot.appendChild(row);
});

// Footer credit: what the site is and how it was made, in the language of the page.
document.addEventListener('DOMContentLoaded', () => {
    const copy = document.querySelector('.pv-foot-copy');
    if (!copy) return;
    const words = {
        en: 'Personal research website on bioinspired robots \u00b7 Built with Claude Sonnet and Opus 5.6',
        vi: 'Trang web nghi\u00ean c\u1ee9u c\u00e1 nh\u00e2n v\u1ec1 robot ph\u1ecfng sinh h\u1ecdc \u00b7 X\u00e2y d\u1ef1ng c\u00f9ng Claude Sonnet v\u00e0 Opus 5.6',
        ko: '\uc0dd\uccb4\ubaa8\ubc29 \ub85c\ubd07 \uac1c\uc778 \uc5f0\uad6c \uc6f9\uc0ac\uc774\ud2b8 \u00b7 Claude Sonnet \ubc0f Opus 5.6\uc73c\ub85c \uc81c\uc791'
    };
    const credit = document.createElement('span');
    credit.className = 'pv-foot-credit';
    copy.appendChild(credit);
    const write = () => { credit.textContent = words[document.documentElement.lang] || words.en; };
    write();
    new MutationObserver(write).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});

// The fish behind the name is exactly as long as "NaRoM".
document.addEventListener('DOMContentLoaded', () => {
    const name = document.querySelector('.custom-background .narom');
    const mark = document.querySelector('.custom-background .pv-mark');
    if (!name || !mark) return;
    const fit = () => {
        const range = document.createRange();
        range.selectNodeContents(name);
        const width = range.getBoundingClientRect().width;
        // head to tail tip covers 83 of the 90 drawing units; the figure is turned by 90 degrees
        if (width) mark.style.setProperty('--fish-length', (width * 90 / 83).toFixed(1) + 'px');
    };
    fit();
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);
    if (document.fonts) document.fonts.ready.then(fit);
    new ResizeObserver(fit).observe(name); // the logo font arrives later
});

// Logo drawn along the word "NaRoM": fish head at the N, maple-seed wings at the a,
// cho-fruit wings at the o and the tail after the M. Positions come from the letters themselves.
document.addEventListener('DOMContentLoaded', () => {
    const name = document.querySelector('.custom-background .narom');
    const holder = name && name.closest('.logo-section');
    if (!holder) return;
    const NS = 'http://www.w3.org/2000/svg';
    const art = document.createElementNS(NS, 'svg');
    art.setAttribute('class', 'pv-wordfish');
    art.setAttribute('aria-hidden', 'true');
    holder.appendChild(art);
    // the N is drawn by the svg (its two uprights are the seed wings); the real letter stays for text and layout, invisible
    const first = name.firstChild;
    if (first && first.nodeType === 3 && first.length > 1 && !name.querySelector('.pv-n')) {
        const rest = first.splitText(1);
        const ghost = document.createElement('span');
        ghost.className = 'pv-n';
        ghost.style.cssText = 'color:transparent;padding:0 0.12em 0 0.07em'; // the drawn N is wider than the letter: keep the gap to the a like the others
        name.insertBefore(ghost, rest);
        ghost.appendChild(first);
    }

    const letterBoxes = () => {
        const boxes = [];
        const walker = document.createTreeWalker(name, NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            for (let i = 0; i < node.length; i += 1) {
                const range = document.createRange();
                range.setStart(node, i);
                range.setEnd(node, i + 1);
                boxes.push(range.getBoundingClientRect());
            }
        }
        return boxes;
    };

    const draw = () => {
        const letters = letterBoxes();
        if (letters.length !== 5 || !letters[0].width) return;
        const base = holder.getBoundingClientRect();
        const [N, a, , o, M] = letters.map((box) => ({ left: box.left - base.left, right: box.right - base.left, mid: (box.left + box.right) / 2 - base.left }));
        const cy = name.getBoundingClientRect().top + name.getBoundingClientRect().height / 2 - base.top;
        const k = name.getBoundingClientRect().height / 22; // everything grows with the letters

        // one wing above (s = -1) or below (s = 1), standing clear of the letters and swept towards the tail
        // a and o are lower than the capitals: find their own middle, so both halves of a pair touch the letter alike
        const probe = document.createElement('span');
        probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        name.appendChild(probe);
        const baseline = probe.getBoundingClientRect().top - base.top;
        probe.remove();
        const pen = document.createElement('canvas').getContext('2d');
        const style = getComputedStyle(name);
        pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const half = pen.measureText('a').actualBoundingBoxAscent / 2;
        const middle = baseline - half;
        // d = 10.5 is the nutlet, which touches the letter; larger d reaches further out
        const at = (s, d) => middle + s * (half + (d - 6.6) * k); // about 2 px of space between letter and wing
        // each pair stands straight on its letter: symmetric above and below, and left and right
        const blade = (x, s) => `<path class="pv-wf-wing" d="M${x - 2 * k} ${at(s, 10)}C${x - 8 * k} ${at(s, 17)} ${x - 7 * k} ${at(s, 27)} ${x} ${at(s, 27)}C${x + 7 * k} ${at(s, 27)} ${x + 8 * k} ${at(s, 17)} ${x + 2 * k} ${at(s, 10)}Z"/>`;
        const nut = (x, s) => `<ellipse class="pv-wf-body" cx="${x}" cy="${at(s, 10.5)}" rx="${3 * k}" ry="${2.2 * k}"/>`;
        // maple seed: short slanting veins on both halves; cho fruit: three veins running along the wing
        const turn = (x, s, lean, art) => `<g transform="rotate(${lean * -s * 35} ${x} ${at(s, 10.5)})">${art}</g>`;
        const maple = (x, s) => turn(x, s, -1, blade(x, s) + `<path class="pv-wf-vein" d="M${x} ${at(s, 12)}V${at(s, 24)}M${x} ${at(s, 15)}L${x - 3.5 * k} ${at(s, 19)}M${x} ${at(s, 15)}L${x + 3.5 * k} ${at(s, 19)}M${x} ${at(s, 19)}L${x - 3.5 * k} ${at(s, 23)}M${x} ${at(s, 19)}L${x + 3.5 * k} ${at(s, 23)}"/>`) + nut(x, s);
        const cho = (x, s) => turn(x, s, 1, blade(x, s) + `<path class="pv-wf-vein" d="M${x} ${at(s, 12)}V${at(s, 25)}M${x - 1 * k} ${at(s, 13)}Q${x - 5.5 * k} ${at(s, 18)} ${x - 3 * k} ${at(s, 24)}M${x + 1 * k} ${at(s, 13)}Q${x + 5.5 * k} ${at(s, 18)} ${x + 3 * k} ${at(s, 24)}"/>`) + nut(x, s);

        // helicopter rotor on a short mast above the R
        const hubX = a.mid; // rotor stands on the a
        const foilX = o.mid; // flapping foil hangs under the o
        const topR = baseline - pen.measureText('a').actualBoundingBoxAscent;
        const hubY = topR - 6 * k;
        const rotorBlade = (d) => `<path class="pv-wf-wing" d="M${hubX} ${hubY}C${hubX + d * 4 * k} ${hubY - 3.4 * k} ${hubX + d * 12 * k} ${hubY - 3.2 * k} ${hubX + d * 14 * k} ${hubY - 0.6 * k}C${hubX + d * 12 * k} ${hubY + 1.6 * k} ${hubX + d * 4 * k} ${hubY + 1.4 * k} ${hubX} ${hubY}Z"/>`
            + `<path class="pv-wf-vein" d="M${hubX + d * 2 * k} ${hubY - 0.6 * k}L${hubX + d * 12 * k} ${hubY - 0.9 * k}"/>`;
        const rotor = rotorBlade(-1) + rotorBlade(1)
            + `<path class="pv-wf-strut" d="M${hubX} ${hubY}V${topR + 0.5 * k}"/><circle class="pv-wf-body" cx="${hubX}" cy="${hubY}" r="${2 * k}"/>`;

        // Javan cucumber seed (Alsomitra) in place of the rotor: a small seed between two broad, thin, veined glider wings
        // one broad membrane, as in the photo: a crescent with two raised lobes and a dip on top, pointed underneath; the seed sits in the middle
        const J = (x, y) => `${hubX + x * k} ${hubY + y * k}`;
        const membrane = `M${J(0, -2.4)}C${J(6, -2.6)} ${J(12, -5)} ${J(16, -6.6)}C${J(19, -7.4)} ${J(21, -5.6)} ${J(20, -3)}C${J(18.5, 1.5)} ${J(9, 5.8)} ${J(0, 7)}`
            + `C${J(-9, 5.8)} ${J(-18.5, 1.5)} ${J(-20, -3)}C${J(-21, -5.6)} ${J(-19, -7.4)} ${J(-16, -6.6)}C${J(-12, -5)} ${J(-6, -2.6)} ${J(0, -2.4)}Z`;
        const javaSeed = `<path class="pv-wf-wing" d="${membrane}"/>`
            + `<path class="pv-wf-vein" d="M${J(-3, 0.6)}C${J(-8, -1)} ${J(-13, -2.6)} ${J(-17, -4.6)}M${J(3, 0.6)}C${J(8, -1)} ${J(13, -2.6)} ${J(17, -4.6)}"/>`
            + `<ellipse class="pv-wf-body" cx="${hubX}" cy="${hubY + 1.4 * k}" rx="${2.6 * k}" ry="${3.6 * k}"/>`;

        // flapping foil under the R: round leading edge towards the head, sharp trailing edge, on a short strut
        const footY = baseline + 6.5 * k;
        const foil = `<g transform="translate(${foilX + 6 * k} ${footY - 2.5 * k}) rotate(9) scale(0.78 -0.78) translate(${-foilX} ${-footY})"><path class="pv-wf-wing" d="M${foilX - 10 * k} ${footY}C${foilX - 8 * k} ${footY - 6.2 * k} ${foilX + 4 * k} ${footY - 5.6 * k} ${foilX + 13 * k} ${footY + 2 * k}C${foilX + 4 * k} ${footY - 1.4 * k} ${foilX - 4 * k} ${footY - 1 * k} ${foilX - 10 * k} ${footY}Z"/>`
            + `</g>`;

        const end = M.right + 22.5 * k;
        // a fan of fin rays: a pale lobe on a firm leading edge, as in a tuna tail (dir = 1 points back, dir = -1 forward).
        // oy0 sets how far the root sits from the centre line, so that two lobes can start from two separate points.
        const fan = (px, dir, oy0, s, grow = 1) => {
            const X = (dx) => px + dir * dx * grow * k;
            const oy = cy + s * oy0 * k;
            const Y = (dy) => oy + s * dy * grow * k;
            const lead = `M${X(0)} ${Y(1.8)}C${X(3)} ${Y(6.5)} ${X(7.5)} ${Y(11)} ${X(15.5)} ${Y(13)}`;
            const trail = `L${X(12.4)} ${Y(10.9)}L${X(13)} ${Y(10.2)}L${X(10)} ${Y(8.4)}L${X(10.6)} ${Y(7.6)}L${X(7.8)} ${Y(5.6)}L${X(8.4)} ${Y(4.9)}L${X(6)} ${Y(2.8)}L${X(6.6)} ${Y(2)}L${X(4.6)} ${oy}H${X(0)}Z`;
            const rays = [[13.6, 11.6], [11.8, 9.6], [9.8, 7.6], [8, 5.4], [6.4, 3]]
                .map(([dx, dy]) => `M${X(0.6)} ${Y(1)}Q${X(dx * 0.45)} ${Y(dy * 0.75)} ${X(dx)} ${Y(dy)}`).join('');
            return `<path class="pv-wf-wing" d="${lead}${trail}"/><path class="pv-wf-ray" d="${rays}"/><path class="pv-wf-edge" d="${lead}"/>`;
        };
        // front: the two seed wings, mirrored, each on its own hinge dot, so it reads as a flapping-wing robot
        const hingeX = N.left - 5 * k;
        // a real seed wing (samara): dark nutlet on the hinge, one veined blade swept forward and outward
        const seed = (s) => {
            const py = cy + s * 3.4 * k;
            const turnBy = s < 0 ? 222 : '138'; // same spread as the tail fan; upper wing points up-left, lower wing is its mirror image
            const flip = s < 0 ? '' : ' scale(1 -1)';
            const blade2 = `M${1 * k} ${-1.6 * k}C${5 * k} ${-7 * k} ${15 * k} ${-6.6 * k} ${19 * k} ${-2 * k}C${16 * k} ${1.8 * k} ${6 * k} ${2.4 * k} ${1 * k} ${1.4 * k}Z`;
            // upper seed: maple (short slanting veins on both halves); lower seed: cho (veins running along the wing)
            const veins = s < 0
                ? `M${1.5 * k} ${-0.2 * k}L${18 * k} ${-2.2 * k}`
                    + `M${5 * k} ${-0.6 * k}L${7 * k} ${-4.6 * k}M${8.5 * k} ${-1 * k}L${11 * k} ${-5.2 * k}M${12 * k} ${-1.4 * k}L${15 * k} ${-4.8 * k}`
                    + `M${5 * k} ${-0.2 * k}L${7.5 * k} ${1.4 * k}M${9 * k} ${-0.6 * k}L${11.5 * k} ${0.8 * k}`
                : `M${1.5 * k} ${-0.2 * k}L${18 * k} ${-2.2 * k}`
                    + `M${2 * k} ${-1 * k}Q${10 * k} ${-6 * k} ${17 * k} ${-3.4 * k}M${2 * k} ${0.6 * k}Q${10 * k} ${2 * k} ${16 * k} ${-0.6 * k}`;
            return `<g transform="translate(${hingeX} ${py}) rotate(${turnBy})${flip}"><path class="pv-wf-wing" d="${blade2}"/><path class="pv-wf-vein" d="${veins}"/></g>`
                + `<ellipse class="pv-wf-body" cx="${hingeX}" cy="${py}" rx="${2.4 * k}" ry="${1.9 * k}"/>`;
        };
        // N: the two uprights are seed wings (nutlet at one end, veined blade), the diagonal stays as a bar
        const capTop = baseline - pen.measureText('N').actualBoundingBoxAscent;
        const xL = N.left + 3.2 * k, xR = N.right - 3.2 * k, wd = 3.9 * k, nh = baseline - capTop, wh = 0.78 * nh;
        const wing = (x, down, maple) => {
            const pad = (nh - wh) / 2; // both wings cover the same height, centred on the letter
            const y = (v) => down ? capTop + pad + v * wh : baseline - pad - v * wh; // v runs from the nutlet end (0) to the tip (1)
            const side = (sgn, v) => x + sgn * wd * v;
            // same shapes as the first drawing: a blunt blade, width at wd; u along the blade (0 to 1) -> v
            const vv = (u) => 0.12 + 0.88 * u;
            const blade = `M${side(-0.25, 1)} ${y(0.12)}C${side(-1, 1)} ${y(vv(0.41))} ${side(-0.875, 1)} ${y(1)} ${x} ${y(1)}C${side(0.875, 1)} ${y(1)} ${side(1, 1)} ${y(vv(0.41))} ${side(0.25, 1)} ${y(0.12)}Z`;
            // maple: centre vein with two short slanting pairs; cho: centre vein and two long curved veins
            const veins = maple
                ? `M${x} ${y(vv(0.12))}V${y(vv(0.82))}`
                    + `M${x} ${y(vv(0.29))}L${side(-0.44, 1)} ${y(vv(0.53))}M${x} ${y(vv(0.29))}L${side(0.44, 1)} ${y(vv(0.53))}`
                    + `M${x} ${y(vv(0.53))}L${side(-0.44, 1)} ${y(vv(0.76))}M${x} ${y(vv(0.53))}L${side(0.44, 1)} ${y(vv(0.76))}`
                : `M${x} ${y(vv(0.12))}V${y(vv(0.88))}`
                    + `M${side(-0.125, 1)} ${y(vv(0.18))}Q${side(-0.69, 1)} ${y(vv(0.47))} ${side(-0.375, 1)} ${y(vv(0.82))}`
                    + `M${side(0.125, 1)} ${y(vv(0.18))}Q${side(0.69, 1)} ${y(vv(0.47))} ${side(0.375, 1)} ${y(vv(0.82))}`;
            
            return `<path class="pv-wf-wing" d="${blade}"/><path class="pv-wf-vein pv-wf-fine" d="${veins}"/>`
                + `<ellipse class="pv-wf-body" cx="${x}" cy="${y(0.06)}" rx="${1.8 * k}" ry="${1.4 * k}"/>`;
        };
        const diag = `<path class="pv-wf-body" d="M${xL - 0.2 * k} ${capTop + 1.5 * k}L${xL + 1.8 * k} ${capTop + 1.5 * k}L${xR + 0.2 * k} ${baseline - 1.5 * k}L${xR - 1.8 * k} ${baseline - 1.5 * k}Z"/>`;
        const bigN = wing(xL, true, true) + wing(xR, false, false) + diag; /* diag replaced below */ // the wings sit behind the diagonal
        // brushed letters: every letter is a few strokes with swelling and thinning width, like a brush (the real text is invisible)
        const brushPts = (pts, wf) => {
            const left = [], right = [];
            pts.forEach((p, i) => {
                const a0 = pts[Math.max(0, i - 1)], a1 = pts[Math.min(pts.length - 1, i + 1)];
                const dx = a1[0] - a0[0], dy = a1[1] - a0[1], len = Math.hypot(dx, dy) || 1;
                const w = wf(i / (pts.length - 1)) * (1 + 0.06 * Math.sin(i * 1.9)) / 2;
                left.push([p[0] - dy / len * w, p[1] + dx / len * w]);
                right.push([p[0] + dy / len * w, p[1] - dx / len * w]);
            });
            const all = left.concat(right.reverse());
            return `<path class="pv-wf-body" d="M${all.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('L')}Z"/>`;
        };
        const strokeLine = (x0, y0, x1, y1, w0, w1, bow = 0.6) => {
            const pts = [], n = 16, nx = -(y1 - y0), ny = x1 - x0, nl = Math.hypot(nx, ny) || 1;
            for (let i = 0; i <= n; i += 1) {
                const u = i / n, off = bow * k * Math.sin(u * Math.PI);
                pts.push([x0 + (x1 - x0) * u + nx / nl * off, y0 + (y1 - y0) * u + ny / nl * off]);
            }
            return brushPts(pts, (u) => (w0 + (w1 - w0) * u) * (0.8 + 0.2 * Math.sin(u * Math.PI)));
        };
        const ring = (cx, cy, ra, rb, w, start = -2.3, nExp = 3.4) => {
            const pts = [], n = 44, e = 2 / nExp;
            for (let i = 0; i <= n; i += 1) {
                const th = start + (i / n) * (Math.PI * 2 + 0.35), c = Math.cos(th), s = Math.sin(th);
                pts.push([cx + ra * Math.sign(c) * Math.abs(c) ** e, cy + rb * Math.sign(s) * Math.abs(s) ** e]);
            }
            return brushPts(pts, (u) => w * (0.62 + 0.5 * Math.sin(u * Math.PI)) * (1 + 0.16 * Math.sin(u * Math.PI * 2 + 0.6)));
        };
        const W = 3.0 * k, aTop = topR, xh = baseline - aTop;
        const brushDiag = strokeLine(xL, capTop + 1.6 * k, xR, baseline - 1.6 * k, 2.6 * k, 2.6 * k, 0.5);
        // a: the usual two-storey a, brushed: an arch on top, a small bowl below and the upright on the right
        const strokeCurve = (c, w0, w1) => {
            const pts = [], n = 18;
            for (let i = 0; i <= n; i += 1) {
                const u = i / n, v = 1 - u;
                pts.push([0, 1].map((j) => v * v * v * c[0][j] + 3 * v * v * u * c[1][j] + 3 * v * u * u * c[2][j] + u * u * u * c[3][j]));
            }
            return brushPts(pts, (u) => (w0 + (w1 - w0) * u) * (0.85 + 0.15 * Math.sin(u * Math.PI)));
        };
        const axl = a.left + 1.6 * k, axr = a.right - 2.0 * k, aw = axr - axl;
        const brushA = strokeLine(axr, aTop + 1.6 * k, axr, baseline - 0.2 * k, W * 0.95, W * 0.85, 0.35)
            + strokeCurve([[axl + 0.4 * k, aTop + 3.2 * k], [axl + 1.6 * k, aTop - 0.4 * k], [axr - 3.4 * k, aTop - 0.6 * k], [axr - 0.2 * k, aTop + 2.4 * k]], W * 0.8, W * 0.95)
            + ring(axl + aw * 0.42, aTop + xh * 0.68, aw * 0.36, xh * 0.25, W * 0.85, -2.5);
        const brushO = ring((o.left + o.right) / 2, aTop + xh / 2, (o.right - o.left) / 2 - 1.9 * k, xh / 2 - 1.2 * k, W, -1.9);
        const mxl = M.left + 2.3 * k, mxr = M.right - 2.3 * k, mxm = (M.left + M.right) / 2, myT = capTop + 0.5 * k, myB = baseline - 0.2 * k, myV = capTop + 0.66 * nh;
        const brushM = strokeLine(mxl, myB, mxl, myT, W * 1.05, W * 0.9, 0.5) + strokeLine(mxl, myT, mxm, myV, W * 0.95, W * 0.8, 0.4)
            + strokeLine(mxm, myV, mxr, myT, W * 0.8, W * 0.95, 0.4) + strokeLine(mxr, myT, mxr, myB, W * 0.9, W * 1.05, 0.5);
        const brushedLetters = brushA + brushO + brushM;
        // R: the upright is the Java seed turned by 90 degrees (lobes to the right), bowl and leg drawn as strokes; the real letter is invisible
        const Rb = { left: letters[2].left - base.left, right: letters[2].right - base.left };
        const sw = 3.6 * k, rx = Rb.right - 0.9 * k, rMid = capTop + nh * 0.55;
        const sS = nh / (2 * 21 * k) * 1.0, sCx = Rb.left + 3.2 * k, sCy = (capTop + baseline) / 2;
        const stemR = `<g transform="translate(${sCx} ${sCy}) rotate(-90) scale(${sS}) translate(${-hubX} ${-hubY})">${javaSeed}</g>`
            // the rest of the R is brushed: the upper hook starts at the upper tip of the seed, the lower hook ends in the heart of the seed, then the leg
            + (() => {
                const bez = (c, t) => {
                    const u = 1 - t;
                    return [0, 1].map((i) => u * u * u * c[0][i] + 3 * u * u * t * c[1][i] + 3 * u * t * t * c[2][i] + t * t * t * c[3][i]);
                };
                const brush = (segs, widths) => {
                    const left = [], right = [], n = 14;
                    segs.forEach((c, s) => {
                        for (let i = (s ? 1 : 0); i <= n; i += 1) {
                            const t = i / n, p = bez(c, t), q = bez(c, Math.min(1, t + 0.02)), r = bez(c, Math.max(0, t - 0.02));
                            const dx = q[0] - r[0], dy = q[1] - r[1], len = Math.hypot(dx, dy) || 1;
                            const w = (widths[s] + (widths[s + 1] - widths[s]) * t) * (1 + 0.07 * Math.sin((s * n + i) * 1.9)) / 2; // a little unevenness, like a dry brush
                            left.push([p[0] - dy / len * w, p[1] + dx / len * w]);
                            right.push([p[0] + dy / len * w, p[1] - dx / len * w]);
                        }
                    });
                    const pts = left.concat(right.reverse());
                    return `<path class="pv-wf-r" d="M${pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('L')}Z"/>`;
                };
                const P = (x, y) => [x, y];
                const xr = Rb.right - 0.3 * k, top = capTop + 1.6 * k, midY = sCy + 0.9 * k, cx0 = sCx - 0.9 * k;
                const hook = brush([
                    [P(cx0, top + 0.2 * k), P(cx0 + 3 * k, top - 1 * k), P(xr - 6 * k, top - 0.6 * k), P(xr - 2.6 * k, top + 0.6 * k)],
                    [P(xr - 2.6 * k, top + 0.6 * k), P(xr + 0.8 * k, top + 1.6 * k), P(xr + 0.6 * k, midY - 5.6 * k), P(xr - 2.4 * k, midY - 1.6 * k)],
                    [P(xr - 2.4 * k, midY - 1.6 * k), P(xr - 4.5 * k, midY + 0.8 * k), P(xr - 8 * k, midY + 0.6 * k), P(sCx + 1 * k, midY + 0.2 * k)]
                ], [3.8 * k, 3.9 * k, 3.2 * k, 1.6 * k]);
                // leg: the same foil as under the o and over the a (round leading edge at the bowl, sharp trailing edge), one more pose of the moving foil
                const lx0 = sCx + 2.4 * k, ly0 = midY, lx1 = xr + 0.6 * k, ly1 = baseline - 0.4 * k;
                const lAng = Math.atan2(ly1 - ly0, lx1 - lx0) * 180 / Math.PI, lLen = Math.hypot(lx1 - lx0, ly1 - ly0), ls = lLen / (23 * k) * 1.05;
                const leg = `<g transform="translate(${(lx0 + lx1) / 2} ${(ly0 + ly1) / 2}) rotate(${lAng}) scale(${ls})"><path class="pv-wf-wing" d="M${-10 * k} 0C${-8 * k} ${-6.2 * k} ${4 * k} ${-5.6 * k} ${13 * k} ${2 * k}C${4 * k} ${-1.4 * k} ${-4 * k} ${-1 * k} ${-10 * k} 0Z" transform="translate(${-1.5 * k} ${1.8 * k})"/></g>`;
                return hook + leg;
            })();
        // N: the diagonal is a two-bladed rotor lying along it (hub in the middle); the a carries a flexible foil (S-shaped camber line)
        const dxN = xR - xL, dyN = (baseline - 1.6 * k) - (capTop + 1.6 * k), halfLen = Math.hypot(dxN, dyN) / 2;
        const cxN = (xL + xR) / 2, cyN = (capTop + baseline) / 2, angN = Math.atan2(dyN, dxN) * 180 / Math.PI;
        const bs = halfLen / (14 * k);
        const rotorN = (d) => `<g transform="translate(${cxN} ${cyN}) rotate(${angN + (d < 0 ? 180 : 0)}) scale(${bs * 0.85} ${bs * 1.15})">`
            + `<path class="pv-wf-wing" d="M0 0C${4 * k} ${-3.6 * k} ${12 * k} ${-3.4 * k} ${14.5 * k} ${-0.6 * k}C${12 * k} ${1.8 * k} ${4 * k} ${1.6 * k} 0 0Z"/><path class="pv-wf-vein pv-wf-fine" fill="none" d="M0 0C${4 * k} ${-3.6 * k} ${12 * k} ${-3.4 * k} ${14.5 * k} ${-0.6 * k}C${12 * k} ${1.8 * k} ${4 * k} ${1.6 * k} 0 0Z"/>`
            + `<path class="pv-wf-vein pv-wf-fine" d="M${1.5 * k} ${-0.6 * k}L${12.5 * k} ${-0.9 * k}"/></g>`;
        const rotorDiag = rotorN(1) + rotorN(-1) + `<circle class="pv-wf-body" cx="${cxN}" cy="${cyN}" r="${1.9 * k}"/>`;
        // foil over the a: exactly the same foil as under the o and in the leg of the R (round leading edge, cambered back, sharp trailing edge), raised at the end of the path
        const flexFoil = `<g transform="translate(${hubX} ${hubY}) rotate(-12) scale(0.95)"><path class="pv-wf-wing" d="M${-10 * k} 0C${-8 * k} ${-6.2 * k} ${4 * k} ${-5.6 * k} ${13 * k} ${2 * k}C${4 * k} ${-1.4 * k} ${-4 * k} ${-1 * k} ${-10 * k} 0Z"/></g>`;
        const sc = 0.75;
        const shrink = (x, y, svg) => `<g transform="translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})">${svg}</g>`;
        // N, simple (after the chosen mock-up): a leaf-winged upright on each side and a two-leaf diagonal, joined by seed nuts
        const nl = N.left + 0.9 * k, nr = N.right - 0.9 * k, nTop = capTop + 1.3 * k, nBot = baseline - 1.3 * k, nMx = (nl + nr) / 2, nMy = (nTop + nBot) / 2;
        // a leaf between two points; kind: 'maple' (short slanting veins), 'cho' (long curved veins) or 'mid' (midrib only). Every vein stays inside the leaf.
        const leaf = (x0, y0, x1, y1, w, kind) => {
            const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), nx = -dy / len * w, ny = dx / len * w; // (nx, ny): normal of length w
            const P = (u, s) => [x0 + dx * u + nx * 2 * u * (1 - u) * s, y0 + dy * u + ny * 2 * u * (1 - u) * s]; // s = share of the leaf's half-width at u (1 = the edge)
            const body = `M${x0} ${y0}Q${(x0 + x1) / 2 + nx} ${(y0 + y1) / 2 + ny} ${x1} ${y1}Q${(x0 + x1) / 2 - nx} ${(y0 + y1) / 2 - ny} ${x0} ${y0}Z`;
            const m = (u, s) => P(u, s).map((n) => n.toFixed(2)).join(' ');
            let v = `M${m(0.1, 0)}L${m(0.92, 0)}`;
            if (kind === 'maple') {
                [[0.3, 0.52], [0.52, 0.74]].forEach(([u0, u1]) => { v += `M${m(u0, 0)}L${m(u1, 0.72)}M${m(u0, 0)}L${m(u1, -0.72)}`; });
            } else if (kind === 'cho') {
                v += `M${m(0.14, 0.1)}Q${m(0.45, 0.62)} ${m(0.82, 0.5)}M${m(0.14, -0.1)}Q${m(0.45, -0.62)} ${m(0.82, -0.5)}`;
            }
            return `<path class="pv-wf-wing" d="${body}"/><path class="pv-wf-vein pv-wf-fine" d="${v}"/>`;
        };
        // cho fruit wing: a long blade that rises from its nutlet and curves towards the a; veins follow the curve and stay inside
        const bendLeaf = (x0, y0, xc, yc, x1, y1, w) => {
            const C = (u) => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * xc + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * yc + u * u * y1];
            const D = (u) => [2 * (1 - u) * (xc - x0) + 2 * u * (x1 - xc), 2 * (1 - u) * (yc - y0) + 2 * u * (y1 - yc)];
            const at = (u, s) => { const c = C(u), d = D(u), l = Math.hypot(d[0], d[1]) || 1, hw = w * 2 * u * (1 - u) * 1.0; return [c[0] - d[1] / l * hw * s, c[1] + d[0] / l * hw * s]; };
            const side = (s, a, b) => { const p = []; for (let i = 0; i <= 18; i += 1) p.push(at(a + (b - a) * i / 18, s)); return p; };
            const fmt = (p) => p.map((q) => `${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join('L');
            const body = `M${fmt(side(1, 0, 1).concat(side(-1, 0, 1).reverse()))}Z`;
            const veins = `M${fmt(side(0, 0.1, 0.93))}M${fmt(side(0.55, 0.14, 0.8))}M${fmt(side(-0.55, 0.14, 0.8))}`;
            return `<path class="pv-wf-wing" d="${body}"/><path class="pv-wf-vein pv-wf-fine" d="${veins}"/>`;
        };
        const choWing = bendLeaf(nr - 1.2 * k, nBot, nr - 1.2 * k, nTop + 1 * k, nr + 3 * k, nTop, 4.4 * k);
        // maple samara wing as in the photo: narrow at the nutlet, widest near the far end with a rounded tip, one edge nearly straight (inside), the other bulging (outside); many fine veins fan out from the nutlet
        const samara = (x0, y0, x1, y1, w) => {
            const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux; // n points to the screen-left for a wing hanging down
            const hw = (u) => w * 1.15 * Math.sqrt(u) * Math.sqrt(Math.max(0, 1 - u ** 3));
            const pt = (u, s, bias) => [x0 + dx * u + nx * hw(u) * s * bias, y0 + dy * u + ny * hw(u) * s * bias];
            const fmt = (p) => p.map((q) => `${q[0].toFixed(2)} ${q[1].toFixed(2)}`).join('L');
            const out = [], inn = [];
            for (let i = 0; i <= 24; i += 1) { const u = i / 24; out.push(pt(u, 1, 1.3)); inn.push(pt(u, -1, 0.55)); }
            const body = `M${fmt(out.concat(inn.reverse()))}Z`;
            let veins = '';
            [-0.8, -0.4, 0, 0.4, 0.8].forEach((j) => {
                const bias = j > 0 ? 1.3 : 0.55, s = j, pts = [];
                for (let i = 0; i <= 14; i += 1) { const u = 0.08 + 0.84 * i / 14; const c = pt(u, 1, 0); const h = hw(u) * bias * s * Math.pow(u, 0.5); pts.push([c[0] + nx * h, c[1] + ny * h]); }
                veins += `M${fmt(pts)}`;
            });
            return `<path class="pv-wf-wing" d="${body}"/><path class="pv-wf-vein pv-wf-fine" d="${veins}"/>`;
        };
        const mapleWing = samara(nl + 1.2 * k, nTop, nl + 0.2 * k, nBot, 3.8 * k);
        const nutDot = (x, y, r) => `<circle class="pv-wf-body" cx="${x}" cy="${y}" r="${r * k}"/>`;
        // the free ends of the two uprights have no nut; the left upright is a maple seed, the right one a cho fruit
        // the diagonal (the old propeller): the Java seed, its two wings lying along the diagonal, the seed in the middle
        const dx0 = nl + 1.2 * k, dx1 = nr - 1.2 * k;
        const dAng = Math.atan2(nBot - nTop, dx1 - dx0) * 180 / Math.PI, dLen = Math.hypot(dx1 - dx0, nBot - nTop);
        const diagSeed = `<g transform="translate(${nMx} ${nMy}) rotate(${dAng}) scale(${dLen / (40 * k) * 0.95} ${dLen / (40 * k) * 0.55}) translate(${-hubX} ${-hubY})">${javaSeed}</g>`;
        // N from two cho fruits turned 180 degrees about the centre (so they mirror each other): each fruit has a nutlet and two wings of different length that are offset from each other.
        // The first fruit hangs from the top-left nutlet (long wing = the left upright, bending outwards; short wing = half of the diagonal); the second is its point reflection.
        const chiSet = (rf) => {
            const R = (x, y) => (rf ? [2 * nMx - x, 2 * nMy - y] : [x, y]);
            const bl = (x0, y0, xc, yc, x1, y1, w) => { const a = R(x0, y0), c = R(xc, yc), e = R(x1, y1); return bendLeaf(a[0], a[1], c[0], c[1], e[0], e[1], w); };
            const nutX = nl + 1.8 * k;
            const upright = bl(nutX, nTop + 0.6 * k, nutX - 0.4 * k, nBot - 4 * k, nl - 1.6 * k, nBot - 0.4 * k, 4.2 * k);   // long wing, curving outwards
            const half = bl(nutX + 0.6 * k, nTop + 0.8 * k, nMx - 2.5 * k, nMy - 3.2 * k, nMx + 0.6 * k, nMy + 0.2 * k, 3 * k); // short wing towards the middle, slightly offset
            const p = R(nutX, nTop);
            return upright + half + nutDot(p[0], p[1], 2);
        };
        const simpleN = chiSet(false) + chiSet(true);
// Scientific layer: an insect flies from the o to the a along a trajectory with a Gaussian-process style uncertainty band
        // (narrow at the observed points, wider between them), and a small neural network sits under the word.
        const gx0 = o.mid - 8 * k, gx1 = N.mid, gyB = capTop - 6 * k, nPts = 60;
        const gp = (tt) => [gx0 + (gx1 - gx0) * tt, gyB + 1.4 * k * Math.sin(tt * Math.PI * 2.5)];
        const gh = (tt) => k * (0.5 + 1.9 * Math.abs(Math.sin(tt * Math.PI * 3)));
        const gTop = [], gBot = [];
        for (let i = 0; i <= nPts; i += 1) { const tt = i / nPts, q = gp(tt); gTop.push(`${q[0].toFixed(2)} ${(q[1] - gh(tt)).toFixed(2)}`); gBot.push(`${q[0].toFixed(2)} ${(q[1] + gh(tt)).toFixed(2)}`); }
        const gMid = []; for (let i = 0; i <= nPts; i += 1) { const q = gp(i / nPts); gMid.push(`${q[0].toFixed(2)} ${q[1].toFixed(2)}`); }
        const band = `<path class="pv-wf-band" d="M${gTop.join('L')}L${gBot.reverse().join('L')}Z"/>`;
        const trail = `<path class="pv-wf-trail" d="M${gMid.join('L')}"/>`;
        const obs = [0, 1 / 3, 2 / 3].map((tt) => { const q = gp(tt); return `<circle class="pv-wf-body" cx="${q[0]}" cy="${q[1]}" r="${0.95 * k}"/>`; }).join('');
        const eEnd = gp(1), eAng = Math.atan2(1.4 * k * Math.cos(Math.PI * 2.5) * Math.PI * 2.5, gx1 - gx0) * 180 / Math.PI;
        // hummingbird in side view (the flapping-wing flyer above the word), heading to the left: long thin beak, tilted body, forked tail, two raised wings
        const HQ = (x, y) => `${(x * k).toFixed(2)} ${(y * k).toFixed(2)}`;
        const insectAt = (ex, ey) => `<g transform="translate(${ex} ${ey}) scale(-0.95 0.95)">`
            + `<path class="pv-wf-wing" d="M${HQ(0.4, -0.6)}C${HQ(-1.6, -1.8)} ${HQ(-5, -3.2)} ${HQ(-8, -3)}C${HQ(-6.2, -1.4)} ${HQ(-3, -0.2)} ${HQ(0.4, -0.6)}Z"/>`
            + `<path class="pv-wf-body" d="M${HQ(-3, 0.8)}L${HQ(-5.8, 2.4)}L${HQ(-4.4, 3.1)}L${HQ(-2.4, 1.8)}Z"/>`
            + `<ellipse class="pv-wf-body" cx="0" cy="0" rx="${3.7 * k}" ry="${1.7 * k}" transform="rotate(-18)"/>`
            + `<circle class="pv-wf-body" cx="${(3.9 * k).toFixed(2)}" cy="${(-2 * k).toFixed(2)}" r="${1.45 * k}"/>`
            + `<path class="pv-wf-body" d="M${HQ(5.1, -2.5)}L${HQ(9.4, -3.3)}L${HQ(5.1, -1.7)}Z"/>`
            + `<path class="pv-wf-wing" d="M${HQ(0.6, -0.8)}C${HQ(-0.4, -3.6)} ${HQ(-2.6, -6)} ${HQ(-5.6, -6.4)}C${HQ(-4.6, -3.8)} ${HQ(-2.6, -1.4)} ${HQ(0.6, -0.8)}Z"/></g>`;
        // network ring as in the mock-up: an open regular hexagon (closed on the left, open on the right) around the N, thick rounded pink strokes,
        // pale big nodes at the top and bottom, dark small nodes at the other three corners
        const hR = (nh + 13 * k) / 2, hcx = nMx - 0.5 * k, hcy = nMy, hv = (deg) => [hcx + 1.16 * hR * Math.cos(deg * Math.PI / 180), hcy + hR * Math.sin(deg * Math.PI / 180)]; // a little wider than a regular hexagon, so it does not hug the N
        const hTop = hv(-90), hUR = hv(-30), hUL = hv(-150), hLL = hv(150), hBot = hv(90);
        const links = `M${hUL.join(' ')}L${hLL.join(' ')}L${hBot.join(' ')}`;
        const dots = [[hBot, 'L', 2.3], [hUL, 'D', 1.9], [hLL, 'D', 1.9]]
            .map(([p, kind, r]) => `<circle class="pv-wf-node${kind}" cx="${p[0].toFixed(2)}" cy="${p[1].toFixed(2)}" r="${r * k}"/>`).join('');
        // a sea turtle swims below the word from the R to the M (the opposite way to the hummingbird); side view, dashed trail behind it
        const rMidX = (letters[2].left + letters[2].right) / 2 - base.left;
        const ty = baseline + 6.4 * k, tx0 = rMidX, tx1 = M.mid;
        const tp = (tt) => [tx0 + (tx1 - tx0) * tt, ty + 0.6 * k * Math.sin(tt * Math.PI * 2 + 1)];
        const tPts = []; for (let i = 0; i <= 50; i += 1) { const q = tp(i / 50); tPts.push(`${q[0].toFixed(2)} ${q[1].toFixed(2)}`); }
        const tEnd = tp(1), tAng = Math.atan2(0.6 * k * Math.cos(Math.PI * 2 + 1) * Math.PI * 2, tx1 - tx0) * 180 / Math.PI;
        const tObs = [0, 0.5].map((tt) => { const q = tp(tt); return `<circle class="pv-wf-body" cx="${q[0]}" cy="${q[1]}" r="${0.9 * k}"/>`; }).join('');
        const Q = (x, y) => `${(x * k).toFixed(2)} ${(y * k).toFixed(2)}`;
        const turtle = `<g transform="translate(${(tEnd[0] - 4 * k).toFixed(2)} ${tEnd[1].toFixed(2)}) rotate(${(tAng * 0.4).toFixed(2)}) scale(0.78)">`
            + `<path class="pv-wf-wing" d="M${Q(-3.4, 1)}C${Q(-3.2, 3.2)} ${Q(-4.6, 5)} ${Q(-7, 4.6)}C${Q(-6.2, 3.2)} ${Q(-5.6, 1.6)} ${Q(-5, 0.8)}Z"/>`                 // rear flipper (down)
            + `<path class="pv-wf-wing" d="M${Q(-5.2, 0.5)}L${Q(-8, 1.3)}L${Q(-5.2, 1.7)}Z"/>`                                                                           // tail
            + `<path class="pv-wf-wing" d="M${Q(3.4, -3.4)}C${Q(4.6, -5.6)} ${Q(3.6, -8.2)} ${Q(0.8, -9.2)}C${Q(0.2, -6.8)} ${Q(0.8, -4.6)} ${Q(1.8, -3.4)}Z"/>`           // front flipper (up)
            + `<ellipse class="pv-wf-wing" cx="${(6.3 * k).toFixed(2)}" cy="${(-1.2 * k).toFixed(2)}" rx="${2.1 * k}" ry="${1.55 * k}" transform="rotate(-10 ${(6.3 * k).toFixed(2)} ${(-1.2 * k).toFixed(2)})"/>` // head
            + `<path class="pv-wf-wing" d="M${Q(-5.2, 1)}C${Q(-5.4, -3.6)} ${Q(-2.4, -5.4)} ${Q(1, -5.2)}C${Q(4, -5)} ${Q(5.4, -2.6)} ${Q(5.2, 1)}C${Q(2, 2.6)} ${Q(-2.6, 2.6)} ${Q(-5.2, 1)}Z"/>` // shell
            + `<path class="pv-wf-vein pv-wf-fine" d="M${Q(-1.9, -5)}C${Q(-2.3, -3)} ${Q(-2.3, -1)} ${Q(-1.8, 1.7)}M${Q(1.5, -5.1)}C${Q(1.9, -3)} ${Q(1.9, -1)} ${Q(1.6, 1.8)}M${Q(-4.4, -2.7)}C${Q(-2, -3.5)} ${Q(2, -3.5)} ${Q(4.4, -2.6)}M${Q(-4.8, -0.2)}C${Q(-2, -1)} ${Q(2, -1)} ${Q(5, -0.1)}"/>`
            + `<circle class="pv-wf-body" cx="${(6.9 * k).toFixed(2)}" cy="${(-1.7 * k).toFixed(2)}" r="${0.4 * k}"/></g>`;
        // the turtle's flipper as a cambered foil, ONE flapping cycle from the R to the end of the M, left to right:
        // a short, steep downstroke, then a long, gentle upstroke (not a sine). The camber bulges up on the downstroke and down on the upstroke.
        const fx0 = a.mid, fx1 = o.mid, fyC = baseline + 6.2 * k, fAmp = 1.8 * k; // from the end of the R, same length as the hummingbird's path
        const fX = (u) => fx0 + (fx1 - fx0) * u;
        const fY = (u) => fyC - fAmp * Math.cos(2 * Math.PI * u); // symmetric: downstroke and upstroke equal
        const fSlope = (u) => Math.atan2(fY(Math.min(1, u + 0.004)) - fY(Math.max(0, u - 0.004)), fX(Math.min(1, u + 0.004)) - fX(Math.max(0, u - 0.004))) * 180 / Math.PI;
        const foilOutline = (camberSign) => {
            const c = 4.5 * k, m = 0.1 * c * camberSign, tr = 0.34, n = 24, up = [], lo = [];
            for (let i = 0; i <= n; i += 1) {
                const s = (1 - Math.cos(Math.PI * i / n)) / 2, x = c / 2 - s * c, yc = -m * 4 * s * (1 - s);
                const yt = 5 * tr * c * (0.2969 * Math.sqrt(s) - 0.126 * s - 0.3516 * s * s + 0.2843 * s ** 3 - 0.1036 * s ** 4);
                up.push([x, yc - yt]); lo.push([x, yc + yt]);
            }
            return `M${up.concat(lo.reverse()).map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join('L')}Z`;
        };
        const fPath = []; for (let i = 0; i <= 100; i += 1) { const u = i / 100; fPath.push(`${fX(u).toFixed(2)} ${fY(u).toFixed(2)}`); }
        const fTop = [], fBot = []; for (let i = 0; i <= 100; i += 1) { const u = i / 100, h = k * (0.4 + 1.3 * Math.abs(Math.sin(u * Math.PI * 3))); fTop.push(`${fX(u).toFixed(2)} ${(fY(u) - h).toFixed(2)}`); fBot.push(`${fX(u).toFixed(2)} ${(fY(u) + h).toFixed(2)}`); }
        let foilSeries = `<path class="pv-wf-band" d="M${fTop.join('L')}L${fBot.reverse().join('L')}Z"/>` + `<path class="pv-wf-trail" d="M${fPath.join('L')}"/>`;
        // sparse foils; the last one is the flipper of a single turtle drawn behind it
        const tS = 0.91;
        const turtleAt = (cx, cy) => `<g transform="translate(${cx.toFixed(2)} ${(cy + 1.2 * k * tS * 0.72).toFixed(2)}) scale(${tS} ${(tS * 0.72).toFixed(3)})">`
            + `<ellipse class="pv-wf-body" cx="${(6.3 * k).toFixed(2)}" cy="${(-1.2 * k).toFixed(2)}" rx="${2.1 * k}" ry="${1.55 * k}" transform="rotate(-10 ${(6.3 * k).toFixed(2)} ${(-1.2 * k).toFixed(2)})"/>`
            + `<path class="pv-wf-body" d="M${Q(-5.2, 1)}C${Q(-5.4, -3.6)} ${Q(-2.4, -5.4)} ${Q(1, -5.2)}C${Q(4, -5)} ${Q(5.4, -2.6)} ${Q(5.2, 1)}C${Q(2, 2.6)} ${Q(-2.6, 2.6)} ${Q(-5.2, 1)}Z"/></g>`;
        const fList = [0, 1 / 3, 2 / 3, 1].map((u) => [u, u < 0.5 ? 1 : -1]);
        
        foilSeries += turtleAt(fX(1), fY(1));
        fList.forEach(([u, cs]) => {
            foilSeries += `<path class="pv-wf-foil" transform="translate(${fX(u).toFixed(2)} ${fY(u).toFixed(2)}) rotate(${(fSlope(u) * 1.15).toFixed(2)})" d="${foilOutline(cs)}"/>`;
        });
        const turtleArt = foilSeries;
        // tuna: same principle as the other two. It swims from the right to the left, from the middle of the M (level with the tail's peduncle) to the o.
        // A few sparse foils (the caudal-fin stroke) with an uncertainty band, and one small tuna at the end whose tail is the existing fan.
        const uXs = M.right + 3 * k, uYs = baseline, uYt = capTop - 6 * k, uR = 5 * k, uXe = o.mid + 9 * k; // up out of the tail root, a rounded corner, then left above the word to the o
        const uL1 = uYs - (uYt + uR), uL2 = uR * Math.PI / 2, uL3 = (uXs - uR) - uXe, uLt = uL1 + uL2 + uL3;
        const uBase = (u) => {
            const s = u * uLt;
            if (s <= uL1) return [uXs, uYs - s];
            if (s <= uL1 + uL2) { const th = -(s - uL1) / uR; return [uXs - uR + uR * Math.cos(th), uYt + uR + uR * Math.sin(th)]; }
            return [uXs - uR - (s - uL1 - uL2), uYt];
        };
        const uW = (u) => 1.1 * k * Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * 1.5 * u); // gentle swimming wiggle, zero at both ends
        const uP = (u) => { const a0 = uBase(Math.max(0, u - 0.003)), a1 = uBase(Math.min(1, u + 0.003)), d = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), nx = -(a1[1] - a0[1]) / d, ny = (a1[0] - a0[0]) / d, q = uBase(u), w = uW(u); return [q[0] + nx * w, q[1] + ny * w]; };
        const uSlope = (u) => { const a0 = uP(Math.max(0, u - 0.004)), a1 = uP(Math.min(1, u + 0.004)); return Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) * 180 / Math.PI; };
        const uPts = [], uTop = [], uBot = [];
        for (let i = 0; i <= 160; i += 1) {
            const u = i / 160, q = uP(u), a0 = uBase(Math.max(0, u - 0.003)), a1 = uBase(Math.min(1, u + 0.003)), d = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), nx = -(a1[1] - a0[1]) / d, ny = (a1[0] - a0[0]) / d;
            const h = k * (0.4 + 1.3 * Math.abs(Math.sin(u * Math.PI * 3)));
            uPts.push(`${q[0].toFixed(2)} ${q[1].toFixed(2)}`); uTop.push(`${(q[0] + nx * h).toFixed(2)} ${(q[1] + ny * h).toFixed(2)}`); uBot.push(`${(q[0] - nx * h).toFixed(2)} ${(q[1] - ny * h).toFixed(2)}`);
        }
        let tunaArt = `<path class="pv-wf-band" d="M${uTop.join('L')}L${uBot.reverse().join('L')}Z"/><path class="pv-wf-trail" d="M${uPts.join('L')}"/>`;
        const tR = 0, tp0 = tR + 4.5 * k, tS2 = 0.32, tq = eEnd;
        tunaArt += `<g transform="translate(${tq[0].toFixed(2)} ${tq[1].toFixed(2)}) scale(${tS2}) translate(${(-(tR - 10 * k)).toFixed(2)} ${(-cy).toFixed(2)})">`
            + `<path class="pv-wf-body" d="M${tR - 26 * k} ${cy}C${tR - 22 * k} ${cy - 4.8 * k} ${tR - 16 * k} ${cy - 5.4 * k} ${tR - 12 * k} ${cy - 5.4 * k}Q${tR - 10 * k} ${cy - 7 * k} ${tR - 8 * k} ${cy - 5.2 * k}C${tR - 5 * k} ${cy - 4.6 * k} ${tR - 2 * k} ${cy - 3.6 * k} ${tR} ${cy - 2.8 * k}Q${tR + 2.5 * k} ${cy - 1.2 * k} ${tp0} ${cy - 1.9 * k}L${tp0 + 2 * k} ${cy}L${tp0} ${cy + 1.9 * k}Q${tR + 2.5 * k} ${cy + 1.2 * k} ${tR} ${cy + 2.8 * k}C${tR - 10 * k} ${cy + 5.8 * k} ${tR - 22 * k} ${cy + 4.8 * k} ${tR - 26 * k} ${cy}Z"/>`
            + fan(tp0, 1, 0, -1) + fan(tp0, 1, 0, 1) + `</g>`;
        const sciArt = band + trail + insectAt(...uP(1)) + `<path class="pv-wf-ring" d="${links}"/>` + dots + turtleArt + tunaArt;
        window.pvNLogo = { svg: simpleN, vb: [nl - 3 * k, nTop - 3 * k, (nr - nl) + 6 * k, (nBot - nTop) + 6 * k] }; // the footer draws the very same N
        document.dispatchEvent(new Event('pv-n-ready'));
        art.innerHTML =
            simpleN + sciArt
            
    };
    draw();
    window.addEventListener('load', draw);
    window.addEventListener('resize', draw);
    if (document.fonts) document.fonts.ready.then(draw);
    if (window.ResizeObserver) new ResizeObserver(draw).observe(name); // the logo font arrives later
});

// Touch screens: a tap counts as a mouse hover. Every ":hover" rule in the site's own style sheets is copied
// with an ".is-hover" class, and the elements under the finger (and their parents) get that class until the next tap.
(function () {
    function enableTouchHover() {
        if (window.__pvTouchHover) return;
        window.__pvTouchHover = true;
        function copyRules(rules, parent) {
            var list = Array.prototype.slice.call(rules);
            list.forEach(function (rule) {
                try {
                    if (rule.cssRules && rule.type !== 1) { // @media, @supports: go inside
                        copyRules(rule.cssRules, rule);
                    } else if (rule.selectorText && rule.selectorText.indexOf(':hover') !== -1) {
                        var copy = rule.cssText.replace(/:hover/g, '.is-hover');
                        (parent && parent.insertRule ? parent : rule.parentStyleSheet).insertRule(copy, (parent && parent.cssRules ? parent.cssRules : rule.parentStyleSheet.cssRules).length);
                    }
                } catch (error) { /* ignore a rule that cannot be copied */ }
            });
        }
        Array.prototype.slice.call(document.styleSheets).forEach(function (sheet) {
            try { copyRules(sheet.cssRules, null); } catch (error) { /* style sheet from another site */ }
        });
        var marked = [];
        function clear() { marked.forEach(function (el) { el.classList.remove('is-hover'); }); marked = []; }
        document.addEventListener('touchstart', function (event) {
            clear();
            var el = event.target;
            while (el && el.nodeType === 1) { el.classList.add('is-hover'); marked.push(el); el = el.parentElement; }
        }, { passive: true });
    }
    window.__pvEnableTouchHover = enableTouchHover;
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) {
        if (document.readyState === 'complete') enableTouchHover();
        else window.addEventListener('load', enableTouchHover);
    }
})();
// Home page: the "i" button beside H-INDEX opens a short explanation, in the language of the page.
document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.pv-h-btn');
    const tip = document.getElementById('pv-h-tip');
    const value = document.getElementById('pv-gs-h');
    if (!button || !tip || !value) return;
    const words = {
        en: ['What is the h-index?', 'An h-index of {h} means that {h} papers have each been cited at least {h} times. It reflects both the number of papers and how often they are cited. Source: Google Scholar.'],
        vi: ['Ch\u1ec9 s\u1ed1 h (h-index) l\u00e0 g\u00ec?', 'Ch\u1ec9 s\u1ed1 h b\u1eb1ng {h} ngh\u0129a l\u00e0 c\u00f3 {h} b\u00e0i b\u00e1o, m\u1ed7i b\u00e0i \u0111\u01b0\u1ee3c tr\u00edch d\u1eabn \u00edt nh\u1ea5t {h} l\u1ea7n. Ch\u1ec9 s\u1ed1 n\u00e0y ph\u1ea3n \u00e1nh c\u1ea3 s\u1ed1 l\u01b0\u1ee3ng b\u00e0i b\u00e1o l\u1eabn m\u1ee9c \u0111\u1ed9 \u0111\u01b0\u1ee3c tr\u00edch d\u1eabn. Ngu\u1ed3n: Google Scholar.'],
        ko: ['h-index\ub780?', 'h-index\uac00 {h}\ub77c\ub294 \uac83\uc740 \uac01\uac01 {h}\ud68c \uc774\uc0c1 \uc778\uc6a9\ub41c \ub17c\ubb38\uc774 {h}\ud3b8 \uc788\ub2e4\ub294 \ub73b\uc785\ub2c8\ub2e4. \ub17c\ubb38 \uc218\uc640 \ud53c\uc778\uc6a9 \uc815\ub3c4\ub97c \ud568\uaed8 \ub098\ud0c0\ub0c5\ub2c8\ub2e4. \ucd9c\ucc98: Google Scholar.']
    };
    const write = () => {
        const [title, text] = words[document.documentElement.lang] || words.en;
        button.setAttribute('aria-label', title);
        button.title = title;
        const head = document.createElement('strong');
        head.textContent = title;
        tip.replaceChildren(head, text.replace(/\{h\}/g, value.textContent.trim()));
    };
    const show = (open) => {
        if (open) write(); // the number may have been refreshed from Google Scholar meanwhile
        tip.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
    };
    write();
    button.addEventListener('click', () => show(tip.hidden));
    document.addEventListener('click', (event) => { if (!event.target.closest('.pv-h-btn, .pv-h-tip')) show(false); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') show(false); });
    new MutationObserver(write).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});

// Message button at the bottom right of every page: visitors write to the owner without an account; name and e-mail are optional.
// Web3Forms passes the message on by e-mail. The access key is meant to be public and does not show the address.
document.addEventListener('DOMContentLoaded', () => {
    const KEY = '38ddc629-c9ec-4ce2-9889-fc9ebb9887cc';
    const words = {
        en: { open: 'Send me a message', close: 'Close', hint: 'No account needed. Leave name and email empty to stay anonymous.', message: 'Your message', name: 'Name (optional)', email: 'Email (optional, if you want a reply)', send: 'Send', sending: 'Sending\u2026', done: 'Message sent. Thank you!', again: 'Write another message', empty: 'Please write a message first.', address: 'Please check the email address, or leave it empty.', fail: 'The message could not be sent. Please try again later, or use the Contact page.' },
        vi: { open: 'G\u1eedi tin nh\u1eafn cho m\u00ecnh', close: '\u0110\u00f3ng', hint: 'Kh\u00f4ng c\u1ea7n t\u00e0i kho\u1ea3n. \u0110\u1ec3 tr\u1ed1ng t\u00ean v\u00e0 email n\u1ebfu mu\u1ed1n g\u1eedi \u1ea9n danh.', message: 'Tin nh\u1eafn c\u1ee7a b\u1ea1n', name: 'T\u00ean (kh\u00f4ng b\u1eaft bu\u1ed9c)', email: 'Email (kh\u00f4ng b\u1eaft bu\u1ed9c, \u0111i\u1ec1n n\u1ebfu mu\u1ed1n \u0111\u01b0\u1ee3c tr\u1ea3 l\u1eddi)', send: 'G\u1eedi', sending: '\u0110ang g\u1eedi\u2026', done: '\u0110\u00e3 g\u1eedi tin nh\u1eafn. C\u1ea3m \u01a1n b\u1ea1n!', again: 'Vi\u1ebft tin nh\u1eafn kh\u00e1c', empty: 'B\u1ea1n ch\u01b0a vi\u1ebft tin nh\u1eafn.', address: 'B\u1ea1n ki\u1ec3m tra l\u1ea1i email, ho\u1eb7c \u0111\u1ec3 tr\u1ed1ng.', fail: 'Ch\u01b0a g\u1eedi \u0111\u01b0\u1ee3c tin nh\u1eafn. B\u1ea1n th\u1eed l\u1ea1i sau, ho\u1eb7c xem trang Li\u00ean h\u1ec7.' },
        ko: { open: '\uba54\uc2dc\uc9c0 \ubcf4\ub0b4\uae30', close: '\ub2eb\uae30', hint: '\uacc4\uc815\uc774 \ud544\uc694 \uc5c6\uc2b5\ub2c8\ub2e4. \uc775\uba85\uc73c\ub85c \ubcf4\ub0b4\ub824\uba74 \uc774\ub984\uacfc \uc774\uba54\uc77c\uc744 \ube44\uc6cc \ub450\uc138\uc694.', message: '\uba54\uc2dc\uc9c0', name: '\uc774\ub984 (\uc120\ud0dd)', email: '\uc774\uba54\uc77c (\uc120\ud0dd, \ub2f5\uc7a5\uc744 \uc6d0\ud558\uc2dc\uba74 \uc785\ub825)', send: '\ubcf4\ub0b4\uae30', sending: '\ubcf4\ub0b4\ub294 \uc911\u2026', done: '\uba54\uc2dc\uc9c0\ub97c \ubcf4\ub0c8\uc2b5\ub2c8\ub2e4. \uac10\uc0ac\ud569\ub2c8\ub2e4!', again: '\uc0c8 \uba54\uc2dc\uc9c0 \uc4f0\uae30', empty: '\uba54\uc2dc\uc9c0\ub97c \uc785\ub825\ud574 \uc8fc\uc138\uc694.', address: '\uc774\uba54\uc77c \uc8fc\uc18c\ub97c \ud655\uc778\ud558\uc2dc\uac70\ub098 \ube44\uc6cc \ub450\uc138\uc694.', fail: '\uba54\uc2dc\uc9c0\ub97c \ubcf4\ub0b4\uc9c0 \ubabb\ud588\uc2b5\ub2c8\ub2e4. \ub098\uc911\uc5d0 \ub2e4\uc2dc \uc2dc\ub3c4\ud558\uc2dc\uac70\ub098 \uc5f0\ub77d\ucc98 \ud398\uc774\uc9c0\ub97c \uc774\uc6a9\ud574 \uc8fc\uc138\uc694.' }
    };
    const say = (key) => (words[document.documentElement.lang] || words.en)[key];

    const box = document.createElement('div');
    box.className = 'pv-msg';
    box.innerHTML = '<div class="pv-msg-panel" id="pv-msg-panel" role="dialog" aria-labelledby="pv-msg-title" hidden>'
        + '<div class="pv-msg-head"><strong id="pv-msg-title" data-say="open"></strong><button type="button" class="pv-msg-x">\u00d7</button></div>'
        + '<form novalidate><p data-say="hint"></p>'
        + '<label><span data-say="message"></span><textarea name="message" rows="5" maxlength="5000"></textarea></label>'
        + '<label><span data-say="name"></span><input name="name" type="text" maxlength="100" autocomplete="name"></label>'
        + '<label><span data-say="email"></span><input name="email" type="email" maxlength="200" autocomplete="email"></label>'
        + '<input class="pv-msg-trap" name="botcheck" type="checkbox" tabindex="-1" autocomplete="off" aria-hidden="true">'
        + '<button type="submit" class="pv-msg-send" data-say="send"></button><p class="pv-msg-note" role="status"></p></form>'
        + '<div class="pv-msg-done" hidden><p data-say="done" tabindex="-1"></p><button type="button" class="pv-msg-send" data-say="again"></button></div></div>'
        + '<button type="button" class="pv-msg-btn" aria-expanded="false" aria-controls="pv-msg-panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 4.5v1.800h10V7.500zm0 4v1.800h7v-1.800z"/></svg></button>';
    document.documentElement.appendChild(box); // outside <body>, which is transformed
    const find = (selector) => box.querySelector(selector);
    const button = find('.pv-msg-btn'), panel = find('.pv-msg-panel'), form = find('form'), done = find('.pv-msg-done'), send = find('form .pv-msg-send'), note = find('.pv-msg-note');
    let state = '', busy = false; // state: which note is shown, so that it follows the language of the page

    const write = () => {
        box.querySelectorAll('[data-say]').forEach((element) => { element.textContent = say(element.dataset.say); });
        if (busy) send.textContent = say('sending');
        note.textContent = state ? say(state) : '';
        button.title = say('open');
        button.setAttribute('aria-label', say('open'));
        find('.pv-msg-x').setAttribute('aria-label', say('close'));
    };
    write();
    new MutationObserver(write).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    const show = (open) => {
        panel.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        if (open) (form.hidden ? done.querySelector('p') : form.elements.message).focus();
        else button.focus();
    };
    button.addEventListener('click', () => show(panel.hidden));
    find('.pv-msg-x').addEventListener('click', () => show(false));
    box.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !panel.hidden) show(false); });
    const swap = (sent) => { form.hidden = sent; done.hidden = !sent; };
    done.querySelector('button').addEventListener('click', () => { swap(false); form.elements.message.focus(); });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (busy) return;
        const field = form.elements;
        const message = field.message.value.trim(), name = field.name.value.trim(), email = field.email.value.trim();
        state = !message ? 'empty' : (email && !field.email.checkValidity() ? 'address' : '');
        write();
        if (state) { (message ? field.email : field.message).focus(); return; }
        const data = { access_key: KEY, subject: 'NaRoM website: message from ' + (name || email || 'an anonymous visitor'), from_name: 'NaRoM website', name: name || 'Anonymous', message };
        if (email) data.email = email; // becomes the reply address
        if (field.botcheck.checked) data.botcheck = true; // only robots tick the hidden box
        busy = send.disabled = true;
        write();
        fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
            .then((response) => response.json().then((answer) => { if (!response.ok || !answer.success) throw new Error(answer.message || response.status); }))
            .then(() => { form.reset(); swap(true); if (!panel.hidden) done.querySelector('p').focus(); })
            .catch(() => { state = 'fail'; }) // the text stays in the form
            .then(() => { busy = send.disabled = false; write(); });
    });
});
