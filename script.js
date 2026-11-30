/* Rodrigo Barrera · Portafolio */
(function () {
  "use strict";

  /* Año del pie de página */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Correo armado en el navegador para dificultar la recolección automática */
  document.querySelectorAll(".js-email").forEach(function (a) {
    var addr = a.getAttribute("data-u") + "@" + a.getAttribute("data-d");
    a.href = "mailto:" + addr;
    a.textContent = addr;
  });

  /* Copiar correo al portapapeles */
  var copyBtn = document.querySelector(".js-copy");
  var emailLink = document.querySelector(".js-email");
  var copyStatus = document.querySelector(".copy-status");
  if (copyBtn && emailLink && navigator.clipboard && window.isSecureContext) {
    copyBtn.hidden = false;
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText(emailLink.textContent).then(function () {
        copyBtn.textContent = "Copiado";
        copyStatus.textContent = "Correo copiado al portapapeles";
        setTimeout(function () { copyBtn.textContent = "Copiar"; copyStatus.textContent = ""; }, 2500);
      });
    });
  }

  /* Menú móvil */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu-movil");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menu.hidden = !open;
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
    });
  }

  /* Sección activa en la navegación */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
  var targets = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && targets.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = "#" + entry.target.id;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === id;
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach(function (t) { spy.observe(t); });
  }
})();
