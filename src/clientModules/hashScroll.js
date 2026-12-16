// Scroll smoothly to #section when a page is opened with one in its address.
// The page content may not exist yet when the browser first tries to jump
// (dev mode), so wait for it to render, start from the top, then glide down.
export function onRouteDidUpdate({ location, previousLocation }) {
  if (!location || !location.hash) return;
  // Links within the same page are already smooth through CSS.
  if (previousLocation && previousLocation.pathname === location.pathname) return;
  const id = decodeURIComponent(location.hash.slice(1));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) window.scrollTo({ top: 0, behavior: "instant" });
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
  }, 300);
}
