const WHATSAPP_NUMBER = "5561982762065";
const TEST_TAG = "[Teste no site de exemplo ConstruFort, feito pela Sites Express] ";
const DEFAULT_MESSAGE = "Olá, ConstruFort! Quero pedir um orçamento para minha obra.";

const buildWhatsAppUrl = (message = DEFAULT_MESSAGE) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(TEST_TAG + message)}`;
};

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-menu]");
const navLinks = document.querySelectorAll("[data-menu] a");

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 10);
};

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  header?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Abrir menu");
};

const openMenu = () => {
  document.body.classList.add("menu-open");
  header?.classList.add("is-open");
  menuToggle?.setAttribute("aria-expanded", "true");
  menuToggle?.setAttribute("aria-label", "Fechar menu");
};

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  isOpen ? closeMenu() : openMenu();
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element) || !header?.classList.contains("is-open")) {
    return;
  }

  const clickedInsideHeader = header.contains(target);
  const clickedInsideMenu = menu?.contains(target);

  if (!clickedInsideHeader && !clickedInsideMenu) {
    closeMenu();
  }
});

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  const message = link.dataset.message || DEFAULT_MESSAGE;
  link.setAttribute("href", buildWhatsAppUrl(message));
});

const floatingWhatsapp = document.querySelector(".floating-whatsapp");
const ctaCoverSections = document.querySelectorAll("#orcamento, .site-footer");

if ("IntersectionObserver" in window && floatingWhatsapp && ctaCoverSections.length > 0) {
  const visibleSections = new Set();
  const floatingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleSections.add(entry.target);
        } else {
          visibleSections.delete(entry.target);
        }
      });

      floatingWhatsapp.classList.toggle("is-hidden", visibleSections.size > 0);
    },
    { threshold: 0.08 }
  );

  ctaCoverSections.forEach((section) => floatingObserver.observe(section));
}

const quoteForm = document.querySelector("#quote-form");
const formStatus = document.querySelector("#form-status");

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(quoteForm);
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const workType = String(formData.get("workType") || "").trim();
  const materials = String(formData.get("materials") || "").trim();

  const message = [
    "Olá, ConstruFort! Quero um orçamento.",
    `Nome: ${name}`,
    `Telefone: ${phone}`,
    `Tipo de obra: ${workType}`,
    `Lista de materiais: ${materials}`
  ].join("\n");

  formStatus.textContent = "Abrindo WhatsApp com sua mensagem...";

  const opened = window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");

  if (!opened) {
    window.location.href = buildWhatsAppUrl(message);
  }

  window.setTimeout(() => {
    formStatus.textContent = "";
  }, 5000);
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });
