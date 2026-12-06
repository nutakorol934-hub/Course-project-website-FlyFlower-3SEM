"use strict";

var header = document.querySelector(".header");
var burger = header.querySelector(".header__burger");

function setMenu(open) {
  header.classList.toggle("header--open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}

burger.onclick = function () {
  return setMenu(burger.getAttribute("aria-expanded") !== "true");
};

document.addEventListener("click", function (event) {
  if (!header.contains(event.target) || event.target.closest(".header__nav a")) {
    setMenu(false);
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && header.classList.contains("header--open")) {
    setMenu(false);
    burger.focus();
  }
});
matchMedia("(max-width: 767px)").addEventListener("change", function () {
  return setMenu(false);
});