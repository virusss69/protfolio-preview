/**
 * VIRUS PORTFOLIO — Reusable Project Detail Page Renderer
 * Supports landscape (16:9), vertical (9:16), and mixed-orientation galleries (ClassDojo),
 * client logos, Arabic titles, confirmed feedback callout, and The Elements 8-node wheel.
 */
(function () {
  "use strict";

  const { ICONS, escapeHtml, encodeAssetPath, getBasePath } = window.VIRUS_UI;
  const { extractYouTubeInfo, createVideoCard } = window.VIRUS_YT;
  const data = window.VIRUS_DATA;

  function renderElementsInteractive(project) {
    if (!project.elements || !project.elements.length) return "";
    return (
      '<section class="elements-section" aria-labelledby="elements-system-heading">' +
        '<div class="container">' +
          '<div class="gallery-header">' +
            '<div>' +
              '<span class="eyebrow">Conceptual Framework</span>' +
              '<h2 id="elements-system-heading" class="gallery-header__title" style="margin-top:0.75rem;">Eight Interconnected Elements</h2>' +
            "</div>" +
            '<span class="gallery-header__count">Select an element to explore</span>' +
          "</div>" +
          '<div class="elements-layout">' +
            '<div class="elements-wheel" id="elements-wheel" role="group" aria-label="Interactive eight-element diagram"></div>' +
            '<div class="elements-list-panel">' +
              '<div class="elements-detail" id="elements-detail" aria-live="polite"></div>' +
              '<div class="elements-pills" id="elements-pills"></div>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function wireElementsInteractive(project) {
    if (!project.elements || !project.elements.length) return;
    const wheel = document.getElementById("elements-wheel");
    const detail = document.getElementById("elements-detail");
    const pills = document.getElementById("elements-pills");
    if (!wheel || !detail || !pills) return;

    const items = project.elements;
    const size = 500;
    const cx = size / 2;
    const cy = size / 2;
    const r = 178;

    const coords = items.map(function (el, i) {
      const angle = ((i * 360) / items.length - 90) * (Math.PI / 180);
      return {
        id: el.id,
        name: el.name,
        note: el.note,
        index: i,
        x: cx + r * Math.cos(angle),
        y: cy + r * Math.sin(angle),
        leftPct: ((cx + r * Math.cos(angle)) / size) * 100,
        topPct: ((cy + r * Math.sin(angle)) / size) * 100
      };
    });

    let linesMarkup = "";
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        linesMarkup +=
          '<line class="elements-wheel__line" data-a="' + i + '" data-b="' + j +
          '" x1="' + coords[i].x.toFixed(1) + '" y1="' + coords[i].y.toFixed(1) +
          '" x2="' + coords[j].x.toFixed(1) + '" y2="' + coords[j].y.toFixed(1) + '" />';
      }
    }

    wheel.innerHTML =
      '<svg class="elements-wheel__svg" viewBox="0 0 ' + size + " " + size + '" aria-hidden="true">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="rgba(242,242,242,0.08)" stroke-dasharray="3 6" />' +
        linesMarkup +
      "</svg>" +
      coords
        .map(function (c) {
          return (
            '<button type="button" class="elements-node-btn" data-el-index="' + c.index +
            '" style="left:' + c.leftPct.toFixed(2) + "%;top:" + c.topPct.toFixed(2) + '%;">' +
              escapeHtml(c.name) +
            "</button>"
          );
        })
        .join("");

    pills.innerHTML = coords
      .map(function (c) {
        return (
          '<button type="button" class="elements-pill" data-el-index="' + c.index + '">' +
            '<span class="idx">0' + (c.index + 1) + "</span>" +
            "<span>" + escapeHtml(c.name) + "</span>" +
          "</button>"
        );
      })
      .join("");

    function selectElement(activeIdx) {
      const item = items[activeIdx];
      detail.innerHTML =
        '<span class="elements-detail__kicker">Element 0' + (activeIdx + 1) + " / 0" + items.length + "</span>" +
        '<h3 class="elements-detail__title">' + escapeHtml(item.name) + "</h3>" +
        '<p class="elements-detail__note">' + escapeHtml(item.note) + "</p>";

      wheel.querySelectorAll(".elements-wheel__line").forEach(function (line) {
        const connected = Number(line.dataset.a) === activeIdx || Number(line.dataset.b) === activeIdx;
        line.classList.toggle("is-active", connected);
        line.classList.toggle("is-dim", !connected);
      });

      document.querySelectorAll("[data-el-index]").forEach(function (btn) {
        const isCurrent = Number(btn.dataset.elIndex) === activeIdx;
        btn.classList.toggle("is-active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });
    }

    document.querySelectorAll("[data-el-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectElement(Number(btn.dataset.elIndex));
      });
    });

    selectElement(0);
  }

  function renderProject() {
    const slug = document.body.dataset.projectSlug;
    const mount = document.getElementById("project-main");
    if (!slug || !mount || !data) return;

    const idx = data.projects.findIndex(function (p) { return p.slug === slug; });
    if (idx === -1) {
      mount.innerHTML = '<div class="container section"><h1 class="display-font">Project Not Found</h1></div>';
      return;
    }

    const base = getBasePath();
    const project = data.projects[idx];
    const totalProjects = data.projects.length;
    const prevProject = data.projects[(idx - 1 + totalProjects) % totalProjects];
    const nextProject = data.projects[(idx + 1) % totalProjects];

    const videos = project.videos || [];
    const landscapeVideos = videos.filter(function (v) { return v.aspect !== "vertical"; });
    const verticalVideos = videos.filter(function (v) { return v.aspect === "vertical"; });
    const isMixed = landscapeVideos.length > 0 && verticalVideos.length > 0;
    const liveCount = videos.filter(function (v) { return Boolean(extractYouTubeInfo(v.url)); }).length;

    const formatSummary = isMixed
      ? landscapeVideos.length + " Long-Form (16:9) &middot; " + verticalVideos.length + " Reel (9:16)"
      : project.aspect === "vertical"
      ? "Vertical / 9:16 YouTube Shorts"
      : "Widescreen / 16:9 YouTube";

    const roleMarkup =
      project.role && project.role.length
        ? '<div class="meta-tags">' +
            project.role.map(function (r) { return '<span class="meta-tag">' + escapeHtml(r) + "</span>"; }).join("") +
          "</div>"
        : '<p class="meta-block__value meta-block__value--muted">Confirmed deliverables only</p>';

    const skillsMarkup =
      project.skills && project.skills.length
        ? '<div class="meta-tags">' +
            project.skills.map(function (s) { return '<span class="meta-tag">' + escapeHtml(s) + "</span>"; }).join("") +
          "</div>"
        : null;

    const logoHtml = project.logo
      ? '<span class="project-hero__logo-wrap project-hero__logo--' + escapeHtml(project.logoStyle || "dark-square") + '">' +
          '<img src="' + base + encodeAssetPath(project.logo) + '" alt="' + escapeHtml(project.logoAlt || project.title) + '">' +
        "</span>"
      : "";

    const arTitleHtml = project.titleAr
      ? '<span class="project-hero__title-ar" lang="ar" dir="rtl">' + escapeHtml(project.titleAr) + "</span>"
      : "";

    const feedbackHtml = project.featuredQuote
      ? '<div class="project-feedback">' +
          '<blockquote class="project-feedback__quote">&ldquo;' + escapeHtml(project.featuredQuote.text) + '&rdquo;</blockquote>' +
          '<span class="project-feedback__attr">' + escapeHtml(project.featuredQuote.attribution) + "</span>" +
        "</div>"
      : "";

    const galleryBodyHtml = isMixed
      ? '<h3 class="gallery-subhead">Long-Form Videos (16:9) &nbsp;&middot;&nbsp; ' + landscapeVideos.length + "</h3>" +
        '<div class="video-grid video-grid--landscape-trio" id="project-video-grid-landscape"></div>' +
        '<h3 class="gallery-subhead gallery-subhead--spaced">Vertical Reel (9:16) &nbsp;&middot;&nbsp; ' + verticalVideos.length + "</h3>" +
        '<div class="video-grid video-grid--vertical-single" id="project-video-grid-vertical"></div>'
      : '<div class="video-grid ' +
          (project.aspect === "vertical"
            ? verticalVideos.length === 2 ? "video-grid--vertical-duo" : "video-grid--vertical"
            : videos.length > 1 ? "video-grid--landscape-multi" : "video-grid--landscape-single") +
        '" id="project-video-grid"></div>';

    mount.innerHTML =
      '<div class="theme-' + escapeHtml(project.slug) + '">' +
        '<section class="project-hero">' +
          '<div class="project-hero__ambient" aria-hidden="true"></div>' +
          '<div class="container">' +
            '<div class="project-hero__top">' +
              '<a href="' + base + 'index.html#work" class="back-link">' +
                ICONS.arrowLeft + " Back to Selected Work" +
              "</a>" +
              '<span class="project-hero__badge project-hero__badge--accent">' +
                escapeHtml(project.index) + " / 0" + totalProjects + " &nbsp;&middot;&nbsp; " + liveCount + (liveCount === 1 ? " Video" : " Videos") +
              "</span>" +
            "</div>" +
            '<span class="eyebrow">' + escapeHtml(project.typeLabel) + " &nbsp;/&nbsp; " + escapeHtml(project.category) + "</span>" +
            '<div class="project-hero__title-row">' +
              logoHtml +
              '<h1 class="project-hero__title">' + escapeHtml(project.title) + "</h1>" +
              arTitleHtml +
            "</div>" +
            '<p class="project-hero__overview">' + escapeHtml(project.overview) + "</p>" +
            (project.scopeNote ? '<p class="project-hero__scope">' + escapeHtml(project.scopeNote) + "</p>" : "") +
            feedbackHtml +
            '<div class="project-meta">' +
              '<div class="meta-block">' +
                '<div class="meta-block__label">Category</div>' +
                '<p class="meta-block__value">' + escapeHtml(project.typeLabel) + " \u2014 " + escapeHtml(project.category) + "</p>" +
              "</div>" +
              '<div class="meta-block">' +
                '<div class="meta-block__label">Format</div>' +
                '<p class="meta-block__value">' + formatSummary + "</p>" +
              "</div>" +
              '<div class="meta-block">' +
                '<div class="meta-block__label">Responsibilities</div>' +
                roleMarkup +
              "</div>" +
              (skillsMarkup
                ? '<div class="meta-block"><div class="meta-block__label">Disciplines</div>' + skillsMarkup + "</div>"
                : "") +
            "</div>" +
          "</div>" +
        "</section>" +
        renderElementsInteractive(project) +
        '<section class="gallery-section" aria-labelledby="video-gallery-heading">' +
          '<div class="container">' +
            '<div class="gallery-header">' +
              '<div>' +
                '<span class="eyebrow">YouTube Gallery</span>' +
                '<h2 id="video-gallery-heading" class="gallery-header__title" style="margin-top:0.75rem;">Watch the Videos</h2>' +
              "</div>" +
              '<span class="gallery-header__count">' + liveCount + " Confirmed &middot; Click any preview to load</span>" +
            "</div>" +
            galleryBodyHtml +
          "</div>" +
        "</section>" +
        '<nav class="project-pager" aria-label="Project navigation">' +
          '<div class="project-pager__grid">' +
            '<a href="' + base + "projects/" + escapeHtml(prevProject.slug) + '.html" class="pager-link">' +
              '<span class="pager-link__dir">' + ICONS.arrowLeft + " Previous Project</span>" +
              '<span class="pager-link__title">' + escapeHtml(prevProject.title) + "</span>" +
            "</a>" +
            '<a href="' + base + "projects/" + escapeHtml(nextProject.slug) + '.html" class="pager-link pager-link--next">' +
              '<span class="pager-link__dir">Next Project ' + ICONS.arrowRight + "</span>" +
              '<span class="pager-link__title">' + escapeHtml(nextProject.title) + "</span>" +
            "</a>" +
          "</div>" +
        "</nav>" +
      "</div>";

    if (isMixed) {
      const landGrid = document.getElementById("project-video-grid-landscape");
      const vertGrid = document.getElementById("project-video-grid-vertical");
      landscapeVideos.forEach(function (video, vIdx) {
        landGrid.appendChild(createVideoCard(video, vIdx, landscapeVideos.length, project.title));
      });
      verticalVideos.forEach(function (video, vIdx) {
        vertGrid.appendChild(createVideoCard(video, vIdx, verticalVideos.length, project.title));
      });
    } else {
      const grid = document.getElementById("project-video-grid");
      videos.forEach(function (video, vIdx) {
        grid.appendChild(createVideoCard(video, vIdx, videos.length, project.title));
      });
    }

    wireElementsInteractive(project);
  }

  function initProjectPage() {
    window.VIRUS_UI.renderHeader();
    renderProject();
    window.VIRUS_UI.renderFooter();
    window.VIRUS_MOTION.init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProjectPage);
  } else {
    initProjectPage();
  }
})();
