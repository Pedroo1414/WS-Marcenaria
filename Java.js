// ============================
// MENU HAMBURGER
// ============================
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
  function toggleMenu() {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  }

  function closeMenu() {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  }

  hamburger.addEventListener("click", toggleMenu);

  // Fecha ao clicar em link do menu
  navLinks.addEventListener("click", e => {
    if (e.target.tagName === "A") closeMenu();
  });

  // Fecha ao clicar fora
  document.addEventListener("click", e => {
    if (navLinks.classList.contains("active") &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      closeMenu();
    }
  });
}


// ============================
// SECTION SOBRE NÓS
// ============================
const sobreTexto = document.querySelector('.sobre-texto');
const sobreImg = document.querySelector('.sobre-img');
const destaques = document.querySelectorAll('.marcenaria-destaques li');
const sobreBtn = document.querySelector('.btn.animate-btn');
const sobreSection = document.querySelector('.sobre-nos-section');

if (sobreSection) {
  window.addEventListener('scroll', () => {
    const sectionTop = sobreSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.2;

    if (sectionTop < screenPosition) {
      sobreTexto?.classList.add('visible');
      sobreImg?.classList.add('visible');
      sobreBtn?.classList.add('visible');
      destaques.forEach((li, i) =>
        setTimeout(() => li.classList.add('visible'), i * 200)
      );
    }
  });
}


// ============================
// MODAL GALLERY
// ============================
const galleryCards = document.querySelectorAll('.card[data-images]');
const frameModal = document.getElementById('frameModal');
const frameImage = document.getElementById('frameImage');
const closeFrame = document.getElementById('closeFrame');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let currentGallery = [];
let currentIndex = 0;

function showImage(index) {
  if (!currentGallery.length) return;
  if (index < 0) index = currentGallery.length - 1;
  if (index >= currentGallery.length) index = 0;
  currentIndex = index;
  if (frameImage) frameImage.src = currentGallery[currentIndex];
}

if (galleryCards.length && frameModal && frameImage) {
  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const images = card.dataset.images;
      if (!images) return;
      currentGallery = JSON.parse(images);
      if (!currentGallery.length) return;
      currentIndex = 0;
      showImage(currentIndex);
      frameModal.style.display = 'flex';
    });
  });

  prevBtn?.addEventListener('click', () => showImage(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showImage(currentIndex + 1));
  closeFrame?.addEventListener('click', () => frameModal.style.display = 'none');

  frameModal.addEventListener('click', e => {
    if (e.target === frameModal) frameModal.style.display = 'none';
  });

  document.addEventListener('keydown', e => {
    if (frameModal.style.display !== 'flex') return;
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    if (e.key === 'Escape') frameModal.style.display = 'none';
  });
}


// ============================
// TESTIMONIALS
// ============================
document.addEventListener("DOMContentLoaded", () => {
  // ==== Animação de entrada dos cards ====
  const testimonialCards = document.querySelectorAll(".card-testimonial");

  if (testimonialCards.length) {
    function showCardsOnScroll() {
      const triggerBottom = window.innerHeight * 0.85;
      testimonialCards.forEach(card => {
        if (card.getBoundingClientRect().top < triggerBottom) {
          card.classList.add("visible");
        }
      });
    }

    window.addEventListener("scroll", showCardsOnScroll);
    showCardsOnScroll();
  }

  // ==== Carrossel ====
  const slides = document.querySelectorAll(".card-testimonial");
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) {
        slide.classList.add("active");
      }
    });
  }

  // exibe o primeiro logo de cara
  showSlide(currentIndex);

  // troca automática a cada 5s
  if (slides.length > 1) {
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }, 5000);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".testimonial-slide");
  let currentIndex = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active");
      if (i === index) slide.classList.add("active");
    });
  }

  // mostrar primeiro
  showSlide(currentIndex);

  // troca automática
  if (slides.length > 1) {
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }, 5000);
  }
});

// ============================
// BLOG (Ler mais/menos)
// ============================
const toggleButtons = document.querySelectorAll(".toggle-btn");

if (toggleButtons.length) {
  toggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".card");
      const extraContent = card.querySelector(".extra");

      // Fecha outros
      document.querySelectorAll(".card .extra.open").forEach(extra => {
        if (extra !== extraContent) {
          extra.classList.remove("open");
          const toggle = extra.parentElement.querySelector(".toggle-btn");
          if (toggle) toggle.textContent = "Ler mais";
        }
      });

      // Alterna atual
      extraContent.classList.toggle("open");
      btn.textContent = extraContent.classList.contains("open") ? "Ler menos" : "Ler mais";
    });
  });
}


// ============================
// FAQ (Accordion)
// ============================
const questions = document.querySelectorAll(".faq-question");

if (questions.length) {
  questions.forEach(q => {
    q.addEventListener("click", () => {
      const parent = q.parentElement;
      document.querySelectorAll(".faq-item.active").forEach(item => {
        if (item !== parent) item.classList.remove("active");
      });
      parent.classList.toggle("active");
    });
  });
}


// ============================
// FORM CONTATO -> WhatsApp
// ============================
const contatoForm = document.getElementById("contatoForm");
const confirmacao = document.getElementById("confirmacao");

if (contatoForm) {
  contatoForm.addEventListener("submit", e => {
    e.preventDefault();

    const nome = contatoForm.querySelector('input[name="nome"]')?.value || "";
    const email = contatoForm.querySelector('input[name="email"]')?.value || "";
    const telefone = contatoForm.querySelector('input[name="telefone"]')?.value || "";
    const mensagem = contatoForm.querySelector('textarea[name="mensagem"]')?.value || "";

    const phone = "5511951498948"; // seu número WhatsApp
    const texto = `👤 Nome: ${nome}\n📧 Email: ${email}\n📞 Telefone: ${telefone || "Não informado"}\n💬 Mensagem: ${mensagem}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");

    if (confirmacao) confirmacao.style.display = "block";
    contatoForm.reset();
  });
}


// ============================
// SCROLL SUAVE
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});
