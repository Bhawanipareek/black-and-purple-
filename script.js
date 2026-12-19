const products = {
  jhumka: {
    category: "FINE JEWELRY",
    title: "Chandrika Gold Jhumkas",
    meta: "22K Filigree Gold • Hand-strung Pearls",
    price: "$340",
  },
  silk: {
    category: "SILK COUTURE",
    title: "Amethyst Mulberry Drape",
    meta: "Pure Handwoven Silk • Festive Edit '26",
    price: "$580",
  },
};

let activeProductKey = "jhumka";
let cartCount = 0;
let toastTimer = null;

const navbar = document.getElementById("navbar");
const heroImage = document.getElementById("heroImage");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
const cartBadge = document.getElementById("cartCount");
const quickAddBtn = document.getElementById("quickAddBtn");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

const cardCategory = document.getElementById("cardCategory");
const cardTitle = document.getElementById("cardTitle");
const cardMeta = document.getElementById("cardMeta");
const cardPrice = document.getElementById("cardPrice");

const lookTabs = document.querySelectorAll(".look-tab");
const hotspots = document.querySelectorAll(".hotspot");

function selectProduct(key) {
  const item = products[key];
  if (!item) return;

  activeProductKey = key;
  cardCategory.textContent = item.category;
  cardTitle.textContent = item.title;
  cardMeta.textContent = item.meta;
  cardPrice.textContent = item.price;

  lookTabs.forEach((tab) => {
    const isActive = tab.dataset.product === key;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  hotspots.forEach((spot) => {
    spot.classList.toggle("active", spot.dataset.product === key);
  });
}

lookTabs.forEach((tab) => {
  tab.addEventListener("click", () => selectProduct(tab.dataset.product));
});

hotspots.forEach((spot) => {
  spot.addEventListener("click", () => selectProduct(spot.dataset.product));
});

function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

quickAddBtn.addEventListener("click", () => {
  cartCount += 1;
  cartBadge.textContent = String(cartCount);
  cartBadge.classList.remove("bump");
  void cartBadge.offsetWidth;
  cartBadge.classList.add("bump");

  const current = products[activeProductKey];
  showToast(`${current.title} added to your bag`);
});

// Mobile drawer toggle
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  mobileMenuBtn.classList.toggle("open", isOpen);
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
});

// Subtle scroll navbar transition
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

// Subtle pointer parallax on desktop for editorial depth
const heroSection = document.getElementById("hero");
heroSection.addEventListener("mousemove", (event) => {
  if (window.innerWidth < 900) return;
  const xRatio = (event.clientX / window.innerWidth - 0.5) * -14;
  const yRatio = (event.clientY / window.innerHeight - 0.5) * -10;
  heroImage.style.transform = `scale(1.05) translate(${xRatio}px, ${yRatio}px)`;
});

heroSection.addEventListener("mouseleave", () => {
  heroImage.style.transform = "scale(1.03) translate(0px, 0px)";
});
