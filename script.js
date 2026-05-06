document.documentElement.classList.add("js-enabled");

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const contactForm = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");
const year = document.querySelector("#year");
const revealElements = document.querySelectorAll(".reveal");

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "Thanks. Replace this with your email service or form backend.";
  contactForm.reset();
});

if ("IntersectionObserver" in window) {
  const revealVisibleNow = () => {
    revealElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const isInView = rect.top < window.innerHeight * 0.94 && rect.bottom > 0;

      if (isInView) {
        element.classList.add("visible");
      }
    });
  };

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
  requestAnimationFrame(revealVisibleNow);
  window.addEventListener("hashchange", () => requestAnimationFrame(revealVisibleNow));
  window.setTimeout(() => {
    revealElements.forEach((element) => element.classList.add("visible"));
  }, 900);
} else {
  revealElements.forEach((element) => element.classList.add("visible"));
}
