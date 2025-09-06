// Navbar toggle for mobile
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
  menuToggle.innerHTML = menu.classList.contains("active")
    ? "<i class='bx bx-x'></i>"
    : "<i class='bx bx-menu'></i>";
});

// Smooth scroll for menu links
document.querySelectorAll("nav ul li a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
    menu.classList.remove("active");
    menuToggle.innerHTML = "<i class='bx bx-menu'></i>";
  });
});

// Scroll effect on navbar
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Dark mode toggle
const darkToggle = document.getElementById("dark-toggle");
const body = document.body;

darkToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  darkToggle.innerHTML = body.classList.contains("dark")
    ? "<i class='bx bx-sun'></i>"
    : "<i class='bx bx-moon'></i>";
});
