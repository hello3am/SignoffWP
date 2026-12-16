(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const navigation = performance.getEntriesByType("navigation")[0];
  if (
    motion.matches ||
    document.hidden ||
    window.location.hash ||
    navigation?.type === "back_forward"
  ) {
    return;
  }

  const root = document.documentElement;
  const events = new AbortController();
  const options = { passive: true, signal: events.signal };

  function finishEntrance() {
    root.classList.remove("home-entering");
    events.abort();
    document.dispatchEvent(new Event("home-entrance-end"));
  }

  document.addEventListener(
    "animationend",
    (event) => {
      if (
        event.animationName === "home-entrance" &&
        event.target.id === "site-preview"
      ) {
        finishEntrance();
      }
    },
    options,
  );

  for (const event of [
    "scroll",
    "wheel",
    "touchmove",
    "pagehide",
    "hashchange",
  ]) {
    window.addEventListener(event, finishEntrance, options);
  }
  document.addEventListener("focusin", finishEntrance, options);
  document.addEventListener("visibilitychange", finishEntrance, options);
  motion.addEventListener("change", finishEntrance, options);

  root.classList.add("home-entering");
})();
