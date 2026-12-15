const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const year = document.querySelector("#year");
const parallaxElements = document.querySelectorAll(
  ".hero-image, .story-image, .interlude-image, .gallery-item img, .visit-photo img, .coffee-bean"
);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const coffeeSpill = document.querySelector(".coffee-spill");
const spillRevealRect = coffeeSpill?.querySelector(".spill-reveal-rect");
const spillFlow = coffeeSpill?.querySelector(".spill-flow");
const spillPuddleGroup = coffeeSpill?.querySelector(".spill-puddle-group");
const spillPuddle = coffeeSpill?.querySelector(".spill-puddle");
const spillDrop = coffeeSpill?.querySelector(".spill-drop");

const updateCoffeeSpill = () => {
  const progress = reducedMotion.matches ? 1 : Math.min(1, window.scrollY / 460);
  const spillOffset = window.innerWidth <= 680 ? 300 : 250;

  spillRevealRect?.setAttribute("height", String(400 + 500 * progress));
  spillFlow?.setAttribute("transform", `translate(120 ${spillOffset})`);
  spillPuddleGroup?.setAttribute("transform", `translate(120 ${spillOffset})`);
  spillDrop?.setAttribute("cy", String(526 + spillOffset));
  if (coffeeSpill) {
    coffeeSpill.style.setProperty("--spill-progress", progress.toFixed(3));
    coffeeSpill.style.setProperty("--puddle-opacity", progress > 0.72 ? "1" : "0");
  }
  if (spillPuddle) {
    spillPuddle.style.transform = `scaleX(${Math.max(0, (progress - 0.65) / 0.35)})`;
  }
  if (spillDrop) {
    spillDrop.style.opacity = progress > 0.84 ? "1" : "0";
    spillDrop.style.transform = `translateY(${(1 - progress) * -16}px)`;
  }
};

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  });
});

if (year) {
  year.textContent = String(new Date().getFullYear());
}

if (!reducedMotion.matches && parallaxElements.length > 0) {
  let parallaxFrame = 0;

  const updateParallax = () => {
    const viewportHeight = window.innerHeight;
    const movementScale = window.innerWidth <= 680 ? 0.035 : 0.07;

    parallaxElements.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      const distanceFromCenter = bounds.top + bounds.height / 2 - viewportHeight / 2;
      const speed = Number(element.dataset.parallaxSpeed) || 1;
      const offset = Math.max(-42, Math.min(42, -distanceFromCenter * movementScale * speed));
      element.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
    });

    updateCoffeeSpill();
    parallaxFrame = 0;
  };

  const requestParallaxUpdate = () => {
    if (!parallaxFrame) {
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    }
  };

  updateParallax();
  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate, { passive: true });
} else {
  updateCoffeeSpill();
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
