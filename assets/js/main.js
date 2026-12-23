// Marmoraria Campinas | interações do site
(() => {
  "use strict";

  // Número do WhatsApp no formato internacional, só dígitos. Usado pelo formulário de orçamento.
  const WHATSAPP = "5519999999999";

  // Menu do celular
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("menu-principal");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    toggle.textContent = open ? "Fechar" : "Menu";
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Formulário de orçamento: monta a mensagem e abre o WhatsApp
  const form = document.getElementById("form-orcamento");
  if (form) {
    const error = form.querySelector(".form-error");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        error.textContent = "Preencha os campos obrigatórios para enviarmos seu pedido.";
        form.reportValidity();
        return;
      }
      error.textContent = "";
      const d = new FormData(form);
      const lines = [
        "Olá! Quero um orçamento.",
        `Nome: ${d.get("nome")}`,
        `Perfil: ${d.get("perfil")}`,
        `Projeto: ${d.get("projeto")}`,
        `Cidade: ${d.get("cidade")}`,
        d.get("medida") && `Medida aproximada: ${d.get("medida")}`,
        `Prazo: ${d.get("prazo")}`,
        d.get("detalhes") && `Detalhes: ${d.get("detalhes")}`,
      ].filter(Boolean);
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    });
  }

  const year = document.getElementById("ano");
  if (year) year.textContent = new Date().getFullYear();
})();
