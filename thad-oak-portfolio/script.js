const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
document.querySelector('#year').textContent = new Date().getFullYear();

// Project data is maintained in projects.json. The sample cards in index.html remain as a fallback.
fetch('projects.json').then(r => { if (!r.ok) throw new Error('No project data'); return r.json(); }).then(projects => {
  if (!Array.isArray(projects) || !projects.length) return;
  const grid = document.querySelector('#project-grid');
  grid.innerHTML = projects.map((p, i) => {
    const art = p.image ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} thumbnail">` : `<div class="project-art ${['art-film','art-doc','art-trailer','art-social'][i%4]}"><span>${String(i+1).padStart(2,'0')}</span><b>${escapeHtml(p.title)}</b><small>${escapeHtml(p.category || 'SELECTED WORK')}</small></div>`;
    return `<article class="project-card"><a href="${escapeHtml(p.url || '#contact')}">${art}</a><div class="project-meta"><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.category || '')} · ${escapeHtml(p.year || '')}</p></div></article>`;
  }).join('');
}).catch(() => {});
function escapeHtml(value='') { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
