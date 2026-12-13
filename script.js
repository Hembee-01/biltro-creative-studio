"use strict";

const navigation = document.querySelector(".navigation");
const toggle = navigation.querySelector(".menu-toggle");
const compact = window.matchMedia("(max-width: 56rem)");
const menu = document.querySelector("#menu");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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

