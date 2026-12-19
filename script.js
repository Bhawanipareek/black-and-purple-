const CATALOG = [
  {
    id: "amethyst-silk-saree",
    name: "Amethyst Zari Silk Drape",
    category: "silk",
    categoryLabel: "SILK COUTURE",
    price: 580,
    badge: "SIGNATURE",
    image: "assets/product-silk.jpg",
  },
  {
    id: "chandrika-jhumkas",
    name: "Chandrika 22K Gold Jhumkas",
    category: "jewels",
    categoryLabel: "FINE JEWELS",
    price: 340,
    badge: "NEW IN",
    image: "assets/product-jhumka.jpg",
  },
  {
    id: "midnight-velvet-cape",
    name: "Midnight Plum Velvet Cape",
    category: "velvet",
    categoryLabel: "VELVET COUTURE",
    price: 760,
    badge: "LIMITED",
    image: "assets/product-velvet.jpg",
  },
  {
    id: "bloom-hair-cuff-set",
    name: "Gilded Bloom Hairpiece & Cuff",
    category: "jewels",
    categoryLabel: "ACCESSORIES",
    price: 290,
    badge: "ATELIER",
    image: "assets/product-hairpiece.jpg",
  },
  {
    id: "moonlit-amethyst-stole",
    name: "Moonlit Amethyst Silk Stole",
    category: "silk",
    categoryLabel: "SILK COUTURE",
    price: 260,
    badge: "NEW IN",
    image: "assets/product-silk.jpg",
  },
  {
    id: "regal-velvet-drape-gown",
    name: "Regal Zardozi Velvet Gown",
    category: "velvet",
    categoryLabel: "VELVET COUTURE",
    price: 920,
    badge: "COUTURE",
    image: "assets/product-velvet.jpg",
  },
];

let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("velvet_room_cart") || "[]");
} catch {
  cart = [];
}

let toastTimer = null;

function saveCart() {
  try {
    localStorage.setItem("velvet_room_cart", JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = String(totalQty);
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toLocaleString()}`;

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">Your Velvet Room bag is currently empty.</p>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">$${(item.price * item.qty).toLocaleString()}</div>
          </div>
          <div class="cart-qty">
            <button type="button" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.qty}</span>
            <button type="button" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      </div>`
    )
    .join("");
}

function addToCart(productId) {
  const product = CATALOG.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} added to bag`);
}

function changeQty(productId, delta) {
  const idx = cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  saveCart();
  updateCartUI();
}

function renderProductCard(product) {
  return `
    <article class="product-card">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="product-badge">${product.badge}</span>
        <button class="product-quick-add" type="button" data-add="${product.id}">+ Add to Bag</button>
      </div>
      <div class="product-info">
        <span class="product-cat">${product.categoryLabel}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-bottom">
          <span class="product-price">$${product.price.toLocaleString()}</span>
          <button class="product-add-inline" type="button" data-add="${product.id}">Add +</button>
        </div>
      </div>
    </article>`;
}

// Render Homepage Featured Products (first 4)
const homeProductsGrid = document.getElementById("homeProductsGrid");
if (homeProductsGrid) {
  homeProductsGrid.innerHTML = CATALOG.slice(0, 4).map(renderProductCard).join("");
}

// Render Collections Page Catalog with Filter & Sort
const catalogGrid = document.getElementById("catalogGrid");
if (catalogGrid) {
  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("category") || "all";
  let activeSort = "featured";

  const filterPills = document.querySelectorAll(".filter-pill");
  const sortSelect = document.getElementById("sortSelect");

  function renderCatalog() {
    let list =
      activeCategory === "all"
        ? [...CATALOG]
        : CATALOG.filter((p) => p.category === activeCategory);

    if (activeSort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (activeSort === "price-desc") list.sort((a, b) => b.price - a.price);

    catalogGrid.innerHTML = list.map(renderProductCard).join("");

    filterPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.category === activeCategory);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.dataset.category;
      renderCatalog();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      activeSort = e.target.value;
      renderCatalog();
    });
  }

  renderCatalog();
}

// Global Click Delegation for Add-to-Bag & Cart Quantity
document.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add]");
  if (addBtn) {
    addToCart(addBtn.dataset.add);
    return;
  }

  const qtyBtn = event.target.closest("[data-action]");
  if (qtyBtn) {
    changeQty(qtyBtn.dataset.id, qtyBtn.dataset.action === "inc" ? 1 : -1);
  }
});

// Cart Drawer Controls
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");

function openCart() {
  if (!cartDrawer || !drawerBackdrop) return;
  cartDrawer.classList.add("open");
  drawerBackdrop.classList.add("open");
}

function closeCart() {
  if (!cartDrawer || !drawerBackdrop) return;
  cartDrawer.classList.remove("open");
  drawerBackdrop.classList.remove("open");
}

if (cartBtn) cartBtn.addEventListener("click", openCart);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeCart);

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Add a piece to your bag first");
      return;
    }
    cart = [];
    saveCart();
    updateCartUI();
    closeCart();
    showToast("Thank you — your Velvet Room order request is confirmed");
  });
}

// Hero Pagination Indicators (keeps exact hero content)
const pageItems = document.querySelectorAll(".page-item");
pageItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    pageItems.forEach((item) => {
      const isActive = item === btn;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
  });
});

// Mobile Menu Drawer
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    mobileMenuBtn.classList.toggle("open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
  });
}

// Navbar Backdrop on Scroll
const navbar = document.getElementById("navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });
}

// Newsletter & Appointment Form Handlers
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    newsletterForm.reset();
    showToast("Welcome to the Velvet Room private list");
  });
}

const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    appointmentForm.reset();
    showToast("Private styling appointment requested — concierge will reply shortly");
  });
}

updateCartUI();
