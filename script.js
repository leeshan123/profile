"use strict";

// Content and native disclosure controls remain available without JavaScript.
const siteHeader = document.querySelector(".site-header");
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const navItems = [...document.querySelectorAll(".nav a[href^='#']")]
  .map((link) => ({ link, target: document.querySelector(link.getAttribute("href")) }))
  .filter(({ target }) => target);

let scrollFramePending = false;
function updateNavigation() {
  const guide = (siteHeader?.offsetHeight || 0) + window.innerHeight * 0.22;
  let current = null;
  for (const item of navItems) {
    if (item.target.getBoundingClientRect().top <= guide) current = item;
  }
  for (const item of navItems) {
    if (item === current) item.link.setAttribute("aria-current", "location");
    else item.link.removeAttribute("aria-current");
  }
  if (siteHeader) siteHeader.dataset.scrolled = String(window.scrollY > 16);
  scrollFramePending = false;
}
function queueNavigationUpdate() {
  if (scrollFramePending) return;
  scrollFramePending = true;
  window.requestAnimationFrame(updateNavigation);
}
window.addEventListener("scroll", queueNavigationUpdate, { passive: true });
window.addEventListener("resize", queueNavigationUpdate);
updateNavigation();

// Preserve the reader's disclosure state while including every case in print.
let disclosureStates = null;
function prepareForPrint() {
  if (disclosureStates !== null) return;
  disclosureStates = [...document.querySelectorAll("details")]
    .map((element) => ({ element, wasOpen: element.open }));
  disclosureStates.forEach(({ element }) => { element.open = true; });
}
function restoreAfterPrint() {
  if (disclosureStates === null) return;
  disclosureStates.forEach(({ element, wasOpen }) => { element.open = wasOpen; });
  disclosureStates = null;
  queueNavigationUpdate();
}
window.addEventListener("beforeprint", prepareForPrint);
window.addEventListener("afterprint", restoreAfterPrint);
document.querySelectorAll("[data-print]").forEach((button) => {
  button.addEventListener("click", () => {
    prepareForPrint();
    window.print();
  });
});
const printMedia = window.matchMedia("print");
if (typeof printMedia.addEventListener === "function") {
  printMedia.addEventListener("change", (event) => {
    if (event.matches) prepareForPrint();
    else restoreAfterPrint();
  });
}
