// Inicializa animações AOS
AOS.init();

// Header com sombra ao rolar
document.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("shadow");
  } else {
    header.classList.remove("shadow");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  let lastScrollTop = 0;
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    const currentScroll =
      window.pageYOffset || document.documentElement.scrollTop;

    // Se rolar para baixo, esconde o header
    if (currentScroll > lastScrollTop && currentScroll > 50) {
      header.classList.add("header-hidden");
    }
    // Se rolar para cima, mostra o header novamente
    else {
      header.classList.remove("header-hidden");
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });
});
