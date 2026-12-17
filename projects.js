"use strict";

{
  const projects = [
    {
      name: "Span Advisory",
      category: "Responsive website",
      summary: "Find business advisers and book a first call.",
      description: "The homepage introduces the firm through its people and services. The mobile layout keeps the booking action close at hand, so visitors can start a conversation from any device.",
      alt: "Advisory website on a monitor and phone",
      image: "assets/images/span-preview.jpg"
    },
    {
      name: "Super",
      category: "Mobile app",
      summary: "Plan content and track campaigns in one app.",
      description: "A dark dashboard groups video creation, content marketing, analytics and advertising into four shortcuts. A separate premium panel keeps upgrades distinct from everyday tools.",
      alt: "Two phones showing the Super welcome screen and marketing dashboard",
      image: "assets/images/super.jpg"
    },
    {
      name: "MetricFlow",
      category: "Web platform",
      summary: "Track performance across devices.",
      description: "The landing page uses a dashboard preview to introduce the product. The layout stacks charts and actions on smaller screens so teams can check key figures on the go.",
      alt: "Blue analytics landing page across laptop, tablet and phone",
      image: "assets/images/metricflow.jpg"
    },
    {
      name: "MedSimplify",
      category: "Sample concept",
      summary: "A study planner for medical students.",
      description: "This sample groups courses, revision tasks and flashcards into a daily plan. It illustrates how a fourth card fits the carousel.",
      alt: "Study planner interface",
      image: "assets/images/medsimplify.svg"
    }
  ];

  const section = document.querySelector("#projects");
  const rail = section.querySelector(".rail");
  const dots = section.querySelector(".dots");
  const toggle = section.querySelector(".rotation");
  const preview = section.querySelector("dialog");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const count = projects.length;
  const wrap = i => (i + count) % count;
  let index = 0;
  let paused = reduce.matches;
  let hovering = false;
  let timer;
  let slide;
  let touch;

  function schedule() {
    clearTimeout(timer);
    if (!paused && !hovering && !touch && !document.hidden && !preview.open &&
        !rail.contains(document.activeElement)) {
      timer = setTimeout(() => show(index + 1), 20000);
    }
  }

  function populate(container, project, expanded) {
    const { name, image, alt, category, description, summary } = project;
    Object.assign(container.querySelector("img"), { src: image, alt });
    container.querySelector("h3").textContent = name;
    container.querySelector(".tag").textContent =
      expanded && !category.includes("Sample") ? category + " • Concept" : category;
    container.querySelector("p").textContent = expanded ? description : summary;
  }

  const cards = projects.map((project, i) => {
    const card = section.querySelector("template").content.firstElementChild.cloneNode(true);
    populate(card, project, false);
    const button = card.querySelector("button");
    button.setAttribute("aria-label", "Explore " + project.name);
    button.onclick = () => {
      populate(preview, project, true);
      preview.showModal();
      preview.scrollTop = 0;
      schedule();
    };
    rail.append(card);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.title = project.name;
    dot.setAttribute("aria-label", "Show " + project.name + " first");
    dot.onclick = () => show(i);
    dots.append(dot);
    return card;
  });

  preview.querySelector("button").onclick = () => preview.close();
  preview.onclose = schedule;
  preview.onclick = event => {
    const box = preview.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) preview.close();
  };

  function clearSlide() {
    slide?.cancel();
    slide = null;
    rail.querySelectorAll("[inert]").forEach(copy => copy.remove());
  }

  function show(target, animate = true) {
    clearSlide();
    let shift = wrap(target - index);
    if (shift > count / 2) shift -= count;
    index = wrap(target);
    const style = getComputedStyle(rail);
    const visible = Number(style.getPropertyValue("--n"));
    cards.forEach((card, i) => {
      card.hidden = wrap(i - index) >= visible;
      dots.children[i].setAttribute("aria-pressed", String(i === index));
    });
    for (let i = 0; i < count; i++) rail.append(cards[wrap(index + i)]);

    // Temporarily extend the grid at the outgoing edge for a seamless wrap.
    if (animate && shift && !reduce.matches) {
      const width = cards[index].getBoundingClientRect().width;
      const stride = width + parseFloat(style.columnGap);
      for (let i = 0; i < Math.abs(shift); i++) {
        const position = shift > 0 ? i - shift : visible + i;
        const copy = cards[wrap(index + position)].cloneNode(true);
        copy.hidden = false;
        copy.inert = true;
        copy.setAttribute("aria-hidden", "true");
        Object.assign(copy.style, {
          position: "absolute", left: position * stride + "px", top: "0",
          height: "100%", width: width + "px"
        });
        rail.append(copy);
      }
      slide = rail.animate([
        { transform: "translateX(" + shift * stride + "px)" },
        { transform: "translateX(0)" }
      ], { duration: 560, easing: "cubic-bezier(.25,.75,.24,1)" });
      slide.onfinish = event => {
        if (slide === event.target) clearSlide();
      };
    }
    schedule();
  }

  function label() {
    toggle.title = paused ? "Play carousel" : "Pause carousel";
    toggle.setAttribute("aria-label", toggle.title);
    const path = paused ? "M7 4L20 12 7 20Z" : "M9 5v14M15 5v14";
    toggle.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + path + '"/></svg>';
  }

  toggle.onclick = () => {
    paused = !paused;
    label();
    schedule();
  };
  section.onkeydown = event => {
    if (preview.open || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === "ArrowRight" ? 1 : -1));
    dots.children[index].focus({ preventScroll: true });
  };
  section.onpointerenter = event => {
    hovering = event.pointerType === "mouse";
    schedule();
  };
  section.onpointerleave = () => {
    hovering = false;
    schedule();
  };
  rail.ontouchstart = event => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
    schedule();
  };
  rail.ontouchcancel = () => {
    touch = null;
    schedule();
  };
  rail.ontouchend = event => {
    if (!touch) return;
    const end = event.changedTouches[0];
    const dx = touch.clientX - end.clientX;
    const dy = touch.clientY - end.clientY;
    touch = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy))) show(index + Math.sign(dx));
    else schedule();
  };
  section.onfocusin = schedule;
  section.onfocusout = () => queueMicrotask(schedule);
  document.addEventListener("visibilitychange", schedule);
  for (const query of ["(max-width:899px)", "(max-width:560px)"]) {
    matchMedia(query).onchange = () => show(index, false);
  }
  reduce.onchange = () => {
    paused = reduce.matches;
    clearSlide();
    label();
    schedule();
  };
  label();
  show(0, false);
}
