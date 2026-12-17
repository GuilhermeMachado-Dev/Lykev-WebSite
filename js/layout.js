// A mesma consulta governa o layout e o percurso. Celulares deitados usam a composição larga.
(() => {
  const portrait = matchMedia(LYKEV.mobile);
  const shortWide = matchMedia("(orientation: landscape) and (max-height: 560px)");

  function layout() {
    const compact = portrait.matches && !shortWide.matches;
    document.documentElement.classList.toggle("compact", compact);
    document.documentElement.style.setProperty("--track", LYKEV.scroll[compact ? "mobile" : "desktop"] + "svh");
  }

  layout();
  portrait.addEventListener("change", layout);
  shortWide.addEventListener("change", layout);
})();
