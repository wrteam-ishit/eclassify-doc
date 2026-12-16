// On a full page load (and in dev mode) the browser tries to jump to #section
// before the page content exists. Jump again once the page has rendered.
export function onRouteDidUpdate({ location }) {
  if (!location || !location.hash) return;
  const id = decodeURIComponent(location.hash.slice(1));
  const jump = () => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView();
  };
  setTimeout(jump, 50);
  setTimeout(jump, 400);
}
