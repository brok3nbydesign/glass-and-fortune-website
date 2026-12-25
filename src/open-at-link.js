/* A link such as glassandfortune.com/#remind should open at that section. The
   browser looks for it before the page has been built, so go there once it has.
   Late fonts and pictures can move things, so line it up again until the page
   has loaded, or until the visitor takes over. A reload keeps its own place. */
export function openAtLink() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id && document.getElementById(id);
  const arrival = performance.getEntriesByType('navigation')[0]?.type;
  if (!target || (arrival && arrival !== 'navigate')) return undefined;

  const takeovers = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
  let active = true;
  const go = () => { if (active) target.scrollIntoView({behavior: 'instant'}); };
  const stop = () => {
    active = false;
    takeovers.forEach((name) => window.removeEventListener(name, stop));
    window.removeEventListener('load', settle);
  };
  const settle = () => document.fonts.ready.then(() => { go(); stop(); });

  takeovers.forEach((name) => window.addEventListener(name, stop, {passive: true}));
  go();
  if (document.readyState === 'complete') settle();
  else window.addEventListener('load', settle);
  return stop;
}
