(function () {
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("hauptnavigation");
  var modal = document.getElementById("legal-modal");
  var modalTitle = document.getElementById("legal-modal-title");
  var modalBody = document.getElementById("legal-modal-body");
  var lastFocus = null;

  root.classList.add("js");

  function closeNav() {
    if (navToggle) navToggle.checked = false;
  }

  if (nav) {
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeNav();
      closeModal();
    }
  });

  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
    window.setTimeout(function () {
      reveals.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 1200);
  }

  function openModal(id) {
    var section = document.getElementById(id);
    if (!modal || !section || !modalTitle || !modalBody) return false;
    var heading = section.querySelector("h2");
    var box = section.querySelector(".legal-box");
    if (!heading || !box) return false;
    lastFocus = document.activeElement;
    modalTitle.textContent = heading.textContent;
    modalBody.innerHTML = box.innerHTML;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    var closeBtn = modal.querySelector(".legal-modal-close");
    if (closeBtn) closeBtn.focus();
    return true;
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.querySelectorAll('a[href="#impressum"], a[href="#datenschutz"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href").slice(1);
      if (openModal(id)) event.preventDefault();
    });
  });

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target.closest("[data-close-modal]")) closeModal();
    });
  }
})();
