(() => {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Confirm delete
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement)) return;
    const msg = form.getAttribute('data-confirm');
    if (!msg) return;
    if (!window.confirm(msg)) e.preventDefault();
  });

  if (prefersReduced) return;

  // Tiny emoji sparkle on button click
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    const btn = target.closest('.btn');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    spawnSparkle(x, y);
  });

  function spawnSparkle(x, y) {
    const emojis = ['✨', '💫', '⭐', '🫧'];
    const el = document.createElement('div');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.position = 'fixed';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.transform = `translate(-50%, -50%) scale(0.9)`;
    el.style.pointerEvents = 'none';
    el.style.zIndex = '9999';
    el.style.filter = 'drop-shadow(0 10px 16px rgba(0,0,0,0.45))';

    const angle = (Math.random() * Math.PI) / 1.2 - Math.PI / 3;
    const distance = 36 + Math.random() * 28;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 16;

    el.animate(
      [
        { opacity: 0, transform: 'translate(-50%, -50%) scale(0.75)' },
        { opacity: 1, offset: 0.2 },
        {
          opacity: 0,
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2)`
        }
      ],
      { duration: 650, easing: 'cubic-bezier(.2,.9,.2,1)' }
    );

    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 700);
  }
})();

