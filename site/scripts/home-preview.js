const examples = JSON.parse(
  document.querySelector("#signoffwp-demo").textContent,
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function playWhileVisible(element, advance, delay) {
  let onScreen = true;
  let timer;

  function schedule() {
    window.clearTimeout(timer);
    if (onScreen && !document.hidden && !reduceMotion.matches) {
      timer = window.setTimeout(() => {
        advance();
        schedule();
      }, delay());
    }
  }

  if ("IntersectionObserver" in window) {
    onScreen = false;
    new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        schedule();
      },
      { threshold: 0.2 },
    ).observe(element);
  }

  document.addEventListener("visibilitychange", schedule);
  reduceMotion.addEventListener("change", schedule);
  schedule();
}

const phrases = document.querySelector(".hero-phrases");
const stages = [...phrases.querySelectorAll(".hero-stage")];
const avatarSlots = stages.map((stage) =>
  stage.querySelector(".hero-avatar img"),
);
const portraits = [
  ["amber", 6],
  ["blue", -4],
  ["coral", -6],
  ["glasses", 4],
  ["green", 2],
  ["yellow", -3],
].map(([name, tilt]) => {
  const src = new URL(`../assets/preview/avatars/${name}.svg`, import.meta.url)
    .href;
  const image = new Image();
  image.src = src;
  return { src, tilt, image };
});
let activeStage = stages.findIndex((stage) =>
  stage.classList.contains("is-current"),
);
let recentPortraits = [avatarSlots[activeStage].src];
const usedPortraits = new Set(recentPortraits);
let stageDelay = 1700;

function advanceApprovalStage() {
  const ready = portraits.filter(
    ({ src, image }) =>
      image.complete &&
      image.naturalWidth > 0 &&
      !recentPortraits.includes(src),
  );
  if (!ready.length) return;

  let choices = ready.filter(({ src }) => !usedPortraits.has(src));
  if (!choices.length) {
    usedPortraits.clear();
    choices = ready;
  }
  const { src, tilt } = choices[Math.floor(Math.random() * choices.length)];
  usedPortraits.add(src);
  recentPortraits = [...recentPortraits.slice(-1), src];

  stages[activeStage].classList.remove("is-current");
  activeStage = (activeStage + 1) % stages.length;
  const avatar = avatarSlots[activeStage];
  avatar.src = src;
  avatar.style.setProperty("--hero-avatar-tilt", `${tilt}deg`);
  stages[activeStage].classList.add("is-current");
  stageDelay = activeStage === stages.length - 1 ? 5200 : 3800;
}

function playApprovalStages() {
  playWhileVisible(phrases, advanceApprovalStage, () => stageDelay);
}

if (document.documentElement.classList.contains("home-entering")) {
  document.addEventListener("home-entrance-end", playApprovalStages, {
    once: true,
  });
} else {
  playApprovalStages();
}

function showLines(element, text) {
  const lines = text.split(/<br\s*\/?>/i);
  element.replaceChildren(
    ...lines.flatMap((line, index) =>
      index === 0 ? [line] : [document.createElement("br"), line],
    ),
  );
}

const demo = document.querySelector(".editor-demo");
const title = demo.querySelector("[data-editor-title]");
const status = demo.querySelector("[data-editor-location]");
const choices = demo.querySelectorAll("[data-editor-language]");

for (const choice of choices) {
  choice.addEventListener("click", () => {
    const version = examples.versions[Number(choice.dataset.editorLanguage)];
    showLines(title, version.title);
    status.textContent = version.location;
    for (const button of choices) {
      button.setAttribute("aria-pressed", String(button === choice));
    }
  });
}

const reviews = document.querySelector(".review-stage");
const reviewFields = {
  language: reviews.querySelector("[data-product-language]"),
  title: reviews.querySelector("[data-product-title]"),
  description: reviews.querySelector("[data-product-description]"),
  price: reviews.querySelector("[data-product-price]"),
};
const reviewIcon = reviews.querySelector(".review-notification .product-glyph");
const appearances = [
  ["draft", "blue"],
  ["submitted", "amber"],
  ["approved", "green"],
  ["published", "green"],
];
let reviewIndex = 0;

function showNextReview() {
  reviewIndex = (reviewIndex + 1) % examples.states.length;
  const review = examples.states[reviewIndex];
  const [state, tone] = appearances[reviewIndex];

  reviews.dataset.reviewState = state;
  reviewIcon.dataset.tone = tone;
  reviewFields.language.textContent = review.language;
  reviewFields.title.textContent = review.title;
  showLines(reviewFields.description, review.description);
  reviewFields.price.textContent = review.price;
}

playWhileVisible(reviews, showNextReview, () => 3200);
