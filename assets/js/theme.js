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
            button.textContent = dark ? '☀' : '☾'; // sun / moon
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
        const link = event.target.closest && event.target.closest('a[href*="CV_Nguyen_Full.pdf"]');
        if (!link) return;
        const now = new Date();
        link.setAttribute('href', 'assets/docs/CV_Nguyen_Full.pdf?v=' + now.getTime()); // new URL, so no cache
        link.setAttribute('download', 'CV_Khanh_Nguyen.pdf');                           // same name every time
    }, true);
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
            header.style.setProperty('--nav-h', (header.getBoundingClientRect().bottom - nav.getBoundingClientRect().top) + 'px');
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
        photo.style.height = (bottom - top) + 'px';
        const style = getComputedStyle(lead);
        const count = Math.round(lead.getBoundingClientRect().height / parseFloat(style.lineHeight || 22));
        const room = bottom - lead.getBoundingClientRect().top + 3;
        if (count > 0) lead.style.lineHeight = Math.min(30, Math.max(20, room / count)) + 'px';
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