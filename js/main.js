/**
 * AMUL PRODUCTIONS — Main Interactive Engine
 * --------------------------------------------
 * Handles:
 *  - GSAP + ScrollTrigger entrance, float & parallax animations
 *  - Interactive Ice Cream Flavor Switcher + Swiper Quick-Deck
 *  - Working "TAKE A SCOOP" spoon & creamy splash particle burst
 *  - Interactive Milk Carton Switcher + realistic "POUR MILK" stream & glass fill
 *  - Dairy Product Gallery with filters, 3D hover tilt & detail modal
 *  - "What's Your Amul Mood?" live theme & showcase switcher
 *  - Validated frontend Contact / Enquiry form
 */

(function () {
  "use strict";

  const DATA = window.AMUL_DATA;
  if (!DATA) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const hasGSAP = typeof window.gsap !== "undefined";
  if (hasGSAP && typeof window.ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Safely render Lucide icons
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  // Helper: attach 3D hover tilt on cards (desktop fine pointer only)
  function attachTilt(el, maxDeg = 7) {
    if (prefersReduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxDeg * 2;
      const ry = (px - 0.5) * maxDeg * 2;
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  }

  /* ===================================================================
     1. NAVBAR, SCROLL PROGRESS, SCROLL SPY & BACK TO TOP
     =================================================================== */
  function initNavigation() {
    const navbar = document.getElementById("site-navbar");
    const progress = document.getElementById("scroll-progress");
    const backTop = document.getElementById("back-to-top");
    const navLinks = Array.from(document.querySelectorAll(".site-navbar .nav-link"));
    const navCollapse = document.getElementById("mainNav");
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progress && docHeight > 0) {
        progress.style.width = `${Math.min(100, (y / docHeight) * 100)}%`;
      }
      if (navbar) navbar.classList.toggle("scrolled", y > 40);
      if (backTop) backTop.classList.toggle("show", y > 480);

      // Active link spy
      let currentId = "home";
      const offset = y + 180;
      sections.forEach((sec) => {
        if (sec.offsetTop <= offset) {
          currentId = sec.id;
        }
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      });
    }

    // Close mobile nav drawer after tapping a link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapse && navCollapse.classList.contains("show") && window.bootstrap) {
          bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
      });
    });
  }

  /* ===================================================================
     2. HERO ENTRANCE & PARALLAX MOTION
     =================================================================== */
  function initHeroAnimations() {
    if (!hasGSAP || prefersReduced) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from("#hero-title", { y: 38, opacity: 0, duration: 0.85 })
      .from("#hero-subtitle", { y: 24, opacity: 0, duration: 0.7 }, "-=0.55")
      .from("#hero-actions > *", { y: 20, opacity: 0, stagger: 0.12, duration: 0.6 }, "-=0.45")
      .from("#hero-note", { y: 16, opacity: 0, duration: 0.55 }, "-=0.35")
      .from(
        "#hero-icecream",
        { scale: 0.68, rotation: -14, opacity: 0, duration: 1.05, ease: "back.out(1.45)" },
        0.15
      )
      .from(
        ".hero-orb",
        { scale: 0.3, opacity: 0, stagger: 0.06, duration: 0.5, ease: "back.out(1.6)", clearProps: "opacity,scale" },
        0.35
      );

    // Continuous gentle float on hero ice cream & orbs
    gsap.to("#hero-icecream", {
      y: -12,
      rotation: 1.8,
      duration: 3.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    document.querySelectorAll(".hero-orb").forEach((orb, idx) => {
      gsap.to(orb, {
        y: idx % 2 === 0 ? -12 : 12,
        x: idx < 2 ? 6 : -6,
        duration: 2.6 + idx * 0.45,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: idx * 0.2
      });
    });

    // Pointer parallax for hero stage
    const stage = document.getElementById("hero-stage");
    const hero = document.getElementById("home");
    if (hero && stage && window.matchMedia("(hover: hover)").matches) {
      hero.addEventListener("pointermove", (e) => {
        const dx = (e.clientX / window.innerWidth - 0.5) * 2;
        const dy = (e.clientY / window.innerHeight - 0.5) * 2;
        gsap.to("#hero-icecream", {
          x: dx * 12,
          rotation: dx * 2.5,
          duration: 0.7,
          ease: "power2.out",
          overwrite: "auto"
        });
        document.querySelectorAll(".hero-orb").forEach((orb, i) => {
          const depth = 10 + i * 5;
          gsap.to(orb, {
            x: -dx * depth,
            y: -dy * (depth * 0.6),
            duration: 0.85,
            ease: "power2.out",
            overwrite: "auto"
          });
        });
      });
    }
  }

  /* ===================================================================
     3. INTERACTIVE ICE CREAM EXPERIENCE & WORKING "TAKE A SCOOP"
     =================================================================== */
  function initIceCreamExperience() {
    const section = document.getElementById("ice-cream");
    const waveDiv = document.getElementById("ice-to-milk-wave");
    const selectorBar = document.getElementById("flavor-selector-bar");
    const swiperWrapper = document.getElementById("flavor-swiper-wrapper");
    const activeImg = document.getElementById("active-flavor-img");
    const scoopFrame = document.getElementById("scoop-frame");
    const metaIndex = document.getElementById("flavor-meta-index");
    const titleEl = document.getElementById("flavor-title");
    const taglineEl = document.getElementById("flavor-tagline");
    const descEl = document.getElementById("flavor-desc");
    const notesEl = document.getElementById("flavor-notes");
    const kickerEl = document.getElementById("flavor-kicker");
    const takeScoopBtn = document.getElementById("take-scoop-btn");
    const nextFlavorBtn = document.getElementById("next-flavor-btn");
    const spoonEl = document.getElementById("scoop-spoon");
    const spoonBallGroup = document.getElementById("spoon-scoop-ball");
    const spoonBallMain = document.getElementById("spoon-ball-main");
    const spoonBallShade = document.getElementById("spoon-ball-shade");
    const splashLayer = document.getElementById("splash-layer");
    const scoopMsgEl = document.getElementById("scoop-message");
    const scoopBadge = document.getElementById("scoop-counter-badge");

    if (!section || !selectorBar || !activeImg) return;

    let currentIdx = DATA.flavors.findIndex((f) => f.id === "strawberry");
    if (currentIdx < 0) currentIdx = 0;
    let isScooping = false;
    let isSwitching = false;
    let scoopCount = 0;
    let flavorSwiper = null;

    // Build 5 circular flavor selector buttons
    selectorBar.innerHTML = DATA.flavors
      .map(
        (f, i) => `
      <button type="button"
              class="flavor-btn ${i === currentIdx ? "active" : ""}"
              role="tab"
              aria-selected="${i === currentIdx}"
              data-flavor-idx="${i}"
              style="--flavor-accent:${f.accent};">
        <img src="${f.image}" alt="${f.name}" class="flavor-thumb" />
        <span>${f.name}</span>
      </button>`
      )
      .join("");

    // Build Swiper quick deck
    if (swiperWrapper) {
      swiperWrapper.innerHTML = DATA.flavors
        .map(
          (f, i) => `
        <div class="swiper-slide">
          <div class="flavor-mini-card ${i === currentIdx ? "active" : ""}"
               data-flavor-idx="${i}"
               style="--flavor-accent:${f.accent};">
            <img src="${f.image}" alt="${f.name}" />
            <div>
              <h4>${f.name}</h4>
              <small>${f.notes[0]}</small>
            </div>
          </div>
        </div>`
        )
        .join("");

      if (typeof Swiper !== "undefined") {
        flavorSwiper = new Swiper("#flavor-swiper", {
          slidesPerView: 1.5,
          spaceBetween: 12,
          grabCursor: true,
          breakpoints: {
            576: { slidesPerView: 2.6, spaceBetween: 14 },
            768: { slidesPerView: 3.4, spaceBetween: 14 },
            1100: { slidesPerView: 5, spaceBetween: 14 }
          }
        });
      }
    }

    function applyFlavorTheme(f, idx) {
      section.style.setProperty("--flavor-accent", f.accent);
      section.style.setProperty("--flavor-accent-dark", f.accentDark);
      section.style.backgroundColor = f.bg;
      if (waveDiv) waveDiv.style.backgroundColor = f.bg;
      if (kickerEl) kickerEl.style.color = f.accent;
      if (spoonBallMain) spoonBallMain.setAttribute("fill", f.scoopColor);
      if (spoonBallShade) spoonBallShade.setAttribute("fill", f.scoopShade);

      selectorBar.querySelectorAll(".flavor-btn").forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      document.querySelectorAll(".flavor-mini-card").forEach((card, i) => {
        card.classList.toggle("active", i === idx);
      });
      if (flavorSwiper) flavorSwiper.slideTo(Math.max(0, idx - 1));
    }

    function updateFlavorText(f, idx) {
      metaIndex.textContent = `FLAVOR 0${idx + 1} / 0${DATA.flavors.length}`;
      titleEl.textContent = f.title;
      taglineEl.textContent = f.tagline;
      descEl.textContent = f.description;
      notesEl.innerHTML = f.notes
        .map((n) => `<span class="flavor-note-chip">${n}</span>`)
        .join("");
    }

    function selectFlavor(nextIdx) {
      if (nextIdx === currentIdx || isSwitching) return;
      isSwitching = true;
      const f = DATA.flavors[nextIdx];
      currentIdx = nextIdx;
      applyFlavorTheme(f, nextIdx);

      if (!hasGSAP || prefersReduced) {
        activeImg.src = f.image;
        activeImg.alt = f.title;
        updateFlavorText(f, nextIdx);
        isSwitching = false;
        return;
      }

      // Scoop replacement transition
      const tl = gsap.timeline({
        onComplete: () => {
          isSwitching = false;
        }
      });

      tl.to(scoopFrame, {
        scale: 0.78,
        y: -22,
        rotation: -16,
        opacity: 0,
        duration: 0.28,
        ease: "power2.in"
      })
        .to(
          [metaIndex, titleEl, taglineEl, descEl, notesEl],
          { y: -12, opacity: 0, duration: 0.2, stagger: 0.02 },
          0
        )
        .add(() => {
          activeImg.src = f.image;
          activeImg.alt = f.title;
          updateFlavorText(f, nextIdx);
        })
        .fromTo(
          scoopFrame,
          { scale: 0.72, y: 34, rotation: 18, opacity: 0 },
          { scale: 1, y: 0, rotation: 0, opacity: 1, duration: 0.56, ease: "back.out(1.65)" }
        )
        .fromTo(
          [metaIndex, titleEl, taglineEl, descEl, notesEl],
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.04, ease: "power2.out" },
          "-=0.42"
        );
    }

    // Bind selectors
    selectorBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-flavor-idx]");
      if (btn) selectFlavor(Number(btn.dataset.flavorIdx));
    });

    if (swiperWrapper) {
      swiperWrapper.addEventListener("click", (e) => {
        const card = e.target.closest("[data-flavor-idx]");
        if (card) selectFlavor(Number(card.dataset.flavorIdx));
      });
    }

    if (nextFlavorBtn) {
      nextFlavorBtn.addEventListener("click", () => {
        selectFlavor((currentIdx + 1) % DATA.flavors.length);
      });
    }

    // Jump from Hero medallions directly to flavor
    document.querySelectorAll("[data-jump-flavor]").forEach((orb) => {
      orb.addEventListener("click", () => {
        const target = orb.getAttribute("data-jump-flavor");
        const foundIdx = DATA.flavors.findIndex((f) => f.id === target);
        if (foundIdx >= 0) {
          setTimeout(() => selectFlavor(foundIdx), 220);
        }
      });
    });

    // Subtle idle float on active scoop
    if (hasGSAP && !prefersReduced) {
      gsap.to(scoopFrame, {
        y: -8,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }

    // Spawn creamy splash particles
    function spawnCreamSplash(colors) {
      if (!splashLayer) return;
      splashLayer.innerHTML = "";
      const count = 22;
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("span");
        dot.className = "splash-particle";
        const size = 6 + Math.random() * 16;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.backgroundColor = colors[i % colors.length];
        dot.style.boxShadow = "0 4px 10px rgba(11,31,58,0.12)";
        splashLayer.appendChild(dot);

        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const dist = 75 + Math.random() * 125;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - 20;

        if (hasGSAP && !prefersReduced) {
          gsap.fromTo(
            dot,
            { x: 0, y: 0, scale: 0.25, opacity: 1 },
            {
              x: tx,
              y: ty + 32,
              scale: 1,
              opacity: 0,
              duration: 0.65 + Math.random() * 0.35,
              ease: "power2.out",
              onComplete: () => dot.remove()
            }
          );
        } else {
          dot.remove();
        }
      }
    }

    // Working "TAKE A SCOOP" interaction
    if (takeScoopBtn) {
      takeScoopBtn.addEventListener("click", () => {
        if (isScooping) return;
        isScooping = true;
        const f = DATA.flavors[currentIdx];
        scoopCount += 1;

        const msg = f.messages[(scoopCount - 1) % f.messages.length];
        scoopMsgEl.textContent = msg;
        scoopBadge.textContent = `Scoops enjoyed: ${scoopCount}`;
        scoopBadge.classList.remove("d-none");

        if (!hasGSAP || prefersReduced) {
          scoopMsgEl.style.opacity = "1";
          scoopMsgEl.style.transform = "translateY(0)";
          isScooping = false;
          return;
        }

        const tl = gsap.timeline({
          onComplete: () => {
            isScooping = false;
          }
        });

        const visualWrap = document.getElementById("scoop-visual-wrap");
        const wrapW = visualWrap ? visualWrap.getBoundingClientRect().width : 380;
        const k = wrapW / 380;

        tl
          // Spoon swoops in toward the ice cream bowl (scaled accurately for mobile/desktop)
          .to(spoonEl, {
            x: -108 * k,
            y: 48 * k,
            rotation: -36,
            duration: 0.38,
            ease: "power3.inOut"
          })
          // Scoop dig squash on ice cream + micro spoon tilt
          .to(
            scoopFrame,
            { scaleX: 1.05, scaleY: 0.93, duration: 0.14, ease: "power2.out" },
            "-=0.05"
          )
          .to(spoonEl, {
            rotation: -14,
            x: -120 * k,
            y: 40 * k,
            duration: 0.22,
            ease: "power2.inOut"
          })
          // Ice cream ball appears inside spoon + splash burst!
          .add(() => {
            spawnCreamSplash(f.particles);
          })
          .to(
            spoonBallGroup,
            { opacity: 1, scale: 1.08, duration: 0.18, ease: "back.out(2)" },
            "<"
          )
          .to(
            scoopFrame,
            { scaleX: 1, scaleY: 1, duration: 0.36, ease: "elastic.out(1, 0.45)" },
            "<"
          )
          // Spoon lifts proudly away showing the scooped ice cream
          .to(spoonEl, {
            x: 16,
            y: -38,
            rotation: 4,
            scale: 1.12,
            duration: 0.52,
            ease: "back.out(1.4)"
          })
          // Show joyful message
          .fromTo(
            scoopMsgEl,
            { opacity: 0, y: 12, scale: 0.92 },
            { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "back.out(1.8)" },
            "-=0.38"
          )
          .to(scoopElPause(), { duration: 0.45 })
          // Reset spoon gently for next scoop
          .to(spoonBallGroup, { opacity: 0, scale: 0.5, duration: 0.25 })
          .to(
            spoonEl,
            {
              x: 32,
              y: -28,
              rotation: -18,
              scale: 1,
              duration: 0.45,
              ease: "power2.inOut"
            },
            "<"
          );
      });
    }

    function scoopElPause() {
      return {};
    }

    // Apply initial theme cleanly
    applyFlavorTheme(DATA.flavors[currentIdx], currentIdx);
    updateFlavorText(DATA.flavors[currentIdx], currentIdx);
  }

  /* ===================================================================
     4. AMUL MILK EXPERIENCE — Switcher & Working Pour Animation
     =================================================================== */
  function initMilkExperience() {
    const section = document.getElementById("milk");
    const iceWavePath = document.getElementById("ice-to-milk-path");
    const outWave = document.getElementById("milk-to-products-wave");
    const selectorGrid = document.getElementById("milk-selector-grid");
    const cartonWrap = document.getElementById("milk-carton-wrap");
    const milkPackImg = document.getElementById("milk-pack-img");
    const milkName = document.getElementById("milk-name");
    const milkTypeBadge = document.getElementById("milk-type-badge");
    const milkTagline = document.getElementById("milk-tagline");
    const milkDesc = document.getElementById("milk-desc");
    const milkHighlights = document.getElementById("milk-highlights");
    const statusPill = document.getElementById("milk-status-pill");
    const pourBtn = document.getElementById("pour-milk-btn");
    const pourBtnText = document.getElementById("pour-btn-text");
    const resetBtn = document.getElementById("reset-glass-btn");
    const streamPath = document.getElementById("pour-stream-path");
    const streamCore = document.getElementById("pour-stream-core");
    const liquidGroup = document.getElementById("milk-liquid-group");
    const waveFront = document.getElementById("milk-wave-front");
    const splashDots = document.getElementById("milk-splash-dots");

    if (!section || !selectorGrid || !cartonWrap || !liquidGroup) return;

    let currentIdx = 0;
    let isPouring = false;
    let isFull = false;

    // Render 4 milk buttons
    selectorGrid.innerHTML = DATA.milkVarieties
      .map(
        (m, i) => `
      <button type="button"
              class="milk-card-btn ${i === 0 ? "active" : ""}"
              role="tab"
              aria-selected="${i === 0}"
              data-milk-idx="${i}"
              style="--milk-btn-color:${m.packPrimary};">
        <strong><span class="milk-btn-swatch"></span>${m.name}</strong>
        <small>${m.type}</small>
      </button>`
      )
      .join("");

    function applyMilk(m, idx, animate = true) {
      section.style.backgroundColor = m.sectionBg;
      section.style.setProperty("--pack-primary", m.packPrimary);
      if (iceWavePath) iceWavePath.setAttribute("fill", m.sectionBg);
      if (outWave) outWave.style.backgroundColor = m.sectionBg;
      if (waveFront) waveFront.setAttribute("fill", m.milkTint);

      if (milkPackImg && m.packImage) {
        milkPackImg.src = m.packImage;
        milkPackImg.alt = `${m.name} — ${m.type} Tetra Pak`;
      }
      milkName.textContent = m.name;
      milkTypeBadge.textContent = m.type;
      milkTypeBadge.style.backgroundColor = m.packPrimary;
      milkTagline.textContent = m.tagline;
      milkTagline.style.color = m.packPrimary;
      milkDesc.textContent = m.description;
      pourBtn.style.backgroundColor = m.packPrimary;
      milkHighlights.innerHTML = m.highlights
        .map((h) => `<span class="flavor-note-chip">${h}</span>`)
        .join("");

      selectorGrid.querySelectorAll(".milk-card-btn").forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });

      if (animate && hasGSAP && !prefersReduced) {
        gsap.fromTo(
          cartonWrap,
          { y: -18, scale: 0.9, rotation: -6 },
          { y: 0, scale: 1, rotation: 0, duration: 0.52, ease: "back.out(1.6)" }
        );
      }
    }

    function emptyGlass(animate = true) {
      isFull = false;
      statusPill.textContent = "Ready to pour";
      pourBtnText.textContent = "POUR MILK";
      resetBtn.classList.add("d-none");
      if (hasGSAP && animate && !prefersReduced) {
        gsap.to(liquidGroup, {
          attr: { transform: "translate(0, 198)" },
          duration: 0.45,
          ease: "power2.inOut"
        });
      } else {
        liquidGroup.setAttribute("transform", "translate(0, 198)");
      }
    }

    function triggerMilkDrops() {
      if (!splashDots || !hasGSAP || prefersReduced) return;
      for (let i = 0; i < 8; i++) {
        const d = document.createElement("span");
        d.className = "milk-drop-pop";
        const sz = 5 + Math.random() * 8;
        d.style.width = `${sz}px`;
        d.style.height = `${sz}px`;
        d.style.left = `${45 + Math.random() * 30}px`;
        d.style.top = "38px";
        splashDots.appendChild(d);

        gsap.fromTo(
          d,
          { opacity: 1, y: 0, x: 0, scale: 0.7 },
          {
            opacity: 0,
            y: -(18 + Math.random() * 28),
            x: (Math.random() - 0.5) * 60,
            scale: 1.1,
            duration: 0.55 + Math.random() * 0.25,
            ease: "power2.out",
            delay: i * 0.09,
            onComplete: () => d.remove()
          }
        );
      }
    }

    function pourMilk() {
      if (isPouring) return;
      if (isFull) {
        emptyGlass(true);
        return;
      }
      isPouring = true;
      statusPill.textContent = `Pouring ${DATA.milkVarieties[currentIdx].shortLabel}…`;
      pourBtnText.textContent = "Pouring…";

      if (!hasGSAP || prefersReduced) {
        liquidGroup.setAttribute("transform", "translate(0, 26)");
        isFull = true;
        isPouring = false;
        statusPill.textContent = "Glass full! Enjoy every drop.";
        pourBtnText.textContent = "POUR AGAIN";
        resetBtn.classList.remove("d-none");
        return;
      }

      const milkStage = document.getElementById("milk-stage");
      const glassWrap = document.querySelector(".milk-glass-wrap");
      const streamSvg = document.getElementById("pour-stream-svg");
      const rippleEl = document.getElementById("pour-ripple");

      // Compute exact live geometry relative to #milk-stage
      gsap.set(cartonWrap, { x: 0, y: 0, rotation: 0 });
      const stageRect = milkStage.getBoundingClientRect();
      const glassRect = glassWrap.getBoundingClientRect();
      const cartonRect = cartonWrap.getBoundingClientRect();

      // Target glass opening center & interior pour bottom
      const glassCenterX = glassRect.left - stageRect.left + glassRect.width * 0.5;
      const glassRimY = glassRect.top - stageRect.top + glassRect.height * 0.085;
      const glassBottomY = glassRect.top - stageRect.top + glassRect.height * 0.88;

      // Sync SVG viewBox strictly to #milk-stage pixels
      if (streamSvg) {
        streamSvg.setAttribute("viewBox", `0 0 ${Math.round(stageRect.width)} ${Math.round(stageRect.height)}`);
      }

      // Compute how far to lift & slide carton so its tilted top-right spout sits right above-left of glass center
      const liftY = -(glassRect.height * 0.38);
      const desiredSpoutX = glassCenterX - Math.min(26, glassRect.width * 0.16);
      const currentSpoutRestX = cartonRect.left - stageRect.left + cartonRect.width * 0.72;
      const shiftX = desiredSpoutX - currentSpoutRestX - Math.min(18, cartonRect.width * 0.1);
      const tiltDeg = 52;

      const tl = gsap.timeline({
        onComplete: () => {
          isPouring = false;
          isFull = true;
          statusPill.textContent = "Glass full! Enjoy every drop.";
          pourBtnText.textContent = "POUR AGAIN";
          resetBtn.classList.remove("d-none");
        }
      });

      const streamWidth = Math.max(7, Math.min(11, glassRect.width * 0.08));
      streamPath.setAttribute("stroke-width", String(streamWidth));
      streamCore.setAttribute("stroke-width", String(Math.max(2.5, streamWidth * 0.32)));

      tl
        // Lift & tilt carton smoothly right beside the glass rim
        .to(cartonWrap, {
          y: liftY,
          x: shiftX,
          rotation: tiltDeg,
          duration: 0.56,
          ease: "power2.inOut"
        })
        // Read exact spout position after tilt and aim curved stream directly into glass center!
        .add(() => {
          const sR = milkStage.getBoundingClientRect();
          const cR = cartonWrap.getBoundingClientRect();
          const gR = glassWrap.getBoundingClientRect();

          // Tilted carton's spout sits right at its upper-right corner
          const sx = cR.right - sR.left - cR.width * 0.26;
          const sy = cR.top - sR.top + cR.height * 0.36;
          const gx = gR.left - sR.left + gR.width * 0.5;
          const gy = gR.top - sR.top + gR.height * 0.9;
          const rimY = gR.top - sR.top + gR.height * 0.14;

          const ctrlX = sx + (gx - sx) * 0.78;
          const ctrlY = sy + Math.max(6, (rimY - sy) * 0.22);
          const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${gx.toFixed(1)} ${gy.toFixed(1)}`;
          streamPath.setAttribute("d", d);
          streamCore.setAttribute("d", d);

          const len = streamPath.getTotalLength ? streamPath.getTotalLength() : 260;
          gsap.set([streamPath, streamCore], {
            strokeDasharray: len,
            strokeDashoffset: len,
            opacity: 1
          });
          gsap.set(streamCore, { opacity: 0.72 });

          if (rippleEl) {
            rippleEl.setAttribute("cx", String(gx.toFixed(1)));
            rippleEl.setAttribute("cy", String(gy.toFixed(1)));
            rippleEl.setAttribute("rx", String(Math.max(10, gR.width * 0.14)));
            rippleEl.setAttribute("ry", "3.5");
            gsap.set(rippleEl, { opacity: 0 });
          }
        })
        // Stream shoots out of spout into the glass
        .to([streamPath, streamCore], {
          strokeDashoffset: 0,
          duration: 0.34,
          ease: "power1.in"
        })
        // Ripple + splash pops & milk fills cleanly to the top
        .add(() => {
          triggerMilkDrops();
          if (rippleEl) {
            const gR = glassWrap.getBoundingClientRect();
            const sR = milkStage.getBoundingClientRect();
            const startY = gR.top - sR.top + gR.height * 0.88;
            const endY = gR.top - sR.top + gR.height * 0.19;
            gsap.fromTo(
              rippleEl,
              { attr: { cy: startY }, opacity: 0.9, scaleX: 0.7 },
              { attr: { cy: endY }, opacity: 0.95, scaleX: 1.25, duration: 1.5, ease: "power1.inOut" }
            );
          }
        })
        .to(liquidGroup, {
          attr: { transform: "translate(0, 26)" },
          duration: 1.5,
          ease: "power1.inOut"
        })
        .add(() => triggerMilkDrops(), "-=0.75")
        // Cut stream & ripple cleanly
        .to([streamPath, streamCore], {
          opacity: 0,
          duration: 0.22,
          ease: "power1.out"
        })
        .to(rippleEl || {}, { opacity: 0, duration: 0.18 }, "<")
        // Return carton upright
        .to(
          cartonWrap,
          {
            y: 0,
            x: 0,
            rotation: 0,
            duration: 0.56,
            ease: "back.out(1.2)"
          },
          "-=0.05"
        );
    }

    selectorGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-milk-idx]");
      if (!btn || isPouring) return;
      const idx = Number(btn.dataset.milkIdx);
      if (idx === currentIdx) return;
      currentIdx = idx;
      emptyGlass(true);
      applyMilk(DATA.milkVarieties[idx], idx, true);
    });

    pourBtn.addEventListener("click", pourMilk);
    resetBtn.addEventListener("click", () => {
      if (!isPouring) emptyGlass(true);
    });

    // Subtle floating droplets
    if (hasGSAP && !prefersReduced) {
      document.querySelectorAll(".milk-floating-droplet").forEach((drop, i) => {
        gsap.to(drop, {
          y: i % 2 === 0 ? -16 : 16,
          duration: 3 + i * 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    }

    applyMilk(DATA.milkVarieties[0], 0, false);
  }

  /* ===================================================================
     5. DAIRY PRODUCTS GALLERY — Filters, 3D Tilt & Modal
     =================================================================== */
  function initProductGallery() {
    const grid = document.getElementById("product-grid");
    const filters = document.getElementById("product-filters");
    const modalEl = document.getElementById("productModal");
    if (!grid || !filters) return;

    const modalImgPanel = document.getElementById("modal-img-panel");
    const modalImg = document.getElementById("modal-product-img");
    const modalViewToggle = document.getElementById("modal-view-toggle");
    const modalCat = document.getElementById("modal-product-cat");
    const modalTitle = document.getElementById("modal-product-title");
    const modalBrand = document.getElementById("modal-product-brand");
    const modalDesc = document.getElementById("modal-product-desc");
    const modalPairings = document.getElementById("modal-pairings");

    let activeModalProduct = null;
    const bsModal =
      modalEl && window.bootstrap ? bootstrap.Modal.getOrCreateInstance(modalEl) : null;

    function renderProducts(group = "all") {
      const list =
        group === "all"
          ? DATA.products
          : DATA.products.filter((p) => p.filterGroup === group);

      grid.innerHTML = list
        .map(
          (p) => `
        <div class="col-sm-6 col-lg-4 product-col">
          <article class="product-card" tabindex="0" role="button"
                   data-product-id="${p.id}"
                   aria-label="View details for ${p.brandName}">
            <div class="product-card-img-wrap">
              <img src="${p.image}" alt="${p.brandName}" />
              <span class="product-cat-badge">${p.category}</span>
            </div>
            <div class="product-card-body">
              <h3>${p.name}</h3>
              <p>${p.description}</p>
              <span class="product-card-link">
                <span>View Details</span>
                <i data-lucide="arrow-right" style="width:16px;height:16px;"></i>
              </span>
            </div>
          </article>
        </div>`
        )
        .join("");

      refreshIcons();
      grid.querySelectorAll(".product-card").forEach((card) => attachTilt(card, 6));

      if (hasGSAP && !prefersReduced) {
        gsap.fromTo(
          grid.querySelectorAll(".product-col"),
          { y: 22, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" }
        );
      }
    }

    function openProductModal(id) {
      const p = DATA.products.find((item) => item.id === id);
      if (!p || !bsModal) return;
      activeModalProduct = p;

      modalCat.textContent = p.category;
      modalTitle.textContent = p.name;
      modalBrand.textContent = p.brandName;
      modalDesc.textContent = p.longDescription;
      modalImg.src = p.image;
      modalImg.alt = p.brandName;
      modalImgPanel.classList.add("pack-mode");
      modalPairings.innerHTML = p.pairings
        .map((pair) => `<span class="flavor-note-chip">${pair}</span>`)
        .join("");

      if (p.servingImage) {
        modalViewToggle.classList.remove("d-none");
        modalViewToggle.querySelectorAll(".modal-view-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.view === "pack");
        });
      } else {
        modalViewToggle.classList.add("d-none");
      }

      bsModal.show();
    }

    if (modalViewToggle) {
      modalViewToggle.addEventListener("click", (e) => {
        const btn = e.target.closest(".modal-view-btn");
        if (!btn || !activeModalProduct) return;
        const view = btn.dataset.view;
        modalViewToggle.querySelectorAll(".modal-view-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        if (view === "serving" && activeModalProduct.servingImage) {
          modalImg.src = activeModalProduct.servingImage;
          modalImgPanel.classList.remove("pack-mode");
        } else {
          modalImg.src = activeModalProduct.image;
          modalImgPanel.classList.add("pack-mode");
        }
      });
    }

    filters.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;
      filters.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderProducts(pill.dataset.filter);
    });

    grid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-product-id]");
      if (card) openProductModal(card.dataset.productId);
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-product-id]");
        if (card) {
          e.preventDefault();
          openProductModal(card.dataset.productId);
        }
      }
    });

    renderProducts("all");
  }

  /* ===================================================================
     6. "WHAT'S YOUR AMUL MOOD?" INTERACTIVE MATCHER
     =================================================================== */
  function initMoodMatcher() {
    const section = document.getElementById("mood");
    const tabsEl = document.getElementById("mood-tabs");
    const kickerEl = document.getElementById("mood-kicker");
    const quoteEl = document.getElementById("mood-quote");
    const gridEl = document.getElementById("mood-items-grid");
    if (!section || !tabsEl || !gridEl) return;

    tabsEl.innerHTML = DATA.moods
      .map(
        (m, i) => `
      <button type="button"
              class="mood-tab ${i === 0 ? "active" : ""}"
              role="tab"
              aria-selected="${i === 0}"
              data-mood-idx="${i}"
              style="--mood-accent:${m.accent};">
        <span>${m.label}</span>
      </button>`
      )
      .join("");

    function renderMood(idx, animate = true) {
      const m = DATA.moods[idx];
      section.style.backgroundColor = m.bg;
      section.style.setProperty("--mood-accent", m.accent);
      if (kickerEl) kickerEl.style.color = m.accent;
      quoteEl.textContent = m.quote;

      tabsEl.querySelectorAll(".mood-tab").forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      const colClass = m.items.length === 3 ? "col-md-4" : "col-md-6 col-lg-5";
      gridEl.innerHTML = m.items
        .map(
          (item) => `
        <div class="${colClass}">
          <article class="mood-item-card">
            <div class="mood-item-img">
              <img src="${item.image}" alt="${item.name}" />
            </div>
            <div class="mood-item-body">
              <span class="mood-item-tag">${item.tag}</span>
              <h3>${item.name}</h3>
              <p>${item.caption}</p>
            </div>
          </article>
        </div>`
        )
        .join("");

      if (animate && hasGSAP && !prefersReduced) {
        gsap.fromTo(
          quoteEl,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        );
        gsap.fromTo(
          gridEl.querySelectorAll(".mood-item-card"),
          { opacity: 0, y: 26, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.48, stagger: 0.08, ease: "back.out(1.3)" }
        );
      }
    }

    tabsEl.addEventListener("click", (e) => {
      const tab = e.target.closest("[data-mood-idx]");
      if (!tab) return;
      renderMood(Number(tab.dataset.moodIdx), true);
    });

    renderMood(0, false);
  }

  /* ===================================================================
     7. SCROLL-TRIGGERED REVEALS & PARALLAX
     =================================================================== */
  function initScrollReveals() {
    if (!hasGSAP || typeof ScrollTrigger === "undefined" || prefersReduced) {
      return;
    }

    document.querySelectorAll(".reveal-up").forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.72,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          once: true
        }
      });
    });

    // Parallax inset splash in About section
    const inset = document.getElementById("about-inset-img");
    const collage = document.getElementById("about-collage");
    if (inset && collage) {
      gsap.to(inset, {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: collage,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6
        }
      });
    }
  }

  /* ===================================================================
     8. FRONTEND-VALIDATED CONTACT / ENQUIRY FORM
     =================================================================== */
  function initContactForm() {
    const form = document.getElementById("enquiry-form");
    const successCard = document.getElementById("contact-success");
    const successText = document.getElementById("contact-success-text");
    const sendAnotherBtn = document.getElementById("send-another-btn");
    if (!form || !successCard) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const phoneInput = document.getElementById("contact-phone");
    const messageInput = document.getElementById("contact-message");

    function setInvalid(el, bad) {
      el.classList.toggle("is-invalid", bad);
      return !bad;
    }

    function validateField(el) {
      const val = el.value.trim();
      if (el === nameInput) return setInvalid(el, val.length < 2);
      if (el === emailInput) {
        return setInvalid(el, !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val));
      }
      if (el === phoneInput) {
        const digits = val.replace(/\D/g, "");
        return setInvalid(el, digits.length < 7 || digits.length > 15);
      }
      if (el === messageInput) return setInvalid(el, val.length < 10);
      return true;
    }

    [nameInput, emailInput, phoneInput, messageInput].forEach((el) => {
      el.addEventListener("blur", () => validateField(el));
      el.addEventListener("input", () => {
        if (el.classList.contains("is-invalid")) validateField(el);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = [
        validateField(nameInput),
        validateField(emailInput),
        validateField(phoneInput),
        validateField(messageInput)
      ].every(Boolean);

      if (!ok) {
        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const msgVal = messageInput.value.trim();
      const firstName = nameVal.split(/\s+/)[0];

      const fullText = [
        `Hi Manushri, I reached out via Amul Productions!`,
        ``,
        `Name: ${nameVal}`,
        `Email: ${emailVal}`,
        `Phone: ${phoneVal}`,
        `Message: ${msgVal}`
      ].join("\n");

      const waUrl = `https://wa.me/917775000239?text=${encodeURIComponent(fullText)}`;
      const subject = `Amul Productions Enquiry from ${nameVal}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=kalemanushri1704@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullText)}`;
      const mailtoUrl = `mailto:kalemanushri1704@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullText)}`;

      const waLink = document.getElementById("success-wa-link");
      const gmailLink = document.getElementById("success-gmail-link");
      const mailtoLink = document.getElementById("success-mailto-link");
      if (waLink) waLink.href = waUrl;
      if (gmailLink) gmailLink.href = gmailUrl;
      if (mailtoLink) mailtoLink.href = mailtoUrl;

      successText.innerHTML = `Thanks, <strong>${firstName.replace(/</g, "&lt;")}</strong>! Tap <strong>Send on WhatsApp</strong> or <strong>Send via Gmail</strong> below to deliver your message straight to Manushri Kale with everything pre-filled.`;

      form.style.display = "none";
      successCard.style.display = "block";
      refreshIcons();
      if (hasGSAP && !prefersReduced) {
        gsap.fromTo(
          successCard,
          { opacity: 0, scale: 0.94, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: "back.out(1.4)" }
        );
      }
    });

    if (sendAnotherBtn) {
      sendAnotherBtn.addEventListener("click", () => {
        form.reset();
        form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
        successCard.style.display = "none";
        form.style.display = "block";
      });
    }
  }

  /* ===================================================================
     BOOT
     =================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    refreshIcons();
    initNavigation();
    initHeroAnimations();
    initIceCreamExperience();
    initMilkExperience();
    initProductGallery();
    initMoodMatcher();
    initScrollReveals();
    initContactForm();
  });
})();
