/* Minimal project data — you supplied Project 1 (IAPLAB).
       I added two lightweight placeholders so there are exactly 3 projects.
       To edit projects, change this array. Each item: { title, desc, link, icon }.
    */
const projects = [
  {
    title: "IAPLAB",
    desc: "An IAP library for IT students — documentation & curated resources.",
    link: "https://filiere-informatique-xxx.netlify.app/",
    icon: "fa-cloud"
  },
  {
    title: "DevKit UI",
    desc: "A tiny component library for admin dashboards — accessible, responsive.",
    link: "https://example.com/devkit",
    icon: "fa-laptop-code"
  },
  {
    title: "API Explorer",
    desc: "Small tool to test and visualize REST APIs with example responses.",
    link: "https://example.com/api-explorer",
    icon: "fa-database"
  }
];

// Render project cards
const list = document.getElementById('projects-list');
projects.forEach(p => {
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
        <div style="display:flex;align-items:center;gap:12px">
          <div class="icon"><i class="fa-solid ${p.icon}"></i></div>
          <div>
            <h3>${escapeHtml(p.title)}</h3>
            <div class="meta">${escapeHtml(p.desc)}</div>
          </div>
        </div>
        <div style="flex:1"></div>
        <div class="foot">
          <div class="meta">Selected work</div>
          <a class="link" href="${encodeURI(p.link)}" target="_blank" rel="noopener">Open <i class="fa-solid fa-arrow-up-right-from-square" style="margin-left:8px"></i></a>
        </div>
      `;
  list.appendChild(el);
});

// tiny helper to avoid accidental markup injection if you paste content
function escapeHtml(s) {
  if (!s) return '';
  return String(s).replace(/[&<>"'`=\/]/g, function (c) {
    return {
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
      "'": '&#39;', '/': '&#x2F;', '`': '&#x60;', '=': '&#x3D;'
    }[c];
  });
}

// Small UX nicety: show reduced motion preference
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion)').matches) {
  document.documentElement.style.scrollBehavior = 'auto';
}
[p]
