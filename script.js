// close the phone menu after choosing a link or clicking outside it
const mobileMenu = document.getElementById("mobile-menu");
const menuButton = document.querySelector(".menu-btn");
const menuLinks = mobileMenu.querySelectorAll(".nav-link");

function closeMenu() {
  if (mobileMenu.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(mobileMenu).hide();
  }
}

for (let i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", closeMenu);
}

document.addEventListener("click", function (event) {
  if (!mobileMenu.contains(event.target) && !menuButton.contains(event.target)) {
    closeMenu();
  }
});
