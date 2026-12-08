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
            (document.querySelector('.custom-background .bottom-meta') || document.body).appendChild(box);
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