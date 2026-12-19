const navbar = document.getElementById("navbar");
const pageItems = document.querySelectorAll(".page-item");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");

pageItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    pageItems.forEach((item) => {
      const isActive = item === btn;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });
  });
});

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  mobileMenuBtn.classList.toggle("open", isOpen);
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
});

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
});
