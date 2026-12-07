
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const loader = $(".loader");
const hideLoader = () => loader?.classList.add("done");
window.addEventListener("load", () => window.setTimeout(hideLoader, 300), { once: true });
window.setTimeout(hideLoader, 1800);

const progress = $(".scroll-progress");
const header = $(".site-header");
const updateScrollUI = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
  header?.classList.toggle("scrolled", window.scrollY > 12);
};
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

const menuToggle = $(".menu-toggle");
const navLinks = $(".nav-links");
const closeMenu = () => {
  navLinks?.classList.remove("open");
  menuToggle?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
};
menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("open") ?? false;
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
$$(".nav-links a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

const themeButtons = $$(".theme-toggle");
let savedTheme = null;
try { savedTheme = localStorage.getItem("tayyeb-theme"); } catch { /* Storage may be unavailable in private contexts. */ }
const preferredTheme = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach((button) => {
    const isDark = theme === "dark";
    button.classList.toggle("dark", isDark);
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  });
  try { localStorage.setItem("tayyeb-theme", theme); } catch { /* Theme still works for this page view. */ }
}
setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : preferredTheme);
themeButtons.forEach((button) => button.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}));

const sections = $$("main section[id]");
const navItems = $$(".nav-links > a[href^='#']");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
} else {
  navItems[0]?.classList.add("active");
}

const revealItems = $$(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const typing = $("#typing"); 
const roles = ["a final-year ECE undergraduate", "an aspiring Embedded Systems Developer", "a Hardware Development Enthusiast"];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
if (typing) {
  const typeRole = () => {
    const role = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    typing.textContent = role.slice(0, charIndex);
    let delay = deleting ? 34 : 66;
    if (!deleting && charIndex === role.length) { deleting = true; delay = 1450; }
    if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 280; }
    window.setTimeout(typeRole, delay);
  };
  typeRole();
}
$$(".ripple").forEach((button) => button.addEventListener("click", (event) => {
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("i");
  ripple.className = "ripple-dot";
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  button.append(ripple);
  window.setTimeout(() => ripple.remove(), 650);
}));

const form = $("#contact-form");
form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = $("button[type='submit']", form);
  const note = $(".form-note", form);
  const buttonLabel = $("button span", form);
  if (!submitButton || !note) return;

  submitButton.disabled = true;
  if (buttonLabel) buttonLabel.textContent = "…";
  note.classList.remove("error");
  note.textContent = "Sending your message…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
      headers: { "Content-Type": "application/json", Accept: "application/json" },
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Message could not be sent.");
    form.reset();
    note.textContent = "Thanks! Your message has been sent successfully.";
  } catch (error) {
    note.classList.add("error");
    note.textContent = "The form is not connected yet. Please email tayyeb81.ece@gmail.com directly.";
  } finally {
    submitButton.disabled = false;
    if (buttonLabel) buttonLabel.textContent = "↗";
  }
});

const glow = $(".mouse-glow");
if (glow && window.matchMedia?.("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

const canvas = $("#particles");
const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
if (canvas && !reducedMotion && window.innerWidth > 600) {
  const ctx = canvas.getContext("2d");
  if (ctx) {
    let particles = [];
    let frameId = 0;
    const resizeCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * ratio);
      canvas.height = Math.floor(window.innerHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: Math.min(58, Math.floor(window.innerWidth / 22)) }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: Math.random() * 1.2 + 0.35,
        vx: (Math.random() - 0.5) * 0.13,
        vy: (Math.random() - 0.5) * 0.13,
      }));
    };
    const drawParticles = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.fillStyle = document.documentElement.dataset.theme === "dark"
        ? "rgba(174, 199, 157, .28)"
        : "rgba(92, 124, 83, .27)";
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
        if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      if (!document.hidden) frameId = window.requestAnimationFrame(drawParticles);
    };
    resizeCanvas();
    drawParticles();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) window.cancelAnimationFrame(frameId);
      else drawParticles();
    });
  }
}
