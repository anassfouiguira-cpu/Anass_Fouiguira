document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('menuBtn');
  const links = document.getElementById('links');

  if (button && links) {
    button.addEventListener('click', () => {
      const opened = links.classList.toggle('open');
      button.setAttribute('aria-expanded', String(opened));
      button.textContent = opened ? '✕' : '☰';
    });

    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        button.setAttribute('aria-expanded', 'false');
        button.textContent = '☰';
      });
    });
  }

  const printButton = document.getElementById('printBtn');
  if (printButton) {
    printButton.addEventListener('click', () => window.print());
  }
});
