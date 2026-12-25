/**
 * VIRUS PORTFOLIO — Lightweight Motion System
 * Scroll progress, IntersectionObserver reveals, active nav highlight,
 * and subtle hero portrait/wordmark parallax (respects prefers-reduced-motion).
 */
(function () {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;

    let ticking = false;
    function update() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  function initReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );

    targets.forEach(function (el) {
      if (!el.classList.contains("is-visible")) {
        observer.observe(el);
      }
    });
  }

  function initActiveNav() {
    if (document.body.dataset.page !== "home") return;
    const links = Array.from(document.querySelectorAll(".site-nav__link[data-nav-target]"));
    const sections = links
      .map(function (link) {
        return document.getElementById(link.dataset.navTarget);
      })
      .filter(Boolean);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach(function (l) {
              l.classList.toggle("is-active", l.dataset.navTarget === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  function initHeroParallax() {
    if (reducedMotion.matches) return;
    const portrait = document.getElementById("hero-portrait-frame");
    const wordmark = document.getElementById("hero-wordmark");
    if (!portrait && !wordmark) return;

    let ticking = false;
    function update() {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        if (portrait) {
          portrait.style.transform = "translate3d(0, " + (y * 0.12).toFixed(1) + "px, 0)";
        }
        if (wordmark) {
          wordmark.style.transform = "translate3d(0, " + (y * 0.18).toFixed(1) + "px, 0)";
        }
      }
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  function initPageTransitions() {
    document.documentElement.classList.remove("page-entering");
    window.addEventListener("pageshow", function () {
      document.documentElement.classList.remove("page-entering");
    });

    if (reducedMotion.matches) return;

    document.addEventListener("click", function (e) {
      const link = e.target.closest("a[href]");
      if (!link) return;
      if (link.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (/^https?:\/\//i.test(href) && !href.startsWith(window.location.origin)) return;

      e.preventDefault();
      document.documentElement.classList.add("page-entering");
      window.setTimeout(function () {
        window.location.href = href;
      }, 210);
    });
  }

  function initMotion() {
    initScrollProgress();
    initReveals();
    initActiveNav();
    initHeroParallax();
    initPageTransitions();
  }

  window.VIRUS_MOTION = {
    init: initMotion,
    refreshReveals: initReveals
  };
})();
