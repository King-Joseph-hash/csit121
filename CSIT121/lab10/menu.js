document.addEventListener("DOMContentLoaded", function () {
  var navLinks = document.querySelectorAll("#main-nav a");

  if (!navLinks || navLinks.length === 0) {
    return;
  }

  var currentFile = window.location.pathname.split("/").pop();
  if (!currentFile) {
    currentFile = "index.html";
  }

  for (var i = 0; i < navLinks.length; i++) {
    var linkHref = navLinks[i].getAttribute("href");
    if (linkHref === currentFile) {
      navLinks[i].setAttribute("aria-current", "page");
    } else {
      navLinks[i].removeAttribute("aria-current");
    }
  }
});