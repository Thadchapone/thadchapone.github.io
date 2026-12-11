const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Project data remains managed through projects.json.
// The static sample cards in index.html act as a fallback if fetch is unavailable.
fetch('projects.json')
  .then(response => {
    if (!response.ok) throw new Error('Could not load projects.json');
    return response.json();
  })
  .then(projects => {
    if (!Array.isArray(projects) || projects.length === 0) return;

    const grid = document.querySelector('#project-grid');
    if (!grid) return;

    grid.innerHTML = projects.map((project, index) => {
      const title = escapeHtml(project.title || 'Untitled project');
      const category = escapeHtml(project.category || 'SELECTED WORK');
      const year = escapeHtml(project.year || '');
      const href = escapeHtml(project.url || '#contact');
      const number = String(index + 1).padStart(2, '0');
      const artClasses = ['art-film', 'art-doc', 'art-trailer', 'art-social'];
      const art = project.image
        ? `<div class="project-art project-image"><img src="${escapeHtml(project.image)}" alt="${title} thumbnail" loading="lazy"></div>`
        : `<div class="project-art ${artClasses[index % artClasses.length]}"><span>${number}</span><b>${title}</b><small>${category}</small></div>`;

      return `
        <article class="project-card">
          <a href="${href}" aria-label="View ${title}">
            ${art}
          </a>
          <div class="project-meta">
            <h3>${title}</h3>
            <p>${category}${year ? ` · ${year}` : ''}</p>
          </div>
        </article>`;
    }).join('');
  })
  .catch(() => {
    // Keep the fallback project cards already present in index.html.
  });

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}
