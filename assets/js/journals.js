// Journal table on the Home page. UPDATE ONCE A YEAR, when the new JCR is released:
// add one line at the TOP of a journal's "jcr" list (only the top, newest one is shown), e.g.  [2027, '3/27', 'Q1'],
// "preview" = journal cover, shown in a row below the table.
// "papers" = number of your papers in that journal. "url" = journal home page ('' = no link).
(() => {
    const journals = [
        { name: 'Ocean Engineering', preview: 'assets/images/cover_OE.jpg', url: 'https://www.elsevier.com/locate/oceaneng', publisher: 'Elsevier', category: 'Marine Engineering', papers: 3,
          jcr: [[2026, '1/26', 'Q1'], [2023, '2/25', 'Q1']] },
        { name: 'Aerosp. Sci. Technol.', preview: 'assets/images/cover_AST.jpg', url: 'https://www.elsevier.com/locate/aescte', publisher: 'Elsevier', category: 'Aerospace Engineering', papers: 3,
          jcr: [[2024, '6/55', 'Q1'], [2021, '2/34', 'Q1']] },
        { name: 'Acta Astronautica', preview: 'assets/images/cover_ActaAstro.jpg', url: 'https://www.elsevier.com/locate/actaastro', publisher: 'Elsevier', category: 'Aerospace Engineering', papers: 1,
          jcr: [[2026, '10/59', 'Q1']] },
        { name: 'J. Aeronaut. Astronaut. Aviat.', preview: 'assets/images/cover_JAAA.jpg', url: 'https://www.ipress.tw/J0039', publisher: 'AASRC', category: 'Aerospace Engineering', papers: 1,
          jcr: [[2024, '40/55', 'Q3']] },
        // Not in JCR: the quartile is from SJR and is marked as such.
        { name: 'J. Adv. Res. Fluid Mech.', preview: 'assets/images/cover_JARFMTS.jpg', url: 'https://semarakilmu.com.my/journals/index.php/fluid_mechanics_thermal_sciences', publisher: 'Penerbit Akademia Baru', category: '', papers: 1,
          jcr: [], sjr: 'Q3' },
    ];
    const body = document.getElementById('pv-journals');
    if (!body) return;
    body.innerHTML = journals.map((j) => {
        const name = `<span class="pv-st-name">${j.name}</span>`;
        const q = j.jcr.length ? j.jcr[0][2] : j.sjr;
        const rank = j.jcr.length
            ? j.jcr.slice(0, 1).map(([year, value]) => `<span class="pv-jcr"><em>${year}</em> ${value}</span>`).join('')
            : '&ndash;';
        const link = j.url ? `<a href="${j.url}" target="_blank" rel="noopener">${name}</a>` : name;
        return `<tr><td><span class="pv-journal">${link}</span></td>`
            + `<td>${j.publisher}</td>`
            + `<td>${j.category ? `<span class="pv-st-cat">${j.category}</span>` : '&ndash;'}</td>`
            + `<td><span class="pv-st-q ${q.toLowerCase()}">${q}${j.jcr.length ? '' : ' (SJR)'}</span></td>`
            + `<td>${rank}</td><td>${j.papers}</td></tr>`;
    }).join('');
    const table = body.closest('table');
    if (table && !document.getElementById('pv-jcovers')) {
        // JCR-ranked journals first; journals without a JCR rank follow and are reached with the arrows.
        const ordered = journals.filter((j) => j.preview).sort((a, b) => (b.jcr.length > 0) - (a.jcr.length > 0));
        const covers = ordered.map((j) => {
            const img = `<img src="${j.preview}" alt="Cover of ${j.name}" loading="lazy">`;
            return j.url ? `<a href="${j.url}" target="_blank" rel="noopener" title="${j.name}">${img}</a>` : `<span>${img}</span>`;
        }).join('');
        table.insertAdjacentHTML('afterend',
            `<div class="pv-jcovers" id="pv-jcovers"><div class="pv-jc-track">${covers}</div>`
            + `<button type="button" class="pv-jc-btn pv-jc-next" aria-label="Next journals">&#8250;</button></div>`);
        const box = document.getElementById('pv-jcovers');
        const track = box.querySelector('.pv-jc-track');
        const next = box.querySelector('.pv-jc-next');
        const step = () => { const first = track.firstElementChild; return first ? first.getBoundingClientRect().width + 12 : 150; };
        const sync = () => {
            box.classList.toggle('pv-jc-single', track.scrollWidth <= track.clientWidth + 2);
        };
        // one cover per click; after the last one it starts again from the first
        next.addEventListener('click', () => {
            const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
            if (atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
            else track.scrollBy({ left: step(), behavior: 'smooth' });
        });
        track.addEventListener('scroll', sync, { passive: true });
        window.addEventListener('resize', sync);
        sync();
    }
})();