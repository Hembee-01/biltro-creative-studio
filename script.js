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


// Add verified https URLs here. Empty entries are omitted from cards and profiles.
const founderLinks = {
  ridwan: { LinkedIn: "", Instagram: "", Behance: "", GitHub: "", Portfolio: "" },
  mubarak: { LinkedIn: "", Instagram: "", Behance: "", GitHub: "", Portfolio: "" },
  uthman: { LinkedIn: "", Instagram: "", Behance: "", GitHub: "", Portfolio: "" }
};

function setupFounders() {
  const icons = {
    LinkedIn: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
    Instagram: '<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.1"/>',
    Behance: '<path d="M2 6h6a3 3 0 0 1 0 6H2m6 0a3 3 0 0 1 0 6H2V6m13 1h5m-6 7h8a4 4 0 1 0-1 3"/>',
    GitHub: '<path d="M9 22v-3c-4 1-4-2-6-2m12 5v-4c0-1-.2-1.5-.7-2 4-.5 6-2 6-6 0-1.4-.5-2.6-1.5-3.5.3-1 .3-2.2 0-3.5-1.6 0-3 .8-4 1.5a13 13 0 0 0-6 0C7.8 3.8 6.5 3 5 3c-.4 1.3-.4 2.5 0 3.5A5 5 0 0 0 3.5 10c0 4 2 5.5 6 6-.5.5-.5 1-.5 2v1"/>',
    Portfolio: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>'
  };
  const dialog = document.querySelector(".founder-profile");
  const content = dialog.querySelector(".profile-content");
  const frames = [{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "scale(1)" }];
  let opener;
  let closing = false;

  document.querySelectorAll(".founder").forEach(card => {
    const id = card.dataset.founder;
    const button = card.querySelector("button");
    const links = card.querySelector(".founder-links");
    for (const [platform, address] of Object.entries(founderLinks[id])) {
      if (!URL.canParse(address) || new URL(address).protocol !== "https:") continue;
      const link = document.createElement("a");
      link.href = address;
      link.setAttribute("aria-label", button.textContent + " on " + platform);
      link.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[platform] + '</svg>';
      links.append(link);
    }

    button.addEventListener("click", () => {
      opener = button;
      const title = document.createElement("h3");
      title.id = "profile-title";
      title.textContent = button.textContent;
      content.dataset.founder = id;
      content.replaceChildren(card.querySelector(".portrait").cloneNode(true), title,
        card.querySelector("p").cloneNode(true), card.querySelector("template").content.cloneNode(true),
        links.cloneNode(true));
      dialog.showModal();
      dialog.scrollTop = 0;
      if (!reducedMotion.matches) dialog.animate(frames, { duration: 210, easing: "ease-out" });
    });
  });

  async function closeProfile() {
    if (closing) return;
    closing = true;
    if (!reducedMotion.matches) {
      await dialog.animate(frames, { duration: 170, direction: "reverse", easing: "ease-in" }).finished;
    }
    dialog.close();
    opener.focus({ preventScroll: true });
    closing = false;
  }

  dialog.querySelector("button").addEventListener("click", closeProfile);
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    closeProfile();
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) closeProfile();
  });
}

setupFounders();
