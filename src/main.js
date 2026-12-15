import { animate } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const year = document.querySelector("#year");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

let lenis;
if (!reducedMotion.matches) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  gsap.to(".hero-image", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.to(".story-image", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: { trigger: "#story", start: "top bottom", end: "bottom top", scrub: true },
  });
  gsap.to(".interlude-image", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: { trigger: ".interlude", start: "top bottom", end: "bottom top", scrub: true },
  });
  gsap.to(".visit-photo img", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: { trigger: ".visit-section", start: "top bottom", end: "bottom top", scrub: true },
  });

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
  if (isExpanded) {
    lenis?.start();
  } else {
    lenis?.stop();
  }
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    lenis?.start();
  });
});

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const revealElements = document.querySelectorAll(".reveal");
if (reducedMotion.matches) {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
} else if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const siblings = [...entry.target.parentElement.children].filter((element) =>
            element.classList.contains("reveal")
          );
          const delay = Math.min(siblings.indexOf(entry.target) * 0.1, 0.3);

          entry.target.classList.add("is-visible");
          animate(entry.target, { opacity: 1, y: 0 }, {
            duration: 0.8,
            delay,
            ease: [0.22, 0.65, 0.25, 1],
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => {
    animate(element, { opacity: 1, y: 0 }, { duration: 0.8, ease: "easeOut" });
  });
}

if (!reducedMotion.matches) {
  const heroContent = document.querySelector(".hero-content");
  animate(heroContent, { opacity: 1, y: [24, 0] }, { duration: 1.1, delay: 0.15, ease: [0.22, 0.65, 0.25, 1] });
}
