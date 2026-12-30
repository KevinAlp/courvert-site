const slider = document.querySelector("#row");
const plants = document.querySelector("#plants");
function plant() {
  const n = slider.valueAsNumber;
  plants.innerHTML = "<b></b>".repeat(n);
  const label =
    n +
    " radis · " +
    (Math.max(0, n - 1) * 2.5).toLocaleString("fr-FR") +
    " cm entre le premier et le dernier";
  document.querySelector("#essai output").textContent =
    n > 1 ? label : n + " radis";
  slider.setAttribute("aria-valuetext", n + " radis");
}
slider.addEventListener("input", plant);
plant();

function openFeature() {
  const feature = document.getElementById(location.hash.slice(1));
  if (feature instanceof HTMLDetailsElement) feature.open = true;
}
window.addEventListener("hashchange", openFeature);
openFeature();
document.querySelectorAll(".more").forEach((link) =>
  link.addEventListener("click", () => {
    document.querySelector(link.hash).open = true;
  }),
);

const choices = [...document.querySelectorAll(".choices button")];
const slides = document.querySelectorAll(".slides article");
let current = 0;
function selectScreen(n) {
  current = (n + choices.length) % choices.length;
  choices.forEach((choice, i) => {
    choice.setAttribute("aria-pressed", String(i === current));
    slides[i].hidden = i !== current;
  });
  document.querySelector("#position").value =
    current + 1 + " / " + choices.length;
}
choices.forEach((button, i) =>
  button.addEventListener("click", () => selectScreen(i)),
);
document
  .querySelectorAll(".turn button")
  .forEach((button, i) =>
    button.addEventListener("click", () =>
      selectScreen(current + (i ? 1 : -1)),
    ),
  );
