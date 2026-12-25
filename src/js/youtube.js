/**
 * VIRUS PORTFOLIO — YouTube Utility & Reliable Lite Click-to-Load Player
 *
 * Supports:
 *   - youtube.com/watch?v=VIDEO_ID (& optional t= / start= timestamps)
 *   - youtu.be/VIDEO_ID
 *   - youtube.com/shorts/VIDEO_ID
 *   - youtube.com/embed/VIDEO_ID
 *   - youtube.com/live/VIDEO_ID
 *   - Raw 11-character video IDs
 *
 * Playback notes:
 *   - Uses standard https://www.youtube.com/embed/<ID> for reliable playback & Shorts support.
 *   - Sends strict-origin-when-cross-origin Referrer Policy (required to prevent Error 153).
 *   - Detects `file://` local opens where YouTube blocks embedded iframes with Error 153
 *     and offers a clear direct YouTube watch fallback + optional "Try Embed" toggle.
 */
(function () {
  "use strict";

  const ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

  function parseStartSeconds(raw) {
    if (!raw) return 0;
    if (/^\d+$/.test(raw)) return parseInt(raw, 10);
    let total = 0;
    const h = raw.match(/(\d+)h/i);
    const m = raw.match(/(\d+)m/i);
    const s = raw.match(/(\d+)s/i);
    if (h) total += parseInt(h[1], 10) * 3600;
    if (m) total += parseInt(m[1], 10) * 60;
    if (s) total += parseInt(s[1], 10);
    return total;
  }

  function extractYouTubeInfo(input) {
    if (!input || typeof input !== "string") return null;
    const trimmed = input.trim();
    if (!trimmed) return null;

    if (ID_PATTERN.test(trimmed)) {
      return {
        id: trimmed,
        start: 0,
        watchUrl: "https://www.youtube.com/watch?v=" + trimmed,
        isShort: false
      };
    }

    let url;
    try {
      url = new URL(trimmed);
    } catch (err) {
      return null;
    }

    const host = url.hostname.replace(/^www\./i, "").toLowerCase();
    let id = "";
    let isShort = false;

    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] || "";
    } else if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const segments = url.pathname.split("/").filter(Boolean);
      if (url.pathname === "/watch") {
        id = url.searchParams.get("v") || "";
      } else if (segments[0] === "shorts" && segments[1]) {
        id = segments[1];
        isShort = true;
      } else if (segments[0] === "embed" && segments[1]) {
        id = segments[1];
      } else if (segments[0] === "live" && segments[1]) {
        id = segments[1];
      }
    }

    if (!ID_PATTERN.test(id)) return null;

    const start = parseStartSeconds(url.searchParams.get("t") || url.searchParams.get("start"));
    return {
      id: id,
      start: start,
      watchUrl: trimmed,
      isShort: isShort
    };
  }

  function getThumbnailUrl(id, quality) {
    const q = quality || "maxresdefault";
    return "https://i.ytimg.com/vi/" + encodeURIComponent(id) + "/" + q + ".jpg";
  }

  function buildEmbedUrl(info) {
    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
      playsinline: "1"
    });
    if (info.start > 0) params.set("start", String(info.start));
    return "https://www.youtube.com/embed/" + encodeURIComponent(info.id) + "?" + params.toString();
  }

  function mountIframe(player, info, displayTitle) {
    const iframe = document.createElement("iframe");
    iframe.src = buildEmbedUrl(info);
    iframe.title = displayTitle;
    iframe.setAttribute("frameborder", "0");
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    iframe.setAttribute("allowfullscreen", "");
    iframe.loading = "eager";
    player.innerHTML = "";
    player.appendChild(iframe);
    player.classList.add("is-playing");
  }

  function mountFileOriginNotice(player, info, displayTitle) {
    const notice = document.createElement("div");
    notice.className = "yt-player__notice";
    notice.innerHTML =
      '<span class="yt-player__notice-kicker">Local File Preview</span>' +
      '<p class="yt-player__notice-text">YouTube disables embedded playback on <code>file://</code> pages (Error 153). Open this site over <code>http://localhost</code> / Vercel for inline playback, or watch directly on YouTube.</p>' +
      '<div class="yt-player__notice-actions">' +
        '<a href="' + info.watchUrl.replace(/"/g, "&quot;") + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--nav">Watch on YouTube &#8599;</a>' +
        '<button type="button" class="btn btn--ghost btn--nav" data-try-embed>Try Embed</button>' +
      "</div>";

    const tryBtn = notice.querySelector("[data-try-embed]");
    if (tryBtn) {
      tryBtn.addEventListener("click", function () {
        mountIframe(player, info, displayTitle);
      });
    }

    player.innerHTML = "";
    player.appendChild(notice);
  }

  function createVideoCard(video, index, total, projectTitle) {
    const info = extractYouTubeInfo(video.url);
    const isVertical = video.aspect === "vertical" || (info && info.isShort);
    const aspectClass = isVertical ? "vertical" : "landscape";
    const numLabel = String(index + 1).padStart(2, "0");
    const displayTitle = video.title || (projectTitle + " \u2014 Video " + numLabel);

    const card = document.createElement("article");
    card.className = "video-card reveal";
    card.style.setProperty("--reveal-delay", Math.min(index * 60, 320) + "ms");

    if (info) {
      const player = document.createElement("div");
      player.className = "yt-player yt-player--" + aspectClass;
      player.dataset.videoId = info.id;

      const facade = document.createElement("button");
      facade.type = "button";
      facade.className = "yt-player__facade";
      facade.setAttribute("aria-label", "Play video: " + displayTitle);

      const thumb = document.createElement("img");
      thumb.className = "yt-player__thumb";
      thumb.src = getThumbnailUrl(info.id, "maxresdefault");
      thumb.alt = displayTitle + " YouTube thumbnail preview";
      thumb.loading = index < 2 ? "eager" : "lazy";
      thumb.decoding = "async";

      thumb.addEventListener("error", function handleThumbError() {
        if (!thumb.dataset.fallbackUsed) {
          thumb.dataset.fallbackUsed = "1";
          thumb.src = getThumbnailUrl(info.id, "hqdefault");
        }
      });
      thumb.addEventListener("load", function handleThumbLoad() {
        if (thumb.naturalWidth > 0 && thumb.naturalWidth <= 120 && !thumb.dataset.fallbackUsed) {
          thumb.dataset.fallbackUsed = "1";
          thumb.src = getThumbnailUrl(info.id, "hqdefault");
        }
      });

      const scrim = document.createElement("span");
      scrim.className = "yt-player__scrim";
      scrim.setAttribute("aria-hidden", "true");

      const corner = document.createElement("span");
      corner.className = "yt-player__corner";
      corner.textContent = (isVertical ? "REEL " : "VIDEO ") + numLabel + " / " + String(total).padStart(2, "0");

      const playBtn = document.createElement("span");
      playBtn.className = "yt-player__play";
      playBtn.setAttribute("aria-hidden", "true");
      playBtn.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z"/></svg>';

      facade.appendChild(thumb);
      facade.appendChild(scrim);
      facade.appendChild(corner);
      facade.appendChild(playBtn);

      facade.addEventListener("click", function () {
        if (window.location.protocol === "file:") {
          mountFileOriginNotice(player, info, displayTitle);
        } else {
          mountIframe(player, info, displayTitle);
        }
      });

      player.appendChild(facade);
      card.appendChild(player);

      const caption = document.createElement("div");
      caption.className = "video-card__caption";

      const titleEl = document.createElement("h3");
      titleEl.className = "video-card__title";
      titleEl.textContent = displayTitle;

      const ext = document.createElement("a");
      ext.className = "video-card__external";
      ext.href = info.watchUrl;
      ext.target = "_blank";
      ext.rel = "noopener noreferrer";
      ext.setAttribute("aria-label", "Watch " + displayTitle + " on YouTube (opens in new tab)");
      ext.innerHTML =
        'Open on YouTube <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';

      caption.appendChild(titleEl);
      caption.appendChild(ext);
      card.appendChild(caption);
    }

    return card;
  }

  window.VIRUS_YT = {
    extractYouTubeInfo: extractYouTubeInfo,
    getThumbnailUrl: getThumbnailUrl,
    buildEmbedUrl: buildEmbedUrl,
    createVideoCard: createVideoCard
  };
})();
