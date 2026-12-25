/**
 * VIRUS PORTFOLIO — Reusable UI Components (Header, Drawer, Footer, Toast, Copy)
 */
(function () {
  "use strict";

  const ICONS = {
    arrowRight:
      '<svg class="icon-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    arrowLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    arrowUp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m6 11 6-6 6 6"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
  };

  function getBasePath() {
    return document.body.dataset.basePath || "";
  }

  function encodeAssetPath(path) {
    if (!path) return "";
    return path.split("/").map(encodeURIComponent).join("/");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Toast notification */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById("virus-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "virus-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.innerHTML = '<span class="toast__dot" aria-hidden="true"></span><span>' + escapeHtml(message) + "</span>";
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  /* Reliable clipboard copy (works on HTTPS, localhost, and file://) */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        return true;
      }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-9999px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (e) {
      return false;
    }
  }

  /* Navigation & Header */
  function renderHeader() {
    const mount = document.getElementById("site-header-mount");
    if (!mount || !window.VIRUS_DATA) return;

    const base = getBasePath();
    const isHome = document.body.dataset.page === "home";
    const homeHref = isHome ? "#top" : base + "index.html";
    const navItems = [
      { id: "work", label: "Work", href: isHome ? "#work" : base + "index.html#work" },
      { id: "about", label: "About", href: isHome ? "#about" : base + "index.html#about" },
      { id: "experience", label: "Experience", href: isHome ? "#experience" : base + "index.html#experience" },
      { id: "contact", label: "Contact", href: isHome ? "#contact" : base + "index.html#contact" }
    ];
    const contactHref = isHome ? "#contact" : base + "index.html#contact";

    mount.innerHTML =
      '<a href="#main-content" class="skip-link">Skip to main content</a>' +
      '<div class="scroll-progress" aria-hidden="true"><div class="scroll-progress__bar" id="scroll-progress-bar"></div></div>' +
      '<header class="site-header" id="site-header">' +
        '<div class="site-header__inner">' +
          '<a href="' + homeHref + '" class="brand-mark" aria-label="VIRUS \u2014 KARIIM HATEM Home">' +
            'VIRUS<span class="brand-mark__dot" aria-hidden="true"></span>' +
          '</a>' +
          '<nav class="site-nav" aria-label="Primary navigation">' +
            navItems
              .map(function (item) {
                const activeClass = !isHome && item.id === "work" ? " is-active" : "";
                return (
                  '<a href="' + item.href + '" class="site-nav__link' + activeClass + '" data-nav-target="' + item.id + '">' +
                    escapeHtml(item.label) +
                  "</a>"
                );
              })
              .join("") +
          "</nav>" +
          '<div class="site-header__actions">' +
            '<a href="' + contactHref + '" class="btn btn--primary btn--nav">Let\'s Talk</a>' +
            '<button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Open menu">' +
              '<span class="menu-toggle__bars" aria-hidden="true">' +
                '<span class="menu-toggle__bar"></span>' +
                '<span class="menu-toggle__bar"></span>' +
              "</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
      "</header>" +
      '<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">' +
        '<div class="mobile-drawer__close-bar">' +
          '<a href="' + homeHref + '" class="brand-mark" aria-label="VIRUS Home">VIRUS<span class="brand-mark__dot" aria-hidden="true"></span></a>' +
          '<button type="button" class="menu-toggle" id="drawer-close" aria-expanded="true" aria-label="Close menu">' +
            '<span class="menu-toggle__bars" aria-hidden="true">' +
              '<span class="menu-toggle__bar"></span>' +
              '<span class="menu-toggle__bar"></span>' +
            "</span>" +
          "</button>" +
        "</div>" +
        '<nav class="mobile-drawer__nav" aria-label="Mobile navigation">' +
          navItems
            .map(function (item, idx) {
              return (
                '<a href="' + item.href + '" class="mobile-drawer__link" data-drawer-link>' +
                  '<span>' + escapeHtml(item.label) + "</span>" +
                  '<span class="mono">0' + (idx + 1) + "</span>" +
                "</a>"
              );
            })
            .join("") +
        "</nav>" +
        '<div class="mobile-drawer__footer">' +
          '<a href="' + contactHref + '" class="btn btn--primary" data-drawer-link>Let\'s Talk ' + ICONS.arrowRight + "</a>" +
          '<div class="mobile-drawer__meta">' +
            '<a href="' + escapeHtml(window.VIRUS_DATA.contact.emailHref) + '">' + escapeHtml(window.VIRUS_DATA.contact.email) + "</a>" +
            '<a href="' + escapeHtml(window.VIRUS_DATA.contact.phoneHref) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(window.VIRUS_DATA.contact.phoneDisplay) + "</a>" +
          "</div>" +
        "</div>" +
      "</div>";

    const header = document.getElementById("site-header");
    const toggleBtn = document.getElementById("menu-toggle");
    const closeBtn = document.getElementById("drawer-close");
    const drawer = document.getElementById("mobile-drawer");

    function setDrawer(open) {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("drawer-open", open);
      if (open) {
        closeBtn.focus();
      } else {
        toggleBtn.focus();
      }
    }

    toggleBtn.addEventListener("click", function () {
      setDrawer(!drawer.classList.contains("is-open"));
    });

    closeBtn.addEventListener("click", function () {
      setDrawer(false);
    });

    drawer.querySelectorAll("[data-drawer-link]").forEach(function (el) {
      el.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        toggleBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("drawer-open");
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });

    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Footer */
  function renderFooter() {
    const mount = document.getElementById("site-footer-mount");
    if (!mount || !window.VIRUS_DATA) return;

    const base = getBasePath();
    const isHome = document.body.dataset.page === "home";
    const data = window.VIRUS_DATA;
    const year = new Date().getFullYear();

    const navLinks = [
      { label: "Testimonials", href: isHome ? "#testimonials" : base + "index.html#testimonials" },
      { label: "Work", href: isHome ? "#work" : base + "index.html#work" },
      { label: "About", href: isHome ? "#about" : base + "index.html#about" },
      { label: "Experience", href: isHome ? "#experience" : base + "index.html#experience" },
      { label: "Contact", href: isHome ? "#contact" : base + "index.html#contact" }
    ];

    const socialLinks = [
      { label: "Instagram", href: data.contact.instagram.url, ext: true },
      { label: "Facebook", href: data.contact.facebook.url, ext: true },
      { label: "Email", href: data.contact.emailHref, ext: false },
      { label: data.contact.phoneDisplay, href: data.contact.phoneHref, ext: true }
    ];

    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="site-footer__top">' +
            '<div class="site-footer__brand">' +
              '<a href="' + (isHome ? "#top" : base + "index.html") + '" class="site-footer__wordmark">VIRUS<span>.</span></a>' +
              '<p class="site-footer__sub">' + escapeHtml(data.profile.fullName) + " \u2014 " + escapeHtml(data.profile.title) + "</p>" +
            "</div>" +
            '<div>' +
              '<h2 class="site-footer__col-title">Navigation</h2>' +
              '<ul class="site-footer__list">' +
                navLinks.map(function (l) {
                  return '<li><a class="site-footer__link" href="' + l.href + '">' + escapeHtml(l.label) + "</a></li>";
                }).join("") +
              "</ul>" +
            "</div>" +
            '<div>' +
              '<h2 class="site-footer__col-title">Social &amp; Direct</h2>' +
              '<ul class="site-footer__list">' +
                socialLinks.map(function (l) {
                  const attrs = l.ext ? ' target="_blank" rel="noopener noreferrer"' : "";
                  return '<li><a class="site-footer__link" href="' + escapeHtml(l.href) + '"' + attrs + ">" + escapeHtml(l.label) + "</a></li>";
                }).join("") +
              "</ul>" +
            "</div>" +
            '<div class="site-footer__top-action">' +
              '<button type="button" class="back-to-top" id="back-to-top" aria-label="Back to top">' +
                "Back to Top " + ICONS.arrowUp +
              "</button>" +
            "</div>" +
          "</div>" +
          '<div class="site-footer__bottom">' +
            "<span>&copy; " + year + " " + escapeHtml(data.profile.fullName) + " / " + escapeHtml(data.profile.artistName) + "</span>" +
            "<span>" + escapeHtml(data.profile.tagline) + "</span>" +
          "</div>" +
        "</div>" +
      "</footer>";

    const topBtn = document.getElementById("back-to-top");
    if (topBtn) {
      topBtn.addEventListener("click", function () {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      });
    }
  }

  window.VIRUS_UI = {
    ICONS: ICONS,
    escapeHtml: escapeHtml,
    encodeAssetPath: encodeAssetPath,
    getBasePath: getBasePath,
    showToast: showToast,
    copyText: copyText,
    renderHeader: renderHeader,
    renderFooter: renderFooter
  };
})();
