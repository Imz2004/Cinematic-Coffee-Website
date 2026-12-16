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

let scrollActivityTimeout;
const highlightScrollbar = () => {
  document.documentElement.classList.add("is-scrolling");
  window.clearTimeout(scrollActivityTimeout);
  scrollActivityTimeout = window.setTimeout(() => {
    document.documentElement.classList.remove("is-scrolling");
  }, 240);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("scroll", highlightScrollbar, { passive: true });

let lenis;
if (!reducedMotion.matches) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  gsap.to(".story-image", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: { trigger: "#story", start: "top bottom", end: "bottom top", scrub: true },
  });
  gsap.fromTo(
    ".interlude-image",
    { yPercent: -15 },
    {
      yPercent: 15,
      ease: "none",
      scrollTrigger: { trigger: ".interlude", start: "top bottom", end: "bottom top", scrub: true },
    }
  );
  gsap.fromTo(
    ".interlude-copy-parallax",
    { yPercent: 12 },
    {
      yPercent: -12,
      ease: "none",
      scrollTrigger: { trigger: ".interlude", start: "top bottom", end: "bottom top", scrub: true },
    }
  );
  gsap.fromTo(
    ".gallery-title-parallax",
    { yPercent: 24 },
    {
      yPercent: -24,
      ease: "none",
      scrollTrigger: { trigger: "#gallery", start: "top bottom", end: "bottom top", scrub: true },
    }
  );
  gsap.to(".visit-photo img", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: { trigger: ".visit-section", start: "top bottom", end: "bottom top", scrub: true },
  });

  const spillSection = document.querySelector(".coffee-spill");
  const spillCup = document.querySelector(".spill-cup");
  const spillLiquid = document.querySelector(".spill-liquid");
  const spillFlow = document.querySelector(".spill-flow");
  const spillMask = document.querySelector(".spill-reveal-mask");
  const spillDrops = document.querySelectorAll(".spill-drop");
  const spillPool = document.querySelector(".spill-pool");
  const spillPoolGlint = document.querySelector(".spill-pool-glint");
  const spillCopy = document.querySelector(".spill-copy");
  const spillStage = document.querySelector(".spill-stage");
  const spillCurtain = document.querySelector(".spill-curtain");
  const spillIndex = document.querySelector(".spill-index");

  if (
    spillSection &&
    spillCup &&
    spillLiquid &&
    spillFlow?.dataset.expandedD &&
    spillMask &&
    spillPool &&
    spillPoolGlint &&
    spillCopy &&
    spillStage &&
    spillCurtain &&
    spillIndex
  ) {
    const spillTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: spillSection,
        start: "top top",
        end: () => {
          const anchorOffset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
          return `+=${Math.max(1, spillSection.offsetHeight - anchorOffset)}`;
        },
        scrub: 1,
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    spillTimeline
      .to(spillCup, { rotation: -17, y: -8, duration: 0.18, ease: "power2.out" }, 0)
      .to(spillLiquid, { opacity: 1, duration: 0.08, ease: "none" }, 0.1)
      .to(spillMask, { attr: { height: 690 }, duration: 0.7, ease: "none" }, 0.14)
      .to(spillFlow, { attr: { d: spillFlow.dataset.expandedD }, duration: 0.62, ease: "none" }, 0.2)
      .fromTo(
        spillDrops,
        { y: -16, opacity: 0 },
        { y: 30, opacity: 0.88, duration: 0.28, stagger: 0.08, ease: "none" },
        0.38
      )
      .fromTo(
        spillPool,
        { scaleX: 0.35, opacity: 0, transformOrigin: "50% 50%" },
        { scaleX: 1, opacity: 0.92, duration: 0.24, ease: "power1.out" },
        0.72
      )
      .to(spillPoolGlint, { opacity: 0.56, duration: 0.12 }, 0.83)
      .fromTo(
        spillCopy,
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: 0.16, ease: "power1.out" },
        0.79
      )
      .to(spillIndex, { autoAlpha: 0, duration: 0.12 }, 0.82)
      .fromTo(
        spillCurtain,
        { y: 900, autoAlpha: 0 },
        { y: -900, autoAlpha: 1, duration: 0.32, ease: "none" },
        0.68
      )
      .to(spillStage, { autoAlpha: 0, duration: 0.16, ease: "none" }, 0.84);
  }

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
