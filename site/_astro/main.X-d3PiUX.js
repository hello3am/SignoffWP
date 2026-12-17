import "../scripts/smooth-scroll.js";

const layoutGrid = document.createElement("div");
layoutGrid.className = "layout-grid";
layoutGrid.setAttribute("aria-hidden", "true");

for (let column = 0; column < 6; column += 1) {
  layoutGrid.append(document.createElement("span"));
}
document.body.append(layoutGrid);

window.addEventListener("keydown", (event) => {
  if (
    (event.code !== "KeyG" && event.key.toLowerCase() !== "g") ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey
  )
    return;

  const target = event.target;
  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target.isContentEditable
  )
    return;

  layoutGrid.classList.toggle("is-visible");
});

const stickyHeader = document.querySelector(".sticky-header");
if (stickyHeader) {
  let scrollFrame;
  const updateStickyHeader = () => {
    stickyHeader.classList.toggle("is-visible", window.scrollY > 120);
    scrollFrame = undefined;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (scrollFrame === undefined) {
        scrollFrame = window.requestAnimationFrame(updateStickyHeader);
      }
    },
    { passive: true },
  );

  updateStickyHeader();
}

const languageMenus = [...document.querySelectorAll(".language-picker")];
if (languageMenus.length) {
  function closeOtherLanguageMenus(event) {
    for (const menu of languageMenus) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    }
  }

  document.addEventListener("click", closeOtherLanguageMenus);
  document.addEventListener("focusin", closeOtherLanguageMenus);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const menu = languageMenus.find((item) => item.open);
    if (!menu) return;
    event.preventDefault();
    menu.open = false;
    menu.querySelector("summary").focus();
  });

  window.matchMedia("(max-width: 960px)").addEventListener("change", () => {
    for (const menu of languageMenus) menu.open = false;
  });
}
