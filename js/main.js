// Smooth page transitions across separate HTML pages
document.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => document.body.classList.add('page-ready'));

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      link.hasAttribute('download') ||
      link.target === '_blank'
    ) {
      return;
    }

    link.addEventListener('click', (e) => {
      if (href.endsWith('.html')) {
        e.preventDefault();
        document.body.classList.add('page-leaving');
        setTimeout(() => {
          window.location.href = href;
        }, 190);
      }
    });
  });

  // Animated coding terminal typing effect
  const term = document.getElementById('terminalOutput');
  if (term) {
    const lines = [
      '$ java -version && python3 --version',
      '  openjdk 21  |  Python 3.12',
      '$ git status --short',
      '  M backend/service.java  M ci/pipeline.yml',
      '$ ./run-tests.sh --suite=api',
      '  [PASS] 24/24 integration checks OK'
    ];
    let lineIdx = 0;
    let charIdx = 0;

    function typeNext() {
      if (lineIdx >= lines.length) return;
      const current = lines[lineIdx];
      term.textContent += current[charIdx] || '';
      charIdx += 1;

      if (charIdx > current.length) {
        term.textContent += '\n';
        lineIdx += 1;
        charIdx = 0;
        setTimeout(typeNext, 260);
      } else {
        setTimeout(typeNext, 24);
      }
    }
    typeNext();
  }

  // Interactive 3D tilt on project cards
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-5px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
});