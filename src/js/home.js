/**
 * VIRUS PORTFOLIO — Homepage Renderer
 * Renders Testimonials, Selected Work, About Me, Experience, Expertise, and Contact
 * directly from centralized `window.VIRUS_DATA`.
 */
(function () {
  "use strict";

  const { ICONS, escapeHtml, encodeAssetPath, showToast, copyText } = window.VIRUS_UI;
  const { extractYouTubeInfo, getThumbnailUrl } = window.VIRUS_YT;
  const data = window.VIRUS_DATA;

  function renderLogoBadge(logoPath, logoAlt, logoStyle, small) {
    if (!logoPath) return "";
    const styleClass = "client-logo--" + (logoStyle || "dark-square");
    const sizeClass = small ? " client-logo--sm" : "";
    return (
      '<span class="client-logo ' + styleClass + sizeClass + '">' +
        '<img src="' + encodeAssetPath(logoPath) + '" alt="' + escapeHtml(logoAlt || "") + '" loading="lazy" decoding="async">' +
      "</span>"
    );
  }

  /* Section 02 — Testimonials (All 4 client cards visible directly on homepage) */
  function renderTestimonials() {
    const container = document.getElementById("testimonials-grid");
    if (!container || !data.testimonials) return;

    const items = data.testimonials.items || [];

    container.innerHTML = items
      .map(function (client, idx) {
        const isConfirmed = Boolean(client.approved);
        const arSpan = client.nameAr
          ? ' <span class="ar-name" lang="ar" dir="rtl">' + escapeHtml(client.nameAr) + "</span>"
          : "";
        const statusText = client.statusLabel || "Confirmed Client Feedback";

        return (
          '<article class="testimonial-card' + (isConfirmed ? " testimonial-card--confirmed" : "") + ' reveal" style="--reveal-delay:' + (idx * 70) + 'ms;">' +
            '<div class="testimonial-card__head">' +
              '<div class="testimonial-card__identity">' +
                renderLogoBadge(client.logo, client.logoAlt, client.logoStyle, false) +
                '<div>' +
                  '<h3 class="testimonial-card__name">' + escapeHtml(client.name) + arSpan + "</h3>" +
                  '<span class="testimonial-card__status' + (isConfirmed ? " testimonial-card__status--confirmed" : "") + '">' +
                    escapeHtml(statusText) +
                  "</span>" +
                "</div>" +
              "</div>" +
              '<span class="testimonial-card__mark" aria-hidden="true">&ldquo;</span>' +
            "</div>" +
            '<blockquote class="testimonial-card__quote">&ldquo;' + escapeHtml(client.quote) + '&rdquo;</blockquote>' +
            '<div class="testimonial-card__footer">' +
              '<span class="testimonial-card__index">0' + (idx + 1) + " / 0" + items.length + "</span>" +
              (client.projectSlug
                ? '<a href="projects/' + escapeHtml(client.projectSlug) + '.html" class="testimonial-card__link">View Project ' + ICONS.arrowUpRight + "</a>"
                : "") +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderCardMedia(project) {
    if (project.thumbnail) {
      return (
        '<img class="project-card__img" src="' + encodeAssetPath(project.thumbnail) + '" alt="' + escapeHtml(project.title) + ' project preview" loading="lazy" decoding="async">' +
        '<span class="project-card__scrim" aria-hidden="true"></span>'
      );
    }

    const parsedVideos = (project.videos || []).map(function (v) {
      return { info: extractYouTubeInfo(v.url), aspect: v.aspect, title: v.title };
    }).filter(function (item) {
      return Boolean(item.info);
    });

    if (parsedVideos.length > 1) {
      const gridCountClass = parsedVideos.length === 2 ? "project-card__thumb-grid--2" : "project-card__thumb-grid--4";
      const cells = parsedVideos.slice(0, 4).map(function (item, i) {
        const thumbSrc = getThumbnailUrl(item.info.id, "maxresdefault");
        const fallbackSrc = getThumbnailUrl(item.info.id, "hqdefault");
        return (
          '<span class="project-card__thumb-cell">' +
            '<img class="project-card__img" src="' + escapeHtml(thumbSrc) + '" data-fallback="' + escapeHtml(fallbackSrc) + '" alt="' + escapeHtml(item.title || project.title) + ' preview ' + (i + 1) + '" loading="lazy" decoding="async">' +
            '<span class="project-card__thumb-num">0' + (i + 1) + "</span>" +
          "</span>"
        );
      }).join("");

      return (
        '<div class="project-card__thumb-grid ' + gridCountClass + '">' + cells + "</div>" +
        '<span class="project-card__scrim" aria-hidden="true"></span>'
      );
    }

    if (parsedVideos.length === 1) {
      const single = parsedVideos[0];
      const thumbSrc = getThumbnailUrl(single.info.id, "maxresdefault");
      const fallbackSrc = getThumbnailUrl(single.info.id, "hqdefault");
      return (
        '<img class="project-card__img" src="' + escapeHtml(thumbSrc) + '" data-fallback="' + escapeHtml(fallbackSrc) + '" alt="' + escapeHtml(project.title) + ' YouTube thumbnail preview" loading="lazy" decoding="async">' +
        '<span class="project-card__scrim" aria-hidden="true"></span>'
      );
    }

    return '<div class="artwork"><span class="display-font" style="font-size:3rem;color:rgba(242,242,242,0.12);">' + escapeHtml(project.title) + "</span></div>";
  }

  function renderWork() {
    const container = document.getElementById("work-grid");
    if (!container) return;

    container.innerHTML = data.projects
      .map(function (project, idx) {
        const layoutClass =
          project.cardLayout === "wide"
            ? "project-card--wide"
            : project.cardLayout === "tall"
            ? "project-card--tall"
            : project.cardLayout === "wide-split"
            ? "project-card--wide-split"
            : project.cardLayout === "feature-split"
            ? "project-card--feature-split"
            : "project-card--standard";

        const videos = project.videos || [];
        const liveCount = videos.filter(function (v) { return Boolean(extractYouTubeInfo(v.url)); }).length;
        const countLabel = liveCount + (liveCount === 1 ? " VIDEO" : " VIDEOS");
        const formatDetail =
          project.slug === "classdojo"
            ? countLabel + " \u00b7 3 Long-Form, 1 Reel"
            : project.slug === "yorik"
            ? countLabel + " \u00b7 Vertical Shorts"
            : countLabel;

        const arTitle = project.titleAr ? ' <span class="ar-name" lang="ar" dir="rtl" style="font-size:0.65em;">' + escapeHtml(project.titleAr) + "</span>" : "";
        const logoBadge = project.logo
          ? '<span class="project-card__logo-badge">' + renderLogoBadge(project.logo, project.logoAlt, project.logoStyle, true) + "</span>"
          : "";

        return (
          '<a href="projects/' + escapeHtml(project.slug) + '.html" class="project-card ' + layoutClass + ' reveal" style="--reveal-delay:' + (idx * 65) + 'ms">' +
            '<div class="project-card__media">' +
              renderCardMedia(project) +
              '<span class="project-card__index">' + escapeHtml(project.index) + " / 0" + data.projects.length + "</span>" +
              '<span class="project-card__status project-card__status--live">' +
                '<span class="project-card__status-dot" aria-hidden="true"></span>' +
                escapeHtml(countLabel) +
              "</span>" +
              logoBadge +
            "</div>" +
            '<div class="project-card__body">' +
              '<div>' +
                '<div class="project-card__top-meta">' +
                  "<span>" + escapeHtml(project.typeLabel) + "</span>" +
                  '<span class="sep" aria-hidden="true">/</span>' +
                  "<span>" + escapeHtml(project.category) + "</span>" +
                "</div>" +
                '<div class="project-card__title-wrap">' +
                  '<h3 class="project-card__title">' + escapeHtml(project.title) + "</h3>" +
                  arTitle +
                "</div>" +
                '<p class="project-card__desc" style="margin-top:0.75rem;">' + escapeHtml(project.shortDescription) + "</p>" +
              "</div>" +
              '<div class="project-card__footer">' +
                '<span class="mono" style="font-size:0.68rem;letter-spacing:0.14em;color:var(--text-muted);text-transform:uppercase;">' +
                  escapeHtml(formatDetail) +
                "</span>" +
                '<span class="project-card__cta">View Project ' + ICONS.arrowUpRight + "</span>" +
              "</div>" +
            "</div>" +
          "</a>"
        );
      })
      .join("");

    container.querySelectorAll("img[data-fallback]").forEach(function (img) {
      function swapFallback() {
        if (!img.dataset.fallbackUsed) {
          img.dataset.fallbackUsed = "1";
          img.src = img.dataset.fallback;
        }
      }
      img.addEventListener("error", swapFallback);
      img.addEventListener("load", function () {
        if (img.naturalWidth > 0 && img.naturalWidth <= 120) {
          swapFallback();
        }
      });
    });
  }

  function renderAbout() {
    const markersEl = document.getElementById("about-markers");
    const copyEl = document.getElementById("about-copy");
    if (markersEl) {
      markersEl.innerHTML = data.about.markers
        .map(function (m) {
          return (
            '<div class="about-marker">' +
              '<span class="about-marker__label">' + escapeHtml(m.label) + "</span>" +
              '<span class="about-marker__value">' + escapeHtml(m.value) + "</span>" +
            "</div>"
          );
        })
        .join("");
    }
    if (copyEl) {
      copyEl.innerHTML = data.about.paragraphs
        .map(function (p) {
          return "<p>" + escapeHtml(p) + "</p>";
        })
        .join("");
    }
  }

  function renderExperience() {
    const timelineEl = document.getElementById("experience-timeline");
    const respEl = document.getElementById("experience-responsibilities");
    if (timelineEl) {
      timelineEl.innerHTML = data.experience.stages
        .map(function (st, idx) {
          const isLast = idx === data.experience.stages.length - 1;
          return (
            '<div class="timeline-stage' + (isLast ? " timeline-stage--current" : "") + '">' +
              '<span class="timeline-stage__node" aria-hidden="true"></span>' +
              '<span class="timeline-stage__step">Stage ' + escapeHtml(st.step) + "</span>" +
              '<h3 class="timeline-stage__role">' + escapeHtml(st.role) + "</h3>" +
              '<p class="timeline-stage__summary">' + escapeHtml(st.summary) + "</p>" +
            "</div>"
          );
        })
        .join("");
    }
    if (respEl) {
      respEl.innerHTML = data.experience.responsibilities
        .map(function (r) {
          return (
            '<li class="resp-item">' +
              '<span class="resp-item__bullet" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(r) + "</span>" +
            "</li>"
          );
        })
        .join("");
    }
  }

  function renderExpertise() {
    const primaryEl = document.getElementById("skills-primary");
    const additionalEl = document.getElementById("skills-list");

    if (primaryEl && data.expertise.primary) {
      primaryEl.innerHTML = data.expertise.primary
        .map(function (skill, idx) {
          return (
            '<article class="skill-primary-card reveal" style="--reveal-delay:' + (idx * 65) + 'ms">' +
              '<span class="skill-primary-card__index">' + escapeHtml(skill.index) + "</span>" +
              '<h3 class="skill-primary-card__title">' + escapeHtml(skill.title) + "</h3>" +
              '<p class="skill-primary-card__note">' + escapeHtml(skill.note) + "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    if (additionalEl && data.expertise.additional) {
      additionalEl.innerHTML = data.expertise.additional
        .map(function (skill, idx) {
          return (
            '<li class="skill-row reveal" style="--reveal-delay:' + (idx * 45) + 'ms">' +
              '<span class="skill-row__index">' + escapeHtml(skill.index) + "</span>" +
              '<h3 class="skill-row__title">' + escapeHtml(skill.title) + "</h3>" +
              '<p class="skill-row__note">' + escapeHtml(skill.note) + "</p>" +
            "</li>"
          );
        })
        .join("");
    }
  }

  function renderContact() {
    const listEl = document.getElementById("contact-list");
    if (!listEl) return;
    const c = data.contact;

    listEl.innerHTML =
      '<a href="' + escapeHtml(c.emailHref) + '" class="contact-row">' +
        '<span class="contact-row__info">' +
          '<span class="contact-row__label">Email</span>' +
          '<span class="contact-row__value">' + escapeHtml(c.email) + "</span>" +
        "</span>" +
        '<span class="contact-row__action">Send Email ' + ICONS.arrowUpRight + "</span>" +
      "</a>" +
      '<a href="' + escapeHtml(c.phoneHref) + '" target="_blank" rel="noopener noreferrer" class="contact-row">' +
        '<span class="contact-row__info">' +
          '<span class="contact-row__label">Phone</span>' +
          '<span class="contact-row__value">' + escapeHtml(c.phoneDisplay) + "</span>" +
        "</span>" +
        '<span class="contact-row__action">WhatsApp ' + ICONS.arrowUpRight + "</span>" +
      "</a>" +
      '<a href="' + escapeHtml(c.instagram.url) + '" target="_blank" rel="noopener noreferrer" class="contact-row">' +
        '<span class="contact-row__info">' +
          '<span class="contact-row__label">Instagram</span>' +
          '<span class="contact-row__value">' + escapeHtml(c.instagram.handle) + "</span>" +
        "</span>" +
        '<span class="contact-row__action">Open Profile ' + ICONS.arrowUpRight + "</span>" +
      "</a>" +
      '<a href="' + escapeHtml(c.facebook.url) + '" target="_blank" rel="noopener noreferrer" class="contact-row">' +
        '<span class="contact-row__info">' +
          '<span class="contact-row__label">Facebook</span>' +
          '<span class="contact-row__value">' + escapeHtml(c.facebook.handle) + "</span>" +
        "</span>" +
        '<span class="contact-row__action">Open Profile ' + ICONS.arrowUpRight + "</span>" +
      "</a>" +
      '<button type="button" class="contact-row" id="discord-copy-btn" aria-label="Copy Discord username ' + escapeHtml(c.discord.username) + '">' +
        '<span class="contact-row__info">' +
          '<span class="contact-row__label">Discord</span>' +
          '<span class="contact-row__value">' + escapeHtml(c.discord.username) + "</span>" +
        "</span>" +
        '<span class="contact-row__action" id="discord-copy-status">Copy Handle ' + ICONS.copy + "</span>" +
      "</button>";

    const discordBtn = document.getElementById("discord-copy-btn");
    const statusEl = document.getElementById("discord-copy-status");
    let resetTimer = null;

    if (discordBtn) {
      discordBtn.addEventListener("click", function () {
        copyText(c.discord.username).then(function (ok) {
          if (ok) {
            discordBtn.classList.add("is-copied");
            statusEl.innerHTML = "Copied " + ICONS.check;
            showToast("Discord copied: " + c.discord.username);
            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(function () {
              discordBtn.classList.remove("is-copied");
              statusEl.innerHTML = "Copy Handle " + ICONS.copy;
            }, 2400);
          } else {
            showToast("Select & copy: " + c.discord.username);
          }
        });
      });
    }
  }

  function initHome() {
    window.VIRUS_UI.renderHeader();
    renderTestimonials();
    renderWork();
    renderAbout();
    renderExperience();
    renderExpertise();
    renderContact();
    window.VIRUS_UI.renderFooter();
    window.VIRUS_MOTION.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHome);
  } else {
    initHome();
  }
})();
