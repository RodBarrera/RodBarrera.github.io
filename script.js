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

  /* Formulario de contacto */
  var form = document.getElementById("form-contacto");
  if (form) {
    var status = document.getElementById("form-status");
    var ts = document.getElementById("f-ts");
    var boton = form.querySelector("button[type=submit]");
    if (ts) ts.value = String(Date.now());

    var setStatus = function (texto, tipo) {
      status.textContent = texto;
      status.className = "form__status" + (tipo ? " is-" + tipo : "");
    };

    // Mensaje al volver de un envío sin JavaScript
    var params = new URLSearchParams(window.location.search);
    if (params.get("enviado") === "1") setStatus("Mensaje enviado. Te responderé a la brevedad.", "ok");
    if (params.get("error") === "1") setStatus("No se pudo enviar el mensaje. Revisa los datos e intenta de nuevo.", "error");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var campos = form.querySelectorAll("input[required], textarea[required]");
      var primero = null;
      campos.forEach(function (c) {
        var ok = c.checkValidity();
        c.setAttribute("aria-invalid", ok ? "false" : "true");
        if (!ok && !primero) primero = c;
      });
      if (primero) {
        setStatus("Completa tu nombre, un correo válido y un mensaje de al menos 10 caracteres.", "error");
        primero.focus();
        return;
      }
      var datos = new URLSearchParams(new FormData(form));
      if (!datos.get("cf-turnstile-response")) {
        setStatus("Espera a que se complete la verificación de seguridad.", "error");
        return;
      }

      boton.disabled = true;
      var textoBoton = boton.textContent;
      boton.textContent = "Enviando…";
      setStatus("", "");

      fetch(form.action, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: datos
      })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            if (ts) ts.value = String(Date.now());
            setStatus(res.mensaje || "Mensaje enviado.", "ok");
          } else {
            setStatus(res.mensaje || "No se pudo enviar el mensaje. Intenta de nuevo.", "error");
          }
        })
        .catch(function () {
          setStatus("No se pudo conectar. Escríbeme directamente a mi correo.", "error");
        })
        .then(function () {
          if (window.turnstile) { try { window.turnstile.reset(); } catch (err) {} }
          boton.disabled = false;
          boton.textContent = textoBoton;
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
