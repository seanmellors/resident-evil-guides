(() => {
  "use strict";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "floating-back-to-top";
  button.textContent = "↑ Back to top";
  button.setAttribute("aria-label", "Back to top");
  button.hidden = true;
  document.body.appendChild(button);

  const updateVisibility = () => {
    const visible = window.scrollY > 400;
    button.hidden = !visible;
    button.classList.toggle("is-visible", visible);
  };

  button.addEventListener("click", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });

  window.addEventListener("scroll", updateVisibility, { passive: true });
  window.addEventListener("pageshow", updateVisibility);
  updateVisibility();
})();
