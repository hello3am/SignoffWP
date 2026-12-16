import Lenis from "./vendor/lenis-1.3.27.mjs";

const smoothWheel = window.matchMedia(
  "(any-pointer: fine) and (prefers-reduced-motion: no-preference)",
);
let scrolling;

function updateScrollPreference() {
  if (smoothWheel.matches) {
    scrolling ??= new Lenis({
      autoRaf: true,
      lerp: 0.22,
      syncTouch: false,
      stopInertiaOnNavigate: true,
      prevent: (element) =>
        element.matches("input, select, textarea, [contenteditable]"),
      virtualScroll: ({ event, deltaX, deltaY }) =>
        event.type !== "wheel" ||
        (!event.shiftKey && Math.abs(deltaY) > Math.abs(deltaX)),
    });
  } else {
    scrolling?.destroy();
    scrolling = undefined;
  }
}

smoothWheel.addEventListener("change", updateScrollPreference);
updateScrollPreference();

window.addEventListener(
  "scroll",
  () => {
    // A scroll from the browser can take over while the wheel is still settling.
    if (
      scrolling?.isSmooth &&
      Math.abs(window.scrollY - scrolling.animatedScroll) > 3
    ) {
      scrolling.reset();
    }
  },
  { passive: true },
);

document.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
    scrolling?.reset();
  }
});

const scrollKeys = new Set([
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
  " ",
]);
document.addEventListener("keydown", (event) => {
  if (scrollKeys.has(event.key)) scrolling?.reset();
});
