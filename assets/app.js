{
  const items = [...document.querySelectorAll(".ix li")];
  const wide = matchMedia("(min-width: 900px)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let hold = 0;

  // Quand un projet se ferme au-dessus, garde le nom touché à la même place sous le doigt.
  function keepInPlace(button) {
    cancelAnimationFrame(hold);
    const top = button.getBoundingClientRect().top;
    const end = performance.now() + (still.matches ? 50 : 500);
    const step = () => {
      const shift = button.getBoundingClientRect().top - top;
      if (Math.abs(shift) > 0.5) scrollBy({ top: shift, behavior: "instant" });
      if (performance.now() < end) hold = requestAnimationFrame(step);
    };
    hold = requestAnimationFrame(step);
  }
  for (const type of ["touchstart", "wheel"]) addEventListener(type, () => cancelAnimationFrame(hold), { passive: true });

  function open(target) {
    for (const item of items) {
      item.classList.toggle("on", item === target);
      item.firstElementChild.setAttribute("aria-expanded", item === target);
    }
  }

  for (const item of items) {
    const button = item.firstElementChild;
    button.onclick = () => {
      if (wide.matches) return open(item);
      keepInPlace(button);
      open(item.classList.contains("on") ? null : item);
    };
    button.onpointerenter = (event) => {
      if (event.pointerType === "mouse" && wide.matches) open(item);
    };
  }
  // Sur grand écran, il y a toujours un projet affiché.
  wide.addEventListener("change", () => {
    if (wide.matches && !document.querySelector(".ix .on")) open(items[0]);
  });

  // Une fois la page affichée, charge les captures cachées pour qu'elles soient prêtes à l'ouverture.
  addEventListener("load", () => {
    for (const image of document.querySelectorAll('img[loading="lazy"]')) image.loading = "eager";
  });
}
