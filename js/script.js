// Marca o link ativo pela URL atual
(function marcarLinkAtivo() {
  const path = (
    location.pathname.split("/").pop() || "index.html"
  ).toLowerCase();
  document.querySelectorAll(".nav-menu a").forEach((a) => {
    const href = a.getAttribute("href")?.toLowerCase();
    if (href && path === href) a.classList.add("active");
  });
})();

// Menu mobile (hamburger)
(function navbarMobile() {
  const burger = document.querySelector(".hamburger");
  const menu = document.querySelector(".nav-menu");
  if (!burger || !menu) return;

  burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    menu.classList.toggle("show");
    burger.setAttribute("aria-expanded", burger.classList.contains("active"));
  });

  // Fecha ao clicar em um link
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("show");
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  // Fecha ao clicar fora
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar") && menu.classList.contains("show")) {
      menu.classList.remove("show");
      burger.classList.remove("active");
      burger.setAttribute("aria-expanded", "false");
    }
  });
})();

// Formulário de contato (simulação)
function enviarFormulario(e) {
  e.preventDefault();
  alert("Formulário enviado com sucesso! (demonstração)");
  e.target.reset();
}
