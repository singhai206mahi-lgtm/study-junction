document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".navlinks");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), {threshold: .12});
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("visible"));
  const backtop = document.querySelector(".backtop");
  window.addEventListener("scroll", () => {
    if (backtop) backtop.style.display = window.scrollY > 500 ? "grid" : "none";
  });
  if (backtop) backtop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
  document.querySelectorAll("[data-lightbox]").forEach(img => img.addEventListener("click", () => {
    const overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";
    overlay.innerHTML = `<button aria-label="Close" class="lightbox-close">&times;</button><img alt="">`;
    overlay.querySelector("img").src = img.src;
    overlay.addEventListener("click", e => { if (e.target === overlay || e.target.tagName === "BUTTON") overlay.remove(); });
    document.body.appendChild(overlay);
  }));
});
