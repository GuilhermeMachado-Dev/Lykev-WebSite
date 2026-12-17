// Configuração da vitrine. Para ativar a venda, preencha checkout com a URL da loja.
const LYKEV = Object.freeze({
  checkout: "",
  video: "assets/video/livro-lykev-scroll.mp4",
  original: "assets/video/livro-lykev-fallback.mp4",
  poster: "assets/images/capa-lykev.jpg",
  fallbackPoster: "assets/images/capa-fallback.webp",
  fps: 24,
  scroll: { desktop: 300, mobile: 220 }, // percurso útil em svh
  mobile: "(max-width: 760px), (max-aspect-ratio: 10/12)",
  motion: { intensity: 0.75, smoothingMs: 50, parallaxPx: 6 },
  stops: [0, 0.29, 0.64, 1],
  chapters: ["A capa", "O início", "Os vínculos", "A jornada"]
});
