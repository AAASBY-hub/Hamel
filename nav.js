// ===== SHARED NAV INJECTOR =====
// يُضاف تلقائياً في كل صفحة
(function () {
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  const pages = [
    { href: 'index.html',    label: '🗓️ موعد الولادة',   key: 'index.html' },
    { href: 'gender.html',   label: '💗 جنس الجنين',     key: 'gender.html' },
    { href: 'weight.html',   label: '⚖️ وزن الجنين',     key: 'weight.html' },
    { href: 'weeks.html',    label: '📊 أسابيع الحمل',   key: 'weeks.html' },
  ];

  const navHTML = `
  <nav class="site-nav" role="navigation" aria-label="التنقل الرئيسي">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo">🌸 حاسبة الحمل</a>
      <div class="nav-links">
        ${pages.map(p => `
          <a href="${p.href}" class="nav-link${currentPage === p.key ? ' active' : ''}">${p.label}</a>
        `).join('')}
      </div>
      <button class="nav-toggle" aria-label="القائمة" onclick="toggleMobileNav()">☰</button>
    </div>
    <div class="nav-mobile" id="mobile-nav">
      ${pages.map(p => `
        <a href="${p.href}" class="nav-mobile-link${currentPage === p.key ? ' active' : ''}">${p.label}</a>
      `).join('')}
    </div>
  </nav>`;

  const navStyles = `
  <style>
  .site-nav {
    background: white;
    border-bottom: 1px solid var(--border);
    position: sticky; top: 0; z-index: 100;
    box-shadow: 0 2px 12px rgba(107,61,82,0.06);
  }
  .nav-inner {
    max-width: 780px; margin: 0 auto;
    padding: 0 16px;
    display: flex; align-items: center; gap: 8px;
    height: 58px;
  }
  .nav-logo {
    font-size: 15px; font-weight: 800; color: var(--plum-dark);
    text-decoration: none; white-space: nowrap; margin-left: auto;
  }
  .nav-links {
    display: flex; gap: 4px; flex-wrap: nowrap;
    overflow-x: auto; -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .nav-links::-webkit-scrollbar { display: none; }
  .nav-link {
    padding: 7px 13px; border-radius: 100px;
    font-size: 13px; font-weight: 600; color: var(--muted);
    text-decoration: none; white-space: nowrap;
    transition: all 0.15s;
  }
  .nav-link:hover { color: var(--rose); background: var(--rose-light); }
  .nav-link.active { background: var(--rose); color: white; }
  .nav-toggle {
    display: none; background: none; border: none;
    font-size: 20px; cursor: pointer; color: var(--plum);
    padding: 4px 8px; margin-right: auto;
  }
  .nav-mobile {
    display: none; flex-direction: column;
    padding: 8px 16px 16px; gap: 4px;
    border-top: 1px solid var(--border);
    background: white;
  }
  .nav-mobile.open { display: flex; }
  .nav-mobile-link {
    padding: 12px 16px; border-radius: var(--radius-sm);
    font-size: 15px; font-weight: 600; color: var(--text);
    text-decoration: none; transition: all 0.15s;
  }
  .nav-mobile-link:hover { background: var(--rose-light); color: var(--rose); }
  .nav-mobile-link.active { background: var(--rose); color: white; }
  @media (max-width: 600px) {
    .nav-links { display: none; }
    .nav-toggle { display: block; }
  }
  </style>`;

  document.head.insertAdjacentHTML('beforeend', navStyles);
  document.body.insertAdjacentHTML('afterbegin', navHTML);
})();

function toggleMobileNav() {
  document.getElementById('mobile-nav').classList.toggle('open');
}
