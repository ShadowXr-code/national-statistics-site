// main.js — router for NaijaStats. Hash routes, one per section; every section is a link.
import { VIEWS, drawCharts } from "./views.js";

const view = document.getElementById("view");
const navLinks = Array.from(document.querySelectorAll(".main-nav a"));

function routeFromHash() {
  const hash = window.location.hash || "#/";
  const route = hash.replace(/^#\//, "").replace(/\/$/, "");
  return Object.prototype.hasOwnProperty.call(VIEWS, route) ? route : "";
}

function render() {
  const route = routeFromHash();
  const renderView = VIEWS[route];
  view.innerHTML = renderView();
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  drawCharts(route);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
