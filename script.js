function loadInteractiveScripts() {
  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
    this.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
  });

  // Mobile menu toggle
  document.getElementById('menu-toggle')?.addEventListener('click', function (e) {
    e.stopPropagation();
    document.querySelector('.menu')?.classList.toggle('show');
  });

  // Submenu toggle on mobile
  document.querySelectorAll('.menu .dropdown > a').forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const parent = this.parentElement;
        const siblings = Array.from(parent.parentElement.children).filter(
          el => el !== parent && el.classList.contains('dropdown')
        );
        siblings.forEach(sib => sib.classList.remove('open'));
        parent.classList.toggle('open');
      }
    });
  });

  // Click outside to close mobile menu
  document.addEventListener('click', function (e) {
    const menu = document.querySelector('.menu');
    const toggle = document.getElementById('menu-toggle');
    if (!menu?.contains(e.target) && !toggle?.contains(e.target) && window.innerWidth <= 768) {
      menu?.classList.remove('show');
      document.querySelectorAll('.menu .dropdown.open').forEach(el => el.classList.remove('open'));
    }
  });
}
