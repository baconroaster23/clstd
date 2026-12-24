// CLStudios landing page interactions (plain JS)
(function () {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const downloadBtn = document.getElementById('downloadBtn');
  const downloadNote = document.getElementById('downloadNote');

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close menu when a nav link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 720) {
          navLinks.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.setAttribute('aria-label', 'Open menu');
        }
      });
    });

    // Reset menu state on resize
    window.addEventListener('resize', function () {
      if (window.innerWidth > 720) {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Download click feedback (actual download is handled by the link href)
  if (downloadBtn && downloadNote) {
    downloadBtn.addEventListener('click', function () {
      downloadNote.innerHTML = 'Downloading <strong>CLStudios-Setup.exe</strong>... If it doesn\'t start, <a href="https://github.com/baconroaster23/clinstaller/raw/refs/heads/main/CLStudios-Setup.exe" style="color:#ff9a93;text-decoration:underline;">click here</a>.';
    });
  }

  // Smooth-scroll fallback/enhancement for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const header = document.querySelector('.site-header');
      const offset = header ? header.offsetHeight + 16 : 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      history.pushState(null, '', targetId);
    });
  });

  // Small reveal effect when sections enter viewport
  const revealItems = document.querySelectorAll('.feature-card, .download-card, .hero-copy, .hero-visual');
  revealItems.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
  });

  function reveal() {
    const trigger = window.innerHeight * 0.92;
    revealItems.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < trigger) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }

  // Run on load
  window.addEventListener('load', reveal);
  window.addEventListener('scroll', reveal, { passive: true });
  reveal();
})();
