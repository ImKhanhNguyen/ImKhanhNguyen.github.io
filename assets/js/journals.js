// Journal table on the Home page. UPDATE ONCE A YEAR, when the new JCR is released:
// add one line at the TOP of a journal's "jcr" list (only the top, newest one is shown), e.g.  [2027, '3/27', 'Q1'],
// "preview" = picture shown when the mouse is on the name.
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
        const card = j.preview ? `<span class="pv-jprev"><img src="${j.preview}" alt="Cover of ${j.name}" loading="lazy"></span>` : '';
        return `<tr><td><span class="pv-journal" tabindex="0">${link}${card}</span></td>`
            + `<td>${j.publisher}</td>`
            + `<td>${j.category ? `<span class="pv-st-cat">${j.category}</span>` : '&ndash;'}</td>`
            + `<td><span class="pv-st-q ${q.toLowerCase()}">${q}${j.jcr.length ? '' : ' (SJR)'}</span></td>`
            + `<td>${rank}</td><td>${j.papers}</td></tr>`;
    }).join('');
})();