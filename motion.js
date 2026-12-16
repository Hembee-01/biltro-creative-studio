"use strict";

// No elements are hidden by the stylesheet if the motion libraries fail to load.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  const motion = "(prefers-reduced-motion: no-preference)";

  media.add(motion, () => {
    const sequences = new Map();
    const defaults = { duration: 0.62, ease: "power3.out" };
    const rise = { opacity: 0, y: 16 };

    function sequence(selector, opening = false) {
      const element = typeof selector === "string" ? document.querySelector(selector) : selector;
      const timeline = gsap.timeline({
        defaults,
        scrollTrigger: opening ? undefined : {
          trigger: element,
          start: "top 94%",
          once: true
        }
      });
      sequences.set(element, timeline);
      return timeline;
    }

    sequence(".hero", true)
      .from(".hero-label", { ...rise, y: 9 }, 0)
      .from(".line-mask > span", {
        yPercent: 104, duration: 0.8, stagger: 0.085, ease: "power4.out"
      }, 0.09)
      .from(".hero-statement", rise, 0.39)
      .from(".hero-actions a", { ...rise, y: 10, stagger: 0.075 }, 0.51);

    sequence(".about-intro")
      .from(".about h2", rise)
      .from(".about-intro p", { ...rise, y: 12 }, 0.11);

    // Separate triggers keep wrapped rows from finishing below the fold.
    function cards(selector, columns, step, from) {
      document.querySelectorAll(selector).forEach((card, index) => {
        sequence(card).from(card, from, (index % columns) * step);
      });
    }

    const narrow = window.matchMedia("(max-width: 44rem)").matches;
    const processColumns = window.innerWidth <= 610 ? 1 : window.innerWidth <= 960 ? 3 : 5;
    document.querySelectorAll(".process .card").forEach((card, index) => {
      const delay = (index % processColumns) * 0.095;
      sequence(card)
        .from(card, { opacity: 0, y: 22, duration: 0.49, ease: "power1.out" }, delay)
        .call(() => card.classList.add("lit"), null, delay + 0.25)
        .call(() => card.classList.remove("lit"), null, delay + 0.82);
    });

    sequence(".projects")
      .from(".projects h2", rise)
      .fromTo(".project-visual", { clipPath: "inset(0% 100% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", duration: 0.85, ease: "power3.inOut"
      }, 0.04)
      .from(".project > :not(.project-visual)", { ...rise, stagger: 0.075 }, 0.19);

    sequence(".founders-intro")
      .from(".founders-intro > *", { ...rise, stagger: 0.07 });
    cards(".founder", narrow ? 1 : 3, 0.11, {
      opacity: 0, y: 24, duration: 0.76, ease: "power4.out"
    });

    sequence(".contact-panel")
      .from(".contact-panel", { opacity: 0, y: 18, duration: 0.68 })
      .from(".contact h2", rise, 0.1)
      .from(".contact-details > div", { ...rise, stagger: 0.07 }, 0.18);

    sequence(".contact-layout > :last-child")
      .from("#inquiry-title, #inquiry-title + p, #inquiry-status", { ...rise, stagger: 0.04 })
      .from(".inquiry label, .inquiry button", { ...rise, y: 10, stagger: 0.06 }, 0.14);

    sequence(".footer-columns")
      .from(".footer-columns > *", { opacity: 0, y: 7, duration: 0.42, stagger: 0.06 });

    function revealFocus(event) {
      for (const [element, timeline] of sequences) {
        if (element.contains(event.target)) timeline.progress(1);
      }
    }
    document.addEventListener("focusin", revealFocus);
    revealFocus({ target: document.activeElement });
    return () => document.removeEventListener("focusin", revealFocus);
  });

  media.add(motion + " and (min-width: 56.01rem) and (hover: hover) and (pointer: fine)", () => {
    gsap.fromTo(".project-visual img", { yPercent: -1.5, scale: 1.04 }, {
      yPercent: 1.5, ease: "none",
      scrollTrigger: {
        trigger: ".project-visual", start: "top bottom", end: "bottom top", scrub: 0.4
      }
    });

    const hero = document.querySelector(".hero");
    const properties = ["--dots-x", "--dots-y", "--mesh-x", "--mesh-y"];
    const setters = properties.map((property) => {
      gsap.set(hero, { [property]: "0px" });
      return gsap.quickTo(hero, property, { duration: 0.65, ease: "power3.out" });
    });
    function move(event) {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      setters[0](x * 12);
      setters[1](y * 10);
      setters[2](-x * 18);
      setters[3](-y * 14);
    }
    const reset = () => setters.forEach((set) => set(0));
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
    };
  });
}
