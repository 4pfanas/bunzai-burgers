// Interactivity (tabs, header, language switch) always runs.
// Motion (Lenis + GSAP) runs only when the visitor hasn't asked for reduced motion.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isRTL = () => root.dir === 'rtl';
const $ = <T extends Element = HTMLElement>(s: string, scope: ParentNode = document) => scope.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, scope: ParentNode = document) =>
  Array.from(scope.querySelectorAll<T>(s));

export function initSite() {
  initTabs();
  initHeader();
  initLangSwitch();
  if (reduceMotion || !root.classList.contains('js-motion')) return;
  try {
    initLenis();
    initHero();
    initRise();
    initSwing();
    initParallax();
    initPushup();
    root.classList.add('motion-ready');
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  } catch (err) {
    console.error('[motion] disabled:', err);
    root.classList.remove('js-motion');
    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.set('[data-hero-letter],[data-hero-pop],[data-hero-fade]', { clearProps: 'all' });
  }
}

/* ───────── Menu tabs (accessible, arrow-key friendly) ───────── */
function initTabs() {
  const list = $('[data-tabs]');
  if (!list) return;
  const tabs = $$<HTMLButtonElement>('[role="tab"]', list);
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')!);
      if (panel) panel.hidden = !on;
      if (on && panel && !reduceMotion) {
        gsap.fromTo($$('[data-menu-item]', panel), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(1.6)' });
      }
    });
    if (focus) tab.focus();
    ScrollTrigger.refresh();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const next = isRTL() ? 'ArrowLeft' : 'ArrowRight';
      const prev = isRTL() ? 'ArrowRight' : 'ArrowLeft';
      if (e.key === next) select(tabs[(i + 1) % tabs.length], true);
      if (e.key === prev) select(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });
}

/* ───────── Header ───────── */
function initHeader() {
  const header = $('[data-header]');
  if (!header) return;
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 30);
    if (y > lastY + 6 && y > 300) header.classList.add('is-hidden');
    else if (y < lastY - 6) header.classList.remove('is-hidden');
    if (Math.abs(y - lastY) > 6) lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  onScroll();
}

/* ───────── Language switch ───────── */
function initLangSwitch() {
  $$<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', (e) => {
      try {
        localStorage.setItem('site-lang', a.hreflang);
      } catch {
        /* storage unavailable */
      }
      if (reduceMotion || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      root.classList.add('is-leaving');
      setTimeout(() => (window.location.href = a.href), 250);
    });
  });
  window.addEventListener('pageshow', () => root.classList.remove('is-leaving'));
}

/* ───────── Smooth scroll ───────── */
function initLenis() {
  const lenis = new Lenis({ lerp: 0.12 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) =>
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id && id.length > 1 ? $(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -70, duration: 1.2 });
    }),
  );
}

/* ───────── Hero: slam in ───────── */
function initHero() {
  const hero = $('[data-hero]');
  if (!hero) return;
  gsap
    .timeline({ delay: 0.15 })
    .to($$('[data-hero-letter]', hero), { y: 0, duration: 0.9, stagger: 0.1, ease: 'back.out(1.5)' }, 0)
    .to($$('[data-hero-pop]', hero), { opacity: 1, scale: 1, rotate: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(2)' }, 0.3)
    .to($$('[data-hero-fade]', hero), { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.45);

  // Stickers keep their own tilt after popping in.
  $$('[data-hero-pop].sticker', hero).forEach((el) => gsap.set(el, { clearProps: 'rotate' }));

  gsap.to($('[data-hero-burger]', hero), {
    yPercent: 12,
    rotate: isRTL() ? -6 : 6,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
}

/* ───────── Sections rise into place ───────── */
function initRise() {
  $$('[data-rise]').forEach((el) => {
    gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 0.9,
      ease: 'back.out(1.3)',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });
  const firstPanel = $('[data-panel]:not([hidden])');
  if (firstPanel) {
    gsap.from($$('[data-menu-item]', firstPanel), {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.07,
      ease: 'back.out(1.6)',
      scrollTrigger: { trigger: firstPanel, start: 'top 85%' },
    });
  }
}

/* ───────── Student card swings on its lanyard ───────── */
function initSwing() {
  const card = $('[data-swing]');
  if (!card) return;
  gsap.set(card, { transformOrigin: '50% -40px' });
  gsap.fromTo(
    card,
    { rotate: isRTL() ? 8 : -8 },
    { rotate: isRTL() ? -4 : 4, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1 } },
  );
}

/* ───────── Signature photo drift ───────── */
function initParallax() {
  $$('[data-parallax-img]').forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.15, yPercent: -6 },
      { scale: 1.05, yPercent: 6, ease: 'none', scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

/* ───────── Push-up figure does reps ───────── */
function initPushup() {
  const svg = $('[data-pushup]');
  if (!svg) return;
  const tl = gsap.timeline({ repeat: -1, yoyo: true, paused: true, defaults: { duration: 0.55, ease: 'power2.inOut' } });
  tl.to(svg.querySelector('circle'), { attr: { cy: 70 } }, 0)
    .to($('[data-pushup-body]', svg), { attr: { d: 'M56 80 L170 92' } }, 0)
    .to($('[data-pushup-arm]', svg), { attr: { d: 'M66 84 L62 98' } }, 0);
  ScrollTrigger.create({ trigger: svg, start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
}
