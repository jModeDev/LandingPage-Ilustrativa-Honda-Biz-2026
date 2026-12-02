document.addEventListener("DOMContentLoaded", () => {
  // 1. Scrolled header state & mobile drawer
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // 2. Interactive Dark Studio Inspector (costado.jpg, frente.jpg, trasera.jpg)
  const anatomyData = {
    motor: {
      src: "./assets/images/costado.jpg",
      alt: "Primer plano lateral del motor Honda PGM-FI, escape negro mate y amortiguador trasero rojo en estudio oscuro.",
      fx: 0.45,
      fy: 0.50,
      title: "Respuesta ágil con inyección electrónica",
      desc: "El motor monocilíndrico de 123,9 cm³ con inyección PGM-FI ofrece arranques inmediatos en frío y entrega lineal junto a la caja semiautomática de 4 marchas sin maneta de embrague.",
      spec: "9,2 CV a 7.500 rpm, torque de 1,04 kgf·m y arranque eléctrico."
    },
    suspension: {
      src: "./assets/images/costado.jpg",
      alt: "Detalle lateral del amortiguador trasero con espiral rojo y llanta trasera negra de la Honda Biz 2026.",
      fx: 0.81,
      fy: 0.25,
      title: "Espiral rojo y control en cada bache",
      desc: "El doble amortiguador trasero con espiral rojo absorbe imperfecciones del asfalto urbano y se integra visualmente con las franjas del carenado blanco perla.",
      spec: "Brazo oscilante con doble amortiguador y llanta trasera de aleación negra."
    },
    frente: {
      src: "./assets/images/frente.jpg",
      alt: "Vista frontal simétrica en estudio oscuro de la Honda Biz 2026 destacando el escudo blanco perla y la óptica principal.",
      fx: 0.50,
      fy: 0.30,
      title: "Presencia frontal limpia y óptica integrada",
      desc: "El escudo frontal en blanco perla enmarca la óptica principal, los guiños integrados y el emblema Honda central con un corte aerodinámico pensado para el tráfico urbano.",
      spec: "Carenado frontal aerodinámico con emblema Honda y tablero 100% digital detrás del manillar."
    },
    trasera: {
      src: "./assets/images/trasera.jpg",
      alt: "Vista tres cuartos trasera de la Honda Biz 2026 mostrando el conjunto óptico posterior y el asiento esculpido.",
      fx: 0.33,
      fy: 0.20,
      title: "Perfil deportivo y baúl bajo el asiento",
      desc: "El conjunto posterior integra iluminación nítida, agarradera de aluminio y acceso directo desde la llave al compartimiento bajo el asiento para guardar el casco.",
      spec: "Baúl integrado bajo asiento esculpido con apertura desde el tambor de llave."
    },
    escape: {
      src: "./assets/images/trasera.jpg",
      alt: "Detalle del escape negro mate y llanta de aleación oscura en la vista trasera de la Honda Biz 2026.",
      fx: 0.54,
      fy: 0.68,
      title: "Escape negro mate y llantas de aleación",
      desc: "La línea inferior en negro mate combina un protector térmico envolvente con llantas de aleación oscuras y frenado combinado CBS accionado desde los manillares.",
      spec: "Llantas de aleación de 17 pulgadas adelante, 14 pulgadas atrás y sistema CBS."
    }
  };

  const stageImg = document.getElementById("anatomy-stage-img");
  const hotspots = document.querySelectorAll(".hotspot[data-part]");
  const anatomyTabs = document.querySelectorAll(".anatomy-inspector [data-part]");
  const loupeImg = document.getElementById("loupe-img");
  const inspectorTitle = document.getElementById("inspector-title");
  const inspectorDesc = document.getElementById("inspector-desc");
  const inspectorSpec = document.getElementById("inspector-spec");

  const selectAnatomyPart = (partKey) => {
    const info = anatomyData[partKey];
    if (!info) return;

    if (stageImg) {
      if (stageImg.getAttribute("src") !== info.src) {
        stageImg.setAttribute("src", info.src);
      }
      stageImg.setAttribute("alt", info.alt);
    }

    hotspots.forEach((btn) => {
      const btnPart = btn.getAttribute("data-part");
      const btnPhoto = btn.getAttribute("data-photo");
      const active = btnPart === partKey;
      btn.hidden = btnPhoto !== info.src;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    anatomyTabs.forEach((tab) => {
      const active = tab.getAttribute("data-part") === partKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (loupeImg) {
      if (loupeImg.getAttribute("src") !== info.src) {
        loupeImg.setAttribute("src", info.src);
      }
      loupeImg.style.setProperty("--fx", String(info.fx));
      loupeImg.style.setProperty("--fy", String(info.fy));
    }
    if (inspectorTitle) inspectorTitle.textContent = info.title;
    if (inspectorDesc) inspectorDesc.textContent = info.desc;
    if (inspectorSpec) inspectorSpec.textContent = info.spec;
  };

  hotspots.forEach((btn) => {
    btn.addEventListener("click", () => selectAnatomyPart(btn.getAttribute("data-part")));
  });

  anatomyTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectAnatomyPart(tab.getAttribute("data-part")));
  });

  // 3. Interactive Color & Studio Photography Preview
  const swatchData = {
    blanco: {
      photo: "./assets/images/frente.jpg",
      alt: "Vista frontal de la Honda Biz 2026 destacando el carenado en color blanco perla.",
      color: "#FFFFFF",
      title: "Blanco Perla de estudio",
      hex: "#FFFFFF",
      desc: "Superficie limpia de alto contraste que amplifica la lectura del frente Honda y proyecta ligereza bajo luz natural o iluminación urbana nocturna."
    },
    rojo: {
      photo: "./assets/images/costado.jpg",
      alt: "Vista lateral de la Honda Biz 2026 destacando los espirales rojos y la franja lateral en rojo carmesí.",
      color: "#D61F26",
      title: "Rojo Carmesí deportivo",
      hex: "#D61F26",
      desc: "Acento focal presente en las franjas laterales del carenado, la pinza delantera del freno a disco y los espirales traseros para subrayar el pulso mecánico."
    },
    grafito: {
      photo: "./assets/images/trasera.jpg",
      alt: "Vista tres cuartos trasera de la Honda Biz 2026 destacando el escape negro mate, las llantas oscuras y el asiento grafito.",
      color: "#17191F",
      title: "Grafito Mate y Carbono",
      hex: "#17191F",
      desc: "Base estructural del asiento esculpido, la quilla inferior, el escape y las llantas de aleación negras que enmarcan el carenado blanco con sobriedad."
    }
  };

  const swatchButtons = document.querySelectorAll("[data-swatch]");
  const lightSculpture = document.getElementById("light-sculpture");
  const swatchPhoto = document.getElementById("swatch-photo");
  const swatchDot = document.getElementById("swatch-dot");
  const swatchTitle = document.getElementById("swatch-title");
  const swatchHex = document.getElementById("swatch-hex");
  const swatchDesc = document.getElementById("swatch-desc");

  swatchButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-swatch");
      const data = swatchData[key];
      if (!data) return;

      swatchButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      if (lightSculpture) {
        lightSculpture.setAttribute("data-active-swatch", key);
      }
      if (swatchPhoto) {
        swatchPhoto.setAttribute("src", data.photo);
        swatchPhoto.setAttribute("alt", data.alt);
      }
      if (swatchDot) swatchDot.style.backgroundColor = data.color;
      if (swatchTitle) swatchTitle.textContent = data.title;
      if (swatchHex) swatchHex.textContent = data.hex;
      if (swatchDesc) swatchDesc.textContent = data.desc;
    });
  });

  // 4. Urban Autonomy Calculator
  const kmSlider = document.getElementById("km-slider");
  const kmOutput = document.getElementById("km-output");
  const modeButtons = document.querySelectorAll("[data-mode]");
  const resDias = document.getElementById("res-dias");
  const resAutonomia = document.getElementById("res-autonomia");
  const resLitros = document.getElementById("res-litros");

  const modeEfficiency = {
    urbano: 45,
    mixto: 49,
    avenida: 53
  };

  let currentMode = "mixto";

  const updateSimulator = () => {
    if (!kmSlider) return;
    const kmPerDay = Number(kmSlider.value);
    const kmPerLiter = modeEfficiency[currentMode] || 49;
    const tankCapacity = 5.0;
    const rangeKm = Math.round(tankCapacity * kmPerLiter);
    const daysPerTank = Math.max(1, Math.round(rangeKm / kmPerDay));
    const monthlyLiters = ((kmPerDay * 22) / kmPerLiter).toFixed(1).replace(".", ",");

    if (kmOutput) kmOutput.textContent = `${kmPerDay} km/día`;
    if (resDias) resDias.textContent = `${daysPerTank} ${daysPerTank === 1 ? "día" : "días"}`;
    if (resAutonomia) resAutonomia.textContent = `${rangeKm} km`;
    if (resLitros) resLitros.textContent = `${monthlyLiters} L`;
  };

  if (kmSlider) {
    kmSlider.addEventListener("input", updateSimulator);
  }

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMode = btn.getAttribute("data-mode") || "mixto";
      modeButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-checked", String(active));
      });
      updateSimulator();
    });
  });

  updateSimulator();

  // 5. Specification Category Tabs
  const specTabs = document.querySelectorAll("[data-spec-tab]");
  const specGroups = document.querySelectorAll("[data-spec-group]");

  specTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-spec-tab");
      specTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });

      specGroups.forEach((group) => {
        group.hidden = group.getAttribute("data-spec-group") !== target;
      });
    });
  });

  // 6. Accessible Test-Ride Modal
  const modal = document.getElementById("modal-prueba");
  const openModalButtons = document.querySelectorAll("[data-open-modal]");
  const closeModalButton = document.getElementById("modal-close");
  const modalForm = document.getElementById("modal-form");
  const modalConfirmation = document.getElementById("modal-confirmation");
  const confirmationMessage = document.getElementById("confirmation-message");
  const modalDoneButton = document.getElementById("modal-done");
  const slotButtons = document.querySelectorAll("[data-slot]");
  const slotInput = document.getElementById("rider-timeslot");

  const resetModal = () => {
    if (modalForm) {
      modalForm.hidden = false;
      modalForm.reset();
    }
    if (modalConfirmation) modalConfirmation.hidden = true;
  };

  if (modal) {
    openModalButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        resetModal();
        modal.showModal();
      });
    });

    if (closeModalButton) {
      closeModalButton.addEventListener("click", () => modal.close());
    }

    if (modalDoneButton) {
      modalDoneButton.addEventListener("click", () => modal.close());
    }

    modal.addEventListener("click", (event) => {
      if (event.target === modal) modal.close();
    });
  }

  slotButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-slot") || "Mañana";
      if (slotInput) slotInput.value = val;
      slotButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-checked", String(active));
      });
    });
  });

  if (modalForm) {
    modalForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("rider-name");
      const cityInput = document.getElementById("rider-city");
      const riderName = nameInput && nameInput.value ? nameInput.value.trim() : "tu solicitud";
      const riderCity = cityInput && cityInput.value ? cityInput.value.trim() : "tu ciudad";
      const riderSlot = slotInput && slotInput.value ? slotInput.value.toLowerCase() : "mañana";

      if (confirmationMessage) {
        confirmationMessage.textContent = `Gracias, ${riderName}. Registramos tu solicitud en ${riderCity} para el turno ${riderSlot} con la Honda Biz 125 2026.`;
      }
      modalForm.hidden = true;
      if (modalConfirmation) modalConfirmation.hidden = false;
    });
  }

  // 7. Scroll-Driven 240-Frame Sequence
  const initScrollSequence = () => {
    const section = document.getElementById("secuencia");
    const canvas = document.getElementById("sequence-canvas");
    const veil = document.getElementById("sequence-veil");
    const overlay = section ? section.querySelector(".sequence-overlay") : null;
    const progressTrack = section ? section.querySelector(".sequence-progress-track") : null;
    const progressFill = document.getElementById("sequence-progress");
    const beats = Array.from(document.querySelectorAll(".seq-beat[data-beat]"));
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const TOTAL_FRAMES = 240;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames = new Array(TOTAL_FRAMES + 1).fill(null);
    const loadedFlags = new Array(TOTAL_FRAMES + 1).fill(false);

    let canvasCssWidth = 0;
    let canvasCssHeight = 0;
    let dpr = 1;
    let targetProgress = 0;
    let displayProgress = 0;
    let targetEnter = 0;
    let displayEnter = 0;
    let targetExit = 0;
    let displayExit = 0;
    let currentDrawnIndex = 1;
    let rafId = null;

    const framePath = (index) => `./assets/images/secuencia/frame_${String(index).padStart(4, "0")}.jpg`;

    const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

    const smoothstep = (edge0, edge1, x) => {
      const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const beatWindows = [
      [0.0, 0.06, 0.21, 0.26],
      [0.27, 0.33, 0.46, 0.51],
      [0.52, 0.58, 0.70, 0.75],
      [0.76, 0.82, 0.88, 0.94]
    ];

    const getNearestLoadedFrame = (targetIndex) => {
      if (loadedFlags[targetIndex] && frames[targetIndex]) {
        return { img: frames[targetIndex], index: targetIndex };
      }
      for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
        const down = targetIndex - offset;
        if (down >= 1 && loadedFlags[down] && frames[down]) {
          return { img: frames[down], index: down };
        }
        const up = targetIndex + offset;
        if (up <= TOTAL_FRAMES && loadedFlags[up] && frames[up]) {
          return { img: frames[up], index: up };
        }
      }
      return null;
    };

    const drawFrame = (img, frameProgress) => {
      if (!img || canvasCssWidth === 0 || canvasCssHeight === 0) return;

      const cw = canvasCssWidth;
      const ch = canvasCssHeight;
      const imgW = img.naturalWidth || 1920;
      const imgH = img.naturalHeight || 1080;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#07080a";
      ctx.fillRect(0, 0, cw, ch);

      if (cw >= ch) {
        const scale = Math.max(cw / imgW, ch / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const dx = (cw - drawW) * 0.5;
        const dy = (ch - drawH) * 0.5;
        ctx.drawImage(img, dx, dy, drawW, drawH);
      } else {
        const scale = Math.max(cw / imgW, (ch * 0.44) / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const focalX = 0.53 - frameProgress * 0.03;
        const dx = cw * 0.5 - drawW * focalX;
        const dy = ch * 0.43 - drawH * 0.5;
        ctx.drawImage(img, dx, dy, drawW, drawH);
      }
      ctx.restore();
    };

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasCssWidth = rect.width;
      canvasCssHeight = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      const fallback = getNearestLoadedFrame(currentDrawnIndex);
      if (fallback) {
        drawFrame(fallback.img, displayProgress);
      }
    };

    const updateBeats = (progress, enter) => {
      const enterGate = smoothstep(0.45, 0.98, enter);

      beats.forEach((beat, idx) => {
        const win = beatWindows[idx];
        if (!win) return;
        const [a, b, c, d] = win;
        const inAlpha = idx === 0 ? 1 : smoothstep(a, b, progress);
        const outAlpha = 1 - smoothstep(c, d, progress);
        const alpha = idx === 0 ? enterGate * outAlpha : inAlpha * outAlpha;
        const driftIn = idx === 0 ? enterGate : inAlpha;
        const yOffset = (1 - driftIn) * 18 - (1 - outAlpha) * 14;

        beat.style.opacity = alpha.toFixed(3);
        beat.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
        beat.classList.toggle("is-active", alpha >= 0.05);
        beat.setAttribute("aria-hidden", String(alpha < 0.05));
      });
    };

    const renderProgress = (progress, enter, exit) => {
      const targetIndex = clamp(Math.round(progress * (TOTAL_FRAMES - 1)) + 1, 1, TOTAL_FRAMES);
      currentDrawnIndex = targetIndex;

      const resolved = getNearestLoadedFrame(targetIndex);
      if (resolved) {
        drawFrame(resolved.img, progress);
      }

      const canvasScale = 1 + (1 - enter) * 0.035;
      const canvasAlpha = 0.15 + enter * 0.85;
      canvas.style.transform = `scale(${canvasScale.toFixed(4)})`;
      canvas.style.opacity = canvasAlpha.toFixed(3);

      if (veil) {
        const veilOpacity = clamp(Math.max((1 - enter) * 0.65, exit * 0.96), 0, 0.96);
        veil.style.opacity = veilOpacity.toFixed(3);
      }

      if (progressFill) {
        progressFill.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (progressTrack) {
        const trackAlpha = smoothstep(0.65, 1, enter) * (1 - smoothstep(0.88, 0.96, progress));
        progressTrack.style.opacity = trackAlpha.toFixed(3);
      }

      updateBeats(progress, enter);
    };

    const computeScrollTarget = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(1, section.offsetHeight - vh);
      targetProgress = clamp(-rect.top / scrollable, 0, 1);
      targetEnter = smoothstep(vh * 0.82, vh * 0.04, rect.top);
      const endScrubExit = smoothstep(0.88, 0.99, targetProgress);
      const postStickyExit = rect.bottom < vh ? smoothstep(vh, vh * 0.35, rect.bottom) : 0;
      targetExit = Math.max(endScrubExit, postStickyExit);
    };

    const tick = () => {
      const diffProg = targetProgress - displayProgress;
      const diffEnter = targetEnter - displayEnter;
      const diffExit = targetExit - displayExit;

      if (
        Math.abs(diffProg) < 0.0008 &&
        Math.abs(diffEnter) < 0.0008 &&
        Math.abs(diffExit) < 0.0008
      ) {
        displayProgress = targetProgress;
        displayEnter = targetEnter;
        displayExit = targetExit;
        renderProgress(displayProgress, displayEnter, displayExit);
        rafId = null;
        return;
      }

      displayProgress += diffProg * 0.18;
      displayEnter += diffEnter * 0.2;
      displayExit += diffExit * 0.2;
      renderProgress(displayProgress, displayEnter, displayExit);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const loadSingleFrame = (index) =>
      new Promise((resolve) => {
        if (frames[index]) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          frames[index] = img;
          loadedFlags[index] = true;
          if (index === 1 || Math.abs(index - currentDrawnIndex) <= 3) {
            renderProgress(displayProgress, displayEnter, displayExit);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = framePath(index);
      });

    const preloadSequence = async () => {
      await loadSingleFrame(1);
      if (prefersReducedMotion) return;

      const keyframes = [];
      for (let i = 16; i <= TOTAL_FRAMES; i += 15) {
        keyframes.push(i);
      }
      if (keyframes[keyframes.length - 1] !== TOTAL_FRAMES) {
        keyframes.push(TOTAL_FRAMES);
      }

      const remaining = [];
      const keySet = new Set([1, ...keyframes]);
      for (let i = 2; i <= TOTAL_FRAMES; i += 1) {
        if (!keySet.has(i)) remaining.push(i);
      }

      const queue = [...keyframes, ...remaining];
      let cursor = 0;
      const CONCURRENCY = 6;

      const worker = async () => {
        while (cursor < queue.length) {
          const nextIdx = queue[cursor];
          cursor += 1;
          await loadSingleFrame(nextIdx);
        }
      };

      const workers = [];
      for (let w = 0; w < CONCURRENCY; w += 1) {
        workers.push(worker());
      }
      await Promise.all(workers);
    };

    updateCanvasSize();
    if ("ResizeObserver" in window) {
      const resizeObs = new ResizeObserver(updateCanvasSize);
      resizeObs.observe(canvas);
    } else {
      window.addEventListener("resize", updateCanvasSize, { passive: true });
    }

    if (!prefersReducedMotion) {
      if (overlay) {
        overlay.classList.add("is-scroll-driven");
      }
      computeScrollTarget();
      displayProgress = targetProgress;
      displayEnter = targetEnter;
      displayExit = targetExit;
      renderProgress(displayProgress, displayEnter, displayExit);
      window.addEventListener(
        "scroll",
        () => {
          computeScrollTarget();
          scheduleTick();
        },
        { passive: true }
      );
    } else {
      displayEnter = 1;
      displayExit = 0;
    }

    preloadSequence();
  };

  initScrollSequence();
});
