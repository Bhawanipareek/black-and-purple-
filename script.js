const slides = [
  {
    eyebrow: "SPRING — SUMMER '26",
    lines: ["VELVET", "ROOM"],
    subtitle: "Drapes for the modern muse.",
    cta: "EXPLORE COLLECTION",
  },
  {
    eyebrow: "FESTIVE EDIT '26",
    lines: ["GOLDEN", "HOUR"],
    subtitle: "Heirloom silk meets luminous gold.",
    cta: "SHOP FESTIVE EDIT",
  },
  {
    eyebrow: "ATELIER CAPSULE",
    lines: ["AMETHYST", "SILK"],
    subtitle: "Handwoven silhouettes for moonlit nights.",
    cta: "VIEW LOOKBOOK",
  },
];

const navbar = document.getElementById("navbar");
const heroSection = document.getElementById("hero");
const heroImage = document.getElementById("heroImage");
const heroContent = document.getElementById("heroContent");
const heroEyebrow = document.getElementById("heroEyebrow");
const heroTitle = document.getElementById("heroTitle");
const heroSubtitle = document.getElementById("heroSubtitle");
const exploreBtnText = document.querySelector("#exploreBtn span");
const pageItems = document.querySelectorAll(".page-item");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

let activeSlide = 0;

function setSlide(index) {
  if (index === activeSlide || !slides[index]) return;
  activeSlide = index;

  pageItems.forEach((btn, i) => {
    const isCurrent = i === index;
    btn.classList.toggle("active", isCurrent);
    btn.setAttribute("aria-selected", String(isCurrent));
  });

  heroContent.classList.add("switching");

  setTimeout(() => {
    const slide = slides[index];
    heroEyebrow.textContent = slide.eyebrow;
    heroTitle.innerHTML = slide.lines.map((line) => `<span>${line}</span>`).join("");
    heroSubtitle.textContent = slide.subtitle;
    exploreBtnText.textContent = slide.cta;
    heroContent.classList.remove("switching");
  }, 240);
}

pageItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    setSlide(Number(btn.dataset.slide));
  });
});

// Mobile menu drawer toggle
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  mobileMenuBtn.classList.toggle("open", isOpen);
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
});

// Navbar backdrop on scroll
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});

// Gentle pointer parallax on desktop
heroSection.addEventListener("mousemove", (event) => {
  if (window.innerWidth < 960) return;
  const x = (event.clientX / window.innerWidth - 0.5) * -10;
  const y = (event.clientY / window.innerHeight - 0.5) * -8;
  heroImage.style.transform = `scale(1.03) translate(${x}px, ${y}px)`;
});

heroSection.addEventListener("mouseleave", () => {
  heroImage.style.transform = "scale(1.015) translate(0px, 0px)";
});
