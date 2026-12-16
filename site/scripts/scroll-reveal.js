const revealTargets = [
  ".preview-copy, .preview-visual",
  ".how-it-works > :is(.section-kicker, h2, .section-intro)",
  ".architecture-comparison > article",
  ".feature-card > :is(.feature-copy, .activity-stage, .changeset-visual, .review-stage)",
  ".migration-steps > li, .supporting-features > *",
  ".comparison-section > *, .pricing > :is(.section-kicker, h2, .section-intro, .plan-compare, .founder, .pricing-staging, .pricing-trust)",
  ".price-grid > .price-card",
  ".faq > :is(.section-kicker, h2, .section-intro), .faq-item",
  ".legal-body > :not([hidden]), .legal-foot",
  "footer > :is(img, nav, p, .footer-meta)",
];

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      let groupDelay = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (isIntersecting) {
          reveal(target, groupDelay);
          groupDelay = Math.min(groupDelay + 55, 110);
        } else if (boundingClientRect.bottom <= 0) {
          reveal(target);
        }
      }
    },
    { rootMargin: "0px 0px -12px 0px" },
  );

  function reveal(element, delay = 0) {
    if (delay) element.style.setProperty("--reveal-delay", `${delay}ms`);
    element.dataset.scrollReveal = "visible";
    observer.unobserve(element);
  }

  requestAnimationFrame(() => {
    const viewportBottom = window.innerHeight;
    const targets = [...document.querySelectorAll(revealTargets.join(","))].map(
      (element) => ({ element, top: element.getBoundingClientRect().top }),
    );
    const belowViewport = targets.filter(({ top }) => top >= viewportBottom);
    for (const { element } of belowViewport) {
      observer.observe(element);
      element.dataset.scrollReveal = "pending";
    }

    if (
      window.scrollY === 0 &&
      !window.location.hash &&
      !document.documentElement.classList.contains("home-entering")
    ) {
      const peekingPreview = targets
        .filter(
          ({ element, top }) =>
            top >= viewportBottom * 0.62 &&
            top < viewportBottom &&
            element.matches(".preview-copy, .preview-visual"),
        )
        .map(({ element }) => element);

      for (const element of peekingPreview)
        element.dataset.scrollReveal = "peek";
      if (peekingPreview.length) {
        window.addEventListener(
          "scroll",
          () => {
            for (const element of peekingPreview) reveal(element);
          },
          { once: true, passive: true },
        );
      }
    }
  });

  document.addEventListener("focusin", (event) => {
    const pending = event.target.closest(
      ':is([data-scroll-reveal="pending"], [data-scroll-reveal="peek"])',
    );
    if (pending) reveal(pending);
  });
}
