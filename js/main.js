// ===== Gersthofisch – main.js =====

// Mobile navigation
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.classList.remove("open");
    })
  );
}

// Scroll reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lbImg = lightbox.querySelector("img");
  document.querySelectorAll(".gallery-grid img").forEach((img) =>
    img.addEventListener("click", () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lightbox.hidden = false;
    })
  );
  lightbox.addEventListener("click", () => (lightbox.hidden = true));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.hidden = true;
  });
}

// Contact form -> mailto
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const body = `Name: ${data.get("name")}%0D%0AE-Mail: ${data.get("email")}%0D%0A%0D%0A${encodeURIComponent(
      data.get("message")
    )}`;
    const subject = encodeURIComponent(`Anfrage über gersthofisch.at – ${data.get("name")}`);
    window.location.href = `mailto:office@gersthofisch.at?subject=${subject}&body=${body}`;
  });
}

// Footer year
document.querySelectorAll("#year").forEach((el) => (el.textContent = new Date().getFullYear()));
