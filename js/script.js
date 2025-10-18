const menu = document.querySelector(".container-title svg");
const nav = document.querySelector(".header nav");

menu.addEventListener("click", () => {
  if (nav.hasAttribute("class")) {
    nav.removeAttribute("class");
  } else {
    nav.setAttribute("class", "active");
  }
});
