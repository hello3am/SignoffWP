const form = document.querySelector(".il-form");
const plan = new URLSearchParams(location.search).get("plan");
const options = form.elements.plan;

if (Array.from(options.options).some((option) => option.value === plan)) {
  options.value = plan;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#preview-submit-status").hidden = false;
});
