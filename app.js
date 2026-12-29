(() => {
  "use strict";

  // Inline fallback mirrors ./apps.json so opening index.html via file:// never renders blank.
  const FALLBACK_APPS = [
    {
      id: "mousedeck",
      name: "MouseDeck",
      version: "2.3.0",
      category: "Utility",
      status: "Released",
      tagline: "On-screen mouse pointer and floating DeckBall for effortless one-handed Android control.",
      summary: "A lightweight, offline-first Android accessibility utility that adds a precision mouse cursor, miniature Reach map, and customizable floating gesture ball so large phones are comfortable to use with one thumb. Everything runs locally on-device with no internet permission, no analytics, and zero third-party dependencies.",
      features: [
        "Precision on-screen mouse pointer for tapping, dragging, and scrolling anywhere",
        "Customizable floating DeckBall with 5 gestures (tap, double-tap, flick up/down/sideways) mapped to 18 actions",
        "Reach map miniature view with optional Android 11+ in-memory live screen preview",
        "Built-in read-aloud support via on-device Android TextToSpeech",
        "Volume-key shortcut listener, Quick Settings tile, and interactive setup guide"
      ],
      highlights: [
        "81 KB v2/v3 signed APK built without Gradle (aapt + javac + d8/zipalign + apksigner)",
        "Zero internet permission and zero external libraries (pure Java, ~4,850 lines)",
        "Package com.copwithai.mousedeck · Android 8.0+ (API 26–34)"
      ],
      stack: ["Java", "Android SDK", "AccessibilityService", "Quick Settings Tile", "TextToSpeech"],
      apkUrl: "downloads/MouseDeck-v2.3.0.apk",
      apkSize: "81 KB",
      icon: "assets/icons/mousedeck.png",
      accent: "#D71921",
      screenshots: [
        {
          src: "assets/screenshots/mousedeck-ball-menu.png",
          alt: "MouseDeck floating DeckBall with its 3×3 quick action menu",
          caption: "DeckBall 3×3 menu"
        },
        {
          src: "assets/screenshots/mousedeck-touchpad.png",
          alt: "MouseDeck compact floating touchpad with on-screen cursor",
          caption: "Compact touchpad & cursor"
        },
        {
          src: "assets/screenshots/mousedeck-panel.png",
          alt: "MouseDeck expanded control panel with D-pad and read-aloud controls",
          caption: "Expanded control panel"
        }
      ]
    },
    {
      id: "nothingcare",
      name: "NothingCare",
      version: "0.5",
      category: "System",
      status: "Released",
      tagline: "Battery health guard, app hibernator, and daily screen-time tracker tailored for Nothing phones.",
      summary: "A compact local care suite with a frosted glass tile UI for monitoring battery level, temperature, cycles, and charge limits, hibernating unused background apps via Accessibility, and tracking daily app screen time — completely offline with no internet permission.",
      features: [
        "Charge-limit and phone-temperature alerts via foreground guard service with configurable thresholds",
        "One-tap app hibernation using a Quick Settings tile or Accessibility helper to force-stop selected apps",
        "Daily per-app screen-time tracking and optional daily goal notifications",
        "Home-screen battery widget, custom gauge view, and weekly usage chart",
        "Zero-bloat glass tile dashboard with guided local permission setup"
      ],
      highlights: [
        "37 KB signed APK built directly with aapt + javac + d8/apksigner (no Gradle)",
        "Zero internet permission and zero third-party dependencies (pure Java, ~1,200 lines)",
        "Package com.copwithai.nothingcare · Android 10+ (API 29–34)"
      ],
      stack: ["Java", "Android SDK", "AccessibilityService", "UsageStatsManager", "AppWidget"],
      apkUrl: "downloads/NothingCare-v0.5.apk",
      apkSize: "37 KB",
      icon: null,
      accent: "#D71921"
    },
    {
      id: "minimalwallpaper",
      name: "Minimal Wallpaper",
      version: "2.0",
      category: "Personalization",
      status: "Released",
      tagline: "100 procedurally generated minimal wallpapers with blend mixing and tilt-reactive depth.",
      summary: "An offline wallpaper studio that draws 100 clean minimal compositions (10 palettes × 10 styles) plus 4 classic bundled backdrops directly in code. Mix any two wallpapers with blend modes, add an accelerometer-driven live parallax depth effect, and apply directly to Home, Lock, or both — with no internet permission, no login, and no analytics.",
      features: [
        "100 code-generated minimal wallpapers (10 palettes × 10 styles) plus 4 classic artworks",
        "Wallpaper mixer combining any two designs with Blend, Screen, Multiply, or Split modes",
        "Live parallax depth wallpaper that reacts to phone tilt (with interactive drag preview)",
        "Long-press favorites plus quick Dark and Light theme filters",
        "Apply static wallpapers directly to Home screen, Lock screen, or both"
      ],
      highlights: [
        "289 KB APK because 100 wallpapers are rendered procedurally in Canvas instead of bundled images",
        "Zero internet permission, no login, no analytics — pure Java with R8/ProGuard shrinking",
        "Package com.samay.minimalwallpaper · Android 6.0+ (API 23–35)"
      ],
      stack: ["Java", "Android SDK", "WallpaperService", "Canvas Graphics", "Accelerometer"],
      apkUrl: "downloads/MinimalWallpaper-v2.0.apk",
      apkSize: "289 KB",
      icon: "assets/icons/minimalwallpaper.png",
      accent: "#475569"
    },
    {
      id: "swipedeck",
      name: "SwipeDeck",
      version: "2.1",
      category: "Utility",
      status: "Source Backup",
      tagline: "Minimal floating gesture dot for one-thumb swipes, auto-scroll, and quick system actions.",
      summary: "A personal-edition floating dot utility for Android 13+ that turns simple edge gestures into swipes, shade pulls, screenshots, screen locking, torch, volume control, and three-speed auto-scrolling. Includes an optional Nothing Glyph lights experiment (off by default) and no internet permission.",
      features: [
        "Floating gesture dot with customizable size, fade opacity, and haptic vibration feedback",
        "Hold menu for screenshot, screen lock, torch, volume controls, and three-speed auto-scroll",
        "Quick Settings tile to toggle the floating dot instantly",
        "Built-in illustrated setup guide and tester checklist",
        "Optional experimental Nothing Glyph lights integration (off by default)"
      ],
      highlights: [
        "Built via lightweight shell script (aapt + javac + dalvik-exchange + zipalign + apksigner)",
        "Zero internet permission; pure Java (~910 lines) with optional Nothing glyph.jar",
        "Package com.swipedeck.app · Android 13+ (API 33–36) · Source backup only (no APK uploaded)"
      ],
      stack: ["Java", "Android SDK", "AccessibilityService", "Quick Settings Tile", "Nothing Glyph SDK"],
      apkUrl: null,
      apkSize: null,
      icon: "assets/icons/swipedeck.png",
      accent: "#141413"
    }
  ];

  const state = {
    apps: [],
    activeFilter: "All",
    lastFocused: null,
    lastLightboxFocused: null,
    toastTimer: null
  };

  const dom = {
    menuToggle: document.getElementById("menu-toggle"),
    siteNav: document.getElementById("site-nav"),
    statApps: document.getElementById("stat-apps"),
    statApks: document.getElementById("stat-apks"),
    filterBar: document.getElementById("filter-bar"),
    workGrid: document.getElementById("work-grid"),
    shotsShowcase: document.getElementById("shots-showcase"),
    drawer: document.getElementById("case-drawer"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawerClose: document.getElementById("drawer-close"),
    drawerCategory: document.getElementById("drawer-category"),
    drawerVersion: document.getElementById("drawer-version"),
    drawerIcon: document.getElementById("drawer-icon"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerTagline: document.getElementById("drawer-tagline"),
    drawerSummary: document.getElementById("drawer-summary"),
    drawerShotsSection: document.getElementById("drawer-shots-section"),
    drawerShots: document.getElementById("drawer-shots"),
    drawerFeatures: document.getElementById("drawer-features"),
    drawerHighlights: document.getElementById("drawer-highlights"),
    drawerStack: document.getElementById("drawer-stack"),
    drawerFooter: document.getElementById("drawer-footer"),
    lightbox: document.getElementById("lightbox"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    briefForm: document.getElementById("brief-form"),
    toast: document.getElementById("toast")
  };

  function getMonogram(name) {
    const words = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return String(name || "A").slice(0, 2).toUpperCase();
  }

  function createIconNode(app) {
    const wrap = document.createElement("div");
    if (app.icon) {
      const img = document.createElement("img");
      img.src = app.icon;
      img.alt = `${app.name} icon`;
      img.width = 56;
      img.height = 56;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.replaceWith(createMonogramSpan(app));
      });
      wrap.appendChild(img);
    } else {
      wrap.appendChild(createMonogramSpan(app));
    }
    return wrap.firstChild;
  }

  function createMonogramSpan(app) {
    const span = document.createElement("span");
    span.className = "app-monogram";
    span.setAttribute("aria-hidden", "true");
    span.textContent = getMonogram(app.name);
    if (app.accent) {
      span.style.color = app.accent;
    }
    return span;
  }

  function createTagList(items, limit) {
    const ul = document.createElement("ul");
    ul.className = "tag-list";
    const list = typeof limit === "number" ? items.slice(0, limit) : items;
    list.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    });
    return ul;
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add("is-visible");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      dom.toast.classList.remove("is-visible");
    }, 2600);
  }

  async function copyText(text, successMessage) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
      }
      showToast(successMessage);
    } catch {
      showToast("Copy failed — please select and copy manually.");
    }
  }

  function updateStats(apps) {
    if (dom.statApps) dom.statApps.textContent = String(apps.length);
    if (dom.statApks) {
      const apkCount = apps.filter((app) => Boolean(app.apkUrl)).length;
      dom.statApks.textContent = String(apkCount);
    }
  }

  function renderFilters(apps) {
    if (!dom.filterBar) return;
    const categories = ["All", ...new Set(apps.map((app) => app.category).filter(Boolean))];
    dom.filterBar.replaceChildren();

    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (state.activeFilter === category ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeFilter === category));
      btn.dataset.filter = category;
      btn.textContent = category;
      btn.addEventListener("click", () => {
        state.activeFilter = category;
        renderFilters(state.apps);
        renderApps(state.apps);
      });
      dom.filterBar.appendChild(btn);
    });
  }

  function createActionControls(app, triggerClass) {
    const frag = document.createDocumentFragment();

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = triggerClass || "btn btn-secondary btn-sm";
    detailsBtn.textContent = "Details";
    detailsBtn.addEventListener("click", () => openDrawer(app, detailsBtn));
    frag.appendChild(detailsBtn);

    if (app.apkUrl) {
      const dl = document.createElement("a");
      dl.className = "btn btn-primary btn-sm";
      dl.href = app.apkUrl;
      dl.setAttribute("download", "");
      dl.textContent = app.apkSize ? `Download APK · ${app.apkSize}` : "Download APK";
      frag.appendChild(dl);
    } else {
      const status = document.createElement("span");
      status.className = "status-tag";
      status.textContent = app.status || "Source Backup";
      frag.appendChild(status);
    }

    return frag;
  }

  function renderApps(apps) {
    if (!dom.workGrid) return;
    const filtered = state.activeFilter === "All"
      ? apps
      : apps.filter((app) => app.category === state.activeFilter);

    dom.workGrid.replaceChildren();

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No apps in this category yet.";
      dom.workGrid.appendChild(empty);
      return;
    }

    filtered.forEach((app) => {
      const card = document.createElement("article");
      card.className = "app-card";

      const top = document.createElement("div");
      top.className = "app-card-top";

      const identity = document.createElement("div");
      identity.className = "app-identity";

      const iconWrap = document.createElement("div");
      iconWrap.className = "app-icon-wrap";
      iconWrap.appendChild(createIconNode(app));

      const heading = document.createElement("div");
      const name = document.createElement("h3");
      name.className = "app-name";
      name.textContent = app.name;

      const metaRow = document.createElement("div");
      metaRow.className = "app-meta-row";

      const dot = document.createElement("span");
      dot.className = "accent-dot";
      dot.setAttribute("aria-hidden", "true");
      if (app.accent) dot.style.backgroundColor = app.accent;

      const cat = document.createElement("span");
      cat.className = "app-category";
      cat.textContent = app.category;

      metaRow.append(dot, cat);
      heading.append(name, metaRow);
      identity.append(iconWrap, heading);

      const version = document.createElement("span");
      version.className = "version-pill";
      version.textContent = `v${app.version}`;

      top.append(identity, version);

      const tagline = document.createElement("p");
      tagline.className = "app-tagline";
      tagline.textContent = app.tagline;

      const tags = createTagList(app.stack || [], 4);

      const footer = document.createElement("div");
      footer.className = "app-card-footer";
      footer.appendChild(createActionControls(app));

      card.append(top, tagline, tags, footer);
      dom.workGrid.appendChild(card);
    });

    renderShotsShowcase(filtered);
  }

  function openDrawer(app, triggerEl) {
    if (!dom.drawer || !dom.drawerBackdrop) return;
    state.lastFocused = triggerEl || document.activeElement;

    dom.drawerCategory.textContent = app.category || "App";
    dom.drawerVersion.textContent = `v${app.version}`;
    dom.drawerTitle.textContent = app.name;
    dom.drawerTagline.textContent = app.tagline;
    dom.drawerSummary.textContent = app.summary;

    dom.drawerIcon.replaceChildren(createIconNode(app));

    if (dom.drawerShotsSection && dom.drawerShots) {
      const shots = Array.isArray(app.screenshots) ? app.screenshots : [];
      dom.drawerShots.replaceChildren();
      if (shots.length > 0) {
        shots.forEach((shot) => {
          dom.drawerShots.appendChild(createShotCard(shot, app.name));
        });
        dom.drawerShotsSection.hidden = false;
      } else {
        dom.drawerShotsSection.hidden = true;
      }
    }

    dom.drawerFeatures.replaceChildren();
    (app.features || []).forEach((feat) => {
      const li = document.createElement("li");
      li.textContent = feat;
      dom.drawerFeatures.appendChild(li);
    });

    dom.drawerHighlights.replaceChildren();
    (app.highlights || []).forEach((hl) => {
      const li = document.createElement("li");
      li.textContent = hl;
      dom.drawerHighlights.appendChild(li);
    });

    dom.drawerStack.replaceChildren();
    (app.stack || []).forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      dom.drawerStack.appendChild(li);
    });

    dom.drawerFooter.replaceChildren();
    const note = document.createElement("span");
    note.className = "app-category";
    note.textContent = app.apkUrl ? `Offline signed build · ${app.apkSize || "APK"}` : "Source code archive available";
    dom.drawerFooter.appendChild(note);

    if (app.apkUrl) {
      const dl = document.createElement("a");
      dl.className = "btn btn-primary btn-sm";
      dl.href = app.apkUrl;
      dl.setAttribute("download", "");
      dl.textContent = "Download APK";
      dom.drawerFooter.appendChild(dl);
    } else {
      const status = document.createElement("span");
      status.className = "status-tag";
      status.textContent = app.status || "Source Backup";
      dom.drawerFooter.appendChild(status);
    }

    dom.drawerBackdrop.hidden = false;
    document.body.classList.add("drawer-open");
    dom.drawer.setAttribute("aria-hidden", "false");

    window.requestAnimationFrame(() => {
      dom.drawerBackdrop.classList.add("is-open");
      dom.drawer.classList.add("is-open");
      dom.drawerClose.focus();
    });
  }

  function closeDrawer() {
    if (!dom.drawer || !dom.drawer.classList.contains("is-open")) return;
    dom.drawerBackdrop.classList.remove("is-open");
    dom.drawer.classList.remove("is-open");
    dom.drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");

    window.setTimeout(() => {
      if (!dom.drawer.classList.contains("is-open")) {
        dom.drawerBackdrop.hidden = true;
      }
    }, 260);

    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
      state.lastFocused = null;
    }
  }

  function openLightbox(shot, appName, triggerEl) {
    if (!dom.lightbox || !dom.lightboxImg) return;
    state.lastLightboxFocused = triggerEl || document.activeElement;
    dom.lightboxImg.src = shot.src;
    dom.lightboxImg.alt = shot.alt || `${appName} screenshot`;
    if (dom.lightboxCaption) {
      dom.lightboxCaption.textContent = shot.caption ? `${appName} — ${shot.caption}` : appName;
    }
    dom.lightbox.hidden = false;
    document.body.classList.add("drawer-open");
    if (dom.lightboxClose) dom.lightboxClose.focus();
  }

  function closeLightbox() {
    if (!dom.lightbox || dom.lightbox.hidden) return;
    dom.lightbox.hidden = true;
    dom.lightboxImg.src = "";
    if (!dom.drawer || !dom.drawer.classList.contains("is-open")) {
      document.body.classList.remove("drawer-open");
    }
    if (state.lastLightboxFocused && typeof state.lastLightboxFocused.focus === "function") {
      state.lastLightboxFocused.focus();
      state.lastLightboxFocused = null;
    }
  }

  function createShotCard(shot, appName) {
    const figure = document.createElement("figure");
    figure.className = "shot-card";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shot-trigger";
    btn.setAttribute("aria-label", `Open larger view: ${shot.caption || shot.alt || appName}`);

    const img = document.createElement("img");
    img.src = shot.src;
    img.alt = shot.alt || `${appName} screenshot`;
    img.loading = "lazy";
    btn.appendChild(img);
    btn.addEventListener("click", () => openLightbox(shot, appName, btn));
    figure.appendChild(btn);

    if (shot.caption) {
      const cap = document.createElement("figcaption");
      cap.className = "shot-caption";
      cap.textContent = shot.caption;
      figure.appendChild(cap);
    }

    return figure;
  }

  function renderShotsShowcase(apps) {
    if (!dom.shotsShowcase) return;
    const withShots = apps.filter((app) => Array.isArray(app.screenshots) && app.screenshots.length > 0);
    dom.shotsShowcase.replaceChildren();

    if (withShots.length === 0) {
      dom.shotsShowcase.hidden = true;
      return;
    }

    withShots.forEach((app) => {
      const group = document.createElement("div");
      group.className = "shots-group";

      const head = document.createElement("div");
      head.className = "shots-group-head";

      const headingWrap = document.createElement("div");
      const kicker = document.createElement("p");
      kicker.className = "section-index";
      kicker.textContent = "In action";

      const title = document.createElement("h3");
      title.className = "shots-group-title";
      title.textContent = `${app.name} on Android`;
      headingWrap.append(kicker, title);

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "btn btn-secondary btn-sm";
      inspectBtn.textContent = `Inspect ${app.name}`;
      inspectBtn.addEventListener("click", () => openDrawer(app, inspectBtn));

      head.append(headingWrap, inspectBtn);

      const grid = document.createElement("div");
      grid.className = "shots-grid";
      app.screenshots.forEach((shot) => {
        grid.appendChild(createShotCard(shot, app.name));
      });

      group.append(head, grid);
      dom.shotsShowcase.appendChild(group);
    });

    dom.shotsShowcase.hidden = false;
  }

  function initMenu() {
    if (!dom.menuToggle || !dom.siteNav) return;
    const setOpen = (open) => {
      dom.menuToggle.setAttribute("aria-expanded", String(open));
      dom.siteNav.classList.toggle("is-open", open);
    };

    dom.menuToggle.addEventListener("click", () => {
      const isOpen = dom.menuToggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    dom.siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (dom.lightbox && !dom.lightbox.hidden) {
          closeLightbox();
        } else if (dom.drawer && dom.drawer.classList.contains("is-open")) {
          closeDrawer();
        } else if (dom.menuToggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          dom.menuToggle.focus();
        }
      }
    });
  }

  function initCopyAndForm() {
    document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.dataset.copy;
        const label = btn.dataset.label || "Text";
        copyText(value, `${label} copied to clipboard`);
      });
    });

    if (dom.briefForm) {
      dom.briefForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = dom.briefForm.elements.name.value.trim() || "Someone";
        const type = dom.briefForm.elements.type.value;
        const message = dom.briefForm.elements.message.value.trim();

        const lines = [
          `Hi copwithai — I'm ${name}.`,
          `Project type: ${type}`
        ];
        if (message) {
          lines.push("", message);
        } else {
          lines.push("", "I'd love to discuss building a lightweight Android app together.");
        }

        copyText(lines.join("\n"), "Message brief copied — ready to paste!");
      });
    }
  }

  async function loadApps() {
    try {
      const response = await fetch("./apps.json", { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    } catch {
      // Fallback keeps the portfolio usable on file:// or offline static previews.
    }
    return FALLBACK_APPS;
  }

  async function init() {
    initMenu();
    initCopyAndForm();

    if (dom.drawerClose) dom.drawerClose.addEventListener("click", closeDrawer);
    if (dom.drawerBackdrop) dom.drawerBackdrop.addEventListener("click", closeDrawer);
    if (dom.lightboxClose) dom.lightboxClose.addEventListener("click", closeLightbox);
    if (dom.lightbox) {
      dom.lightbox.addEventListener("click", (event) => {
        if (event.target === dom.lightbox) closeLightbox();
      });
    }

    state.apps = await loadApps();
    updateStats(state.apps);
    renderFilters(state.apps);
    renderApps(state.apps);
  }

  init();
})();
