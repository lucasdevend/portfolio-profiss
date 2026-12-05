// LUCAS COSTA — interações do portfólio
const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const year = document.getElementById("year");
const cursorGlow = document.querySelector(".cursor-glow");

if (year) year.textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// Efeito de digitação do nome
const typingName = document.getElementById("typingName");
const fullName = "Lucas Costa";
if (typingName) {
  let index = 0;
  const typeNext = () => {
    typingName.textContent = fullName.slice(0, index);
    if (index < fullName.length) {
      index += 1;
      window.setTimeout(typeNext, 115);
    }
  };
  window.setTimeout(typeNext, 350);
}

// Menu mobile
menuBtn?.addEventListener("click", () => {
  const isOpen = menuBtn.classList.toggle("active");
  nav?.classList.toggle("open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});
nav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuBtn?.classList.remove("active");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuBtn?.setAttribute("aria-expanded", "false");
    menuBtn?.setAttribute("aria-label", "Abrir menu");
  });
});

// Animação de entrada ao rolar
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Brilho acompanha o ponteiro em dispositivos com mouse
if (cursorGlow && window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", event => {
    cursorGlow.style.left = `${event.clientX - 210}px`;
    cursorGlow.style.top = `${event.clientY - 210}px`;
  }, { passive: true });
}

// Inclinação sutil dos cartões
if (window.matchMedia("(pointer:fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

// Parallax discreto no painel do terminal
const heroVisual = document.querySelector(".hero-visual");
if (heroVisual && window.matchMedia("(pointer:fine)").matches) {
  window.addEventListener("pointermove", event => {
    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 8;
    heroVisual.style.translate = `${x}px ${y}px`;
  }, { passive: true });
}

// Filtros dos projetos
const projectFilters = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card[data-category]");
projectFilters.forEach(button => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    projectFilters.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach(card => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});
