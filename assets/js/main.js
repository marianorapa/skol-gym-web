(function () {
  "use strict";
  var G = window.GYM || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function wa(msg) {
    return "https://wa.me/" + encodeURIComponent(G.whatsapp || "") + "?text=" + encodeURIComponent(msg || G.whatsappMsg || "");
  }

  /* Textos simples: <span data-g="name"> */
  $$("[data-g]").forEach(function (el) {
    var k = el.getAttribute("data-g");
    if (G[k]) el.textContent = G[k];
  });

  /* Links de WhatsApp, Instagram y email */
  $$("[data-wa]").forEach(function (a) {
    a.href = wa(a.getAttribute("data-msg"));
    a.target = "_blank"; a.rel = "noopener";
  });
  $$("[data-ig]").forEach(function (a) { a.href = "https://instagram.com/" + encodeURIComponent(G.instagram || ""); });
  $$("[data-mail]").forEach(function (a) {
    if (G.email) a.href = "mailto:" + G.email; else a.remove();
  });

  /* Logo: si el archivo no carga, se oculta y queda solo el texto */
  var logo = $(".brand__logo");
  if (logo) logo.addEventListener("error", function () { logo.style.display = "none"; });

  /* Planes */
  var plans = $("#plans");
  if (plans && G.plans) {
    plans.innerHTML = G.plans.map(function (p) {
      var li = (p.features || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
      var msg = "Hola! Quiero info del plan " + p.name + ".";
      var numeric = /^[\d.,]+$/.test(String(p.price));
      var priceHtml = numeric
        ? '<p class="plan__price"><sup>$</sup>' + esc(p.price) + (p.period ? "<small>" + esc(p.period) + "</small>" : "") + "</p>"
        : '<p class="plan__price plan__price--text">' + esc(p.price) + "</p>";
      return '<article class="plan rv' + (p.featured ? " plan--featured" : "") + '">' +
        (p.featured && G.plans.length > 1 ? '<span class="plan__tag">Más elegido</span>' : "") +
        "<h3>" + esc(p.name) + "</h3>" +
        priceHtml +
        '<p class="plan__desc">' + esc(p.desc) + "</p>" +
        "<ul>" + li + "</ul>" +
        '<a class="btn' + (p.featured ? "" : " btn--ghost") + '" target="_blank" rel="noopener" href="' + wa(msg) + '">' + esc(p.cta || "Quiero este plan") + "</a>" +
        "</article>";
    }).join("");
  }
  if (plans && G.plans && G.plans.length === 1) plans.classList.add("plans--single");
  var pn = $("#plans-note"); if (pn) pn.textContent = G.plansNote || "";

  /* Horarios */
  var hours = $("#hours");
  if (hours && G.hours) {
    hours.innerHTML = G.hours.map(function (h) {
      return "<li><span>" + esc(h.days) + "</span><span>" + esc(h.time) + "</span></li>";
    }).join("");
  }

  /* Mapa (embed sin API key) */
  var map = $("#map");
  if (map && G.mapsQuery) {
    map.src = "https://www.google.com/maps?q=" + encodeURIComponent(G.mapsQuery) + "&output=embed";
  }

  /* Datos estructurados para Google (negocio local) */
  try {
    var ld = {
      "@context": "https://schema.org",
      "@type": "ExerciseGym",
      name: G.name,
      url: G.url,
      image: (G.url || "") + "/assets/img/og.jpg",
      email: G.email,
      address: { "@type": "PostalAddress", streetAddress: G.address, addressCountry: "AR" },
      sameAs: G.instagram ? ["https://instagram.com/" + G.instagram] : []
    };
    var s = document.createElement("script");
    s.type = "application/ld+json"; s.text = JSON.stringify(ld);
    document.head.appendChild(s);
  } catch (e) { /* no crítico */ }

  /* Año del footer */
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* Header: fondo al scrollear */
  var nav = $("#nav");
  function onScroll() { nav.classList.toggle("scrolled", window.scrollY > 30); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  /* Menú mobile */
  var burger = $("#burger"), menu = $("#menu");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    nav.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  burger.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* Animación de entrada al hacer scroll */
  var items = $$(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
