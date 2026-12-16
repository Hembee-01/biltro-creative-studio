"use strict";

function setupProcess() {
  const cards = [...document.querySelectorAll(".process .card")];
  const dialog = document.querySelector(".about dialog");
  const dismiss = dialog.querySelector("header button");
  const back = dialog.querySelector(".stage-back");
  const next = dialog.querySelector(".stage-next");
  const detail = dialog.querySelector(".stage-detail");
  let current = 0;
  let opener;

  function show(index) {
    if (dialog.classList.contains("closing")) return;
    current = index;
    const card = cards[index];
    const following = cards[index + 1];
    dialog.querySelector(".stage-count").textContent =
      "HOW WE WORK / " + card.querySelector(".num").textContent + " OF 05";
    detail.querySelector("h3").textContent = card.querySelector("b").textContent;
    detail.querySelector(".stage-what").textContent = card.dataset.what;
    detail.querySelector(".stage-why").textContent = card.dataset.why;
    next.textContent = following ? following.querySelector("b").textContent + " →" : "Done ✓";
    back.disabled = index === 0;
    cards.forEach(item => item.setAttribute("aria-expanded", String(item === card)));
    dialog.scrollTop = 0;
    if (!dialog.open) {
      dialog.showModal();
    } else {
      dismiss.focus();
      if (!reducedMotion.matches) {
        detail.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], 220);
      }
    }
  }

  async function hide() {
    if (dialog.classList.contains("closing")) return;
    dialog.classList.add("closing");
    await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished));
    dialog.close();
    dialog.classList.remove("closing");
    cards[current].setAttribute("aria-expanded", "false");
    opener.focus({ preventScroll: true });
  }

  cards.forEach((card, index) => card.addEventListener("click", () => {
    opener = card;
    show(index);
  }));
  next.addEventListener("click", () => current === cards.length - 1 ? hide() : show(current + 1));
  back.addEventListener("click", () => show(current - 1));
  dismiss.addEventListener("click", hide);
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    hide();
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) hide();
  });
}

const navigation = document.querySelector(".navigation");
const toggle = navigation.querySelector(".menu-toggle");
const compact = window.matchMedia("(max-width: 56rem)");
const menu = document.querySelector("#menu");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
setupProcess();

function setMenuOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.inert = compact.matches && !open;
}

function syncNavigation() {
  toggle.hidden = !compact.matches;
  setMenuOpen(false);
}

toggle.addEventListener("click", () => {
  setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
});

navigation.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    toggle.focus();
  }
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

document.addEventListener("click", (event) => {
  if (!navigation.contains(event.target)) setMenuOpen(false);
});

compact.addEventListener("change", syncNavigation);
syncNavigation();

navigation.addEventListener("focusout", (event) => {
  if (event.relatedTarget && !navigation.contains(event.relatedTarget)) setMenuOpen(false);
});

function syncCurrentLink() {
  const target = location.hash || "#home";
  navigation.querySelectorAll(".menu a").forEach((link) => {
    if (link.hash === target) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("hashchange", syncCurrentLink);
syncCurrentLink();

const projectList = document.querySelector(".project-list");
const projects = projectList.querySelectorAll(".project");

if (projects.length > 1) {
  let current = 0;
  const controls = document.createElement("div");
  controls.className = "project-controls";

  function showProject(index) {
    current = (index + projects.length) % projects.length;
    projects.forEach((project, i) => {
      project.hidden = i !== current;
    });
  }

  for (const [label, step] of [["Previous project", -1], ["Next project", 1]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button";
    button.textContent = label;
    button.addEventListener("click", () => showProject(current + step));
    controls.append(button);
  }

  showProject(0);
  projectList.after(controls);
}

const inquiry = document.querySelector(".inquiry");
const inquiryStatus = document.querySelector("#inquiry-status");
const projectMessage = inquiry.elements.namedItem("project");

projectMessage.addEventListener("input", () => {
  const blank = projectMessage.value.length > 0 && !projectMessage.value.trim();
  projectMessage.setCustomValidity(blank ? "Please describe your project." : "");
});

inquiry.addEventListener("submit", (event) => {
  event.preventDefault();
  inquiryStatus.textContent = "Message not sent. Online inquiries are unavailable.";
});

document.querySelector("#copyright-year").textContent = new Date().getFullYear();

document.querySelector(".back-to-top").addEventListener("click", (event) => {
  event.preventDefault();
  history.replaceState(null, "", "#home");
  syncCurrentLink();
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
  document.querySelector(".brand").focus({ preventScroll: true });
});

