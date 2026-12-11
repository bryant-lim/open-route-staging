// Smooth scrolling, parallax and entrance animations. All are skipped for
// visitors who ask for reduced motion (see the inline script in Base.astro).
import Lenis from 'lenis';

const root = document.documentElement;

if (root.classList.contains('motion')) {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.12,
    anchors: true,
    allowNestedScroll: true,
  });

  // Entrance: reveal once, when an element first scrolls into view.
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.style.setProperty('--delay', `${Math.min(order++, 5) * 70}ms`);
        el.classList.add('in');
        observer.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

  // Parallax: data-parallax is the speed relative to scrolling.
  // Positive values lag behind the page, negative values run ahead of it.
  const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')].map((el) => ({
    el,
    speed: Number(el.dataset.parallax),
    offset: 0,
  }));
  const wide = matchMedia('(min-width: 961px)');

  const update = () => {
    const middle = window.innerHeight / 2;
    for (const layer of layers) {
      const box = layer.el.getBoundingClientRect();
      // Position without the offset already applied.
      const top = box.top - layer.offset;
      if (top > window.innerHeight * 1.5 || top + box.height < -window.innerHeight / 2) continue;
      // Elements visible on load start unshifted.
      const home = Math.min(top + window.scrollY + box.height / 2, middle);
      const distance = home - (top + box.height / 2);
      layer.offset = wide.matches ? Math.max(-60, Math.min(60, distance * layer.speed)) : 0;
      layer.el.style.translate = `0 ${layer.offset.toFixed(1)}px`;
    }
  };
  lenis.on('scroll', update);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  root.classList.add('motion-ready');
}
