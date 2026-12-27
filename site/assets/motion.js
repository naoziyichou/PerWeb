(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.textContent = `
    @media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
    @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}}
  `;
  document.head.append(style);
  if (!Element.prototype.animate) return;

  const active = new Map();
  function enter(node, quick = false) {
    if (reduced.matches || !node || !node.getClientRects().length) return;
    active.get(node)?.cancel();
    const animation = node.animate([
      { opacity: quick ? .6 : .32, translate: quick ? '0 4px' : '0 10px' },
      { opacity: 1, translate: '0 0' }
    ], { duration: quick ? 220 : 400, easing: 'cubic-bezier(.22,.7,.32,1)' });
    active.set(node, animation);
    animation.onfinish = () => active.delete(node);
  }
  function stop() {
    active.forEach(animation => animation.cancel());
    active.clear();
  }
  reduced.addEventListener?.('change', stop);
  window.addEventListener('beforeprint', stop);
  window.addEventListener('pagehide', stop);

  // Never hide content while waiting for an observer or an image.
  if ('IntersectionObserver' in window) {
    const once = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        once.unobserve(entry.target);
        if (!entry.target.matches(':focus-within')) enter(entry.target);
      }
    });
    const blocks = 'section h2, section h2 + p, section figure, #work .piece, #about .bio > div, .intro-copy, .split-heading > p';
    document.querySelectorAll(blocks).forEach(node => {
      if (node.closest('dialog, .hero, details, .piece-info') || node.querySelector('iframe')) return;
      const rect = node.getBoundingClientRect();
      if (rect.top >= innerHeight || rect.bottom <= 0) once.observe(node);
    });
  }

  // Listen to state changes so arrow-key navigation works like a click.
  const panel = document.querySelector('#movement-panel');
  if (panel) new MutationObserver(() => enter(panel, true))
    .observe(panel, { attributes: true, attributeFilter: ['aria-labelledby'] });

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const targets = [
      ['#years button', '#scene, #interface [aria-live], #extra, #pressDemo'],
      ['#locations button', '#light .frame'],
      ['.options button[data-i]', '#outcome'],
      ['#visit', '#decide'],
      ['#ahead, #back', '#verdict, #reason'],
      ['#retry', '#visit']
    ];
    for (const [control, content] of targets) {
      if (button.matches(control)) {
        document.querySelectorAll(content).forEach(node => enter(node, true));
        break;
      }
    }
  });
})();
