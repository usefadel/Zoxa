/** @format */

// editor.ts — Full editor wiring with staged style model + live preview

import { getSlides, goToSlide, syncLiveWindow } from "./slides.js";
import {
    type SlideStyle,
    DEFAULT_STYLE,
    applyStyle,
    applyStyleToAll,
    captureStyle,
    reflowSlides,
    saveTheme,
    loadTheme,
} from "./styles.js";

// ---------------------------------------------------------
// Inject minimal CSS once
// ---------------------------------------------------------
function injectEditorCSS(): void {
    if (document.getElementById("__zoxa_editor_css")) return;
    const st = document.createElement("style");
    st.id = "__zoxa_editor_css";
    st.textContent = `
        .slide-bg-video { display: block; }
        .slide-text { color: inherit; }
        .active-align { outline: 2px solid #00ff88; outline-offset: -2px; }
        .editor-preview-slide {
            width: 100% !important;
            height: 220px !important;
            margin: 0 !important;
            border-radius: 6px !important;
            box-sizing: border-box;
        }
    `;
    document.head.appendChild(st);
}

// ---------------------------------------------------------
// Module-level state
// ---------------------------------------------------------
let staged: SlideStyle = { ...DEFAULT_STYLE };

const el = <T extends HTMLElement = HTMLElement>(id: string) =>
    document.getElementById(id) as T | null;

// ---------------------------------------------------------
// Handle image OR video file → staged
// ---------------------------------------------------------
function handleBackgroundFile(file: File): void {
    const reader = new FileReader();
    reader.onload = (ev) => {
        const url = ev.target?.result as string;
        if (file.type.startsWith("video/")) {
            staged.bgType = "video";
            staged.bgVideo = url;
            staged.bgImage = null;
        } else {
            staged.bgType = "image";
            staged.bgImage = url;
            staged.bgVideo = null;
        }
        renderPreview();
    };
    reader.readAsDataURL(file);
}

// ---------------------------------------------------------
// Populate controls from a style object
// ---------------------------------------------------------
function writeControlsFromStyle(s: SlideStyle): void {
    const bgColor = el<HTMLInputElement>("background-color");
    const bgManual = el<HTMLInputElement>("bgManual");
    const fontColor = el<HTMLInputElement>("font-color");
    const fontManual = el<HTMLInputElement>("fontClrManual");
    const shadow = el<HTMLInputElement>("textShadow");
    const shadowP = el("textShadowInput");
    const blur = el<HTMLInputElement>("blurShadow");
    const colorShadow = el<HTMLInputElement>("colorShadow");
    const lines = el<HTMLInputElement>("nmbrOfLinesInput");

    if (bgColor) bgColor.value = s.bgColor.slice(0, 7);
    if (bgManual) bgManual.value = s.bgColor;
    if (fontColor) fontColor.value = s.fontColor.slice(0, 7);
    if (fontManual) fontManual.value = s.fontColor;
    if (shadow) shadow.value = String(s.shadowOpacity);
    if (shadowP) shadowP.textContent = String(s.shadowOpacity);
    if (blur) blur.value = String(s.shadowBlur);
    if (colorShadow) colorShadow.value = s.shadowColor.slice(0, 7);
    if (lines) lines.value = s.linesPerSlide > 0 ? String(s.linesPerSlide) : "";

    // Highlight active alignment button
    document
        .querySelectorAll(".active-align")
        .forEach((b) => b.classList.remove("active-align"));
    const key = `${s.hAlign}-${s.vAlign}`;
    const alignMap: Record<string, string> = {
        "left-middle": "leftAlign",
        "right-middle": "rightAlign",
        "center-middle": "middleALign",
        "left-top": "leftTopAlign",
        "center-top": "middleTopALign",
        "right-top": "rightTopAlign",
        "left-bottom": "leftBottomALign",
        "center-bottom": "middleBottomAlign",
        "right-bottom": "rightBottomAlign",
    };
    const btnId = alignMap[key];
    if (btnId) el(btnId)?.classList.add("active-align");
}

// ---------------------------------------------------------
// Render preview clone in #showSelectedSlide
// ---------------------------------------------------------
function renderPreview(): void {
    const host = el("showSelectedSlide");
    if (!host) return;

    host.style.cssText =
        "min-height:220px;border-radius:8px;overflow:hidden;background:#000;" +
        "position:relative;margin-bottom:12px;";

    const active = document.querySelector<HTMLElement>(".slide.active");
    host.innerHTML = "";

    if (!active) {
        host.innerHTML =
            '<p style="color:#888;text-align:center;padding:40px;">اختر شريحة لتعديلها</p>';
        return;
    }

    const clone = active.cloneNode(true) as HTMLElement;
    clone.classList.remove("active");
    clone.classList.add("editor-preview-slide");
    host.appendChild(clone);
    applyStyle(clone, staged, { preview: true });
}

// ---------------------------------------------------------
// Capture active slide style → controls → preview
// ---------------------------------------------------------
function refreshEditorPreview(): void {
    const active = document.querySelector<HTMLElement>(".slide.active");
    staged = captureStyle(active);
    writeControlsFromStyle(staged);
    renderPreview();
}

// ---------------------------------------------------------
// Wire alignment buttons
// ---------------------------------------------------------
function wireAlignment(): void {
    const map: Array<[string, SlideStyle["hAlign"], SlideStyle["vAlign"]]> = [
        ["leftAlign", "left", "middle"],
        ["rightAlign", "right", "middle"],
        ["middleALign", "center", "middle"],
        ["leftTopAlign", "left", "top"],
        ["middleTopALign", "center", "top"],
        ["rightTopAlign", "right", "top"],
        ["leftBottomALign", "left", "bottom"],
        ["middleBottomAlign", "center", "bottom"],
        ["rightBottomAlign", "right", "bottom"],
    ];
    map.forEach(([id, h, v]) => {
        el(id)?.addEventListener("click", () => {
            staged.hAlign = h;
            staged.vAlign = v;
            writeControlsFromStyle(staged);
            renderPreview();
        });
    });
}

// ---------------------------------------------------------
// Main entry
// ---------------------------------------------------------
export function editorSettings(): void {
    injectEditorCSS();

    const chooseClrBtn = el("chooseClrBtn");
    const chooseImagebtn = el("chooseImagebtn");
    const bgColorSelector = el("bgColorSelector");
    const imgSelector = el("imgSelector");
    const DropZone = el("DropZone");
    const fileChoose = el<HTMLInputElement>("fileChoose");

    // --- Tabs ---
    chooseClrBtn?.addEventListener("click", () => {
        bgColorSelector?.classList.remove("hidden");
        imgSelector?.classList.add("hidden");
        staged.bgType = "color";
        renderPreview();
    });
    chooseImagebtn?.addEventListener("click", () => {
        imgSelector?.classList.remove("hidden");
        bgColorSelector?.classList.add("hidden");
        if (staged.bgType === "color") staged.bgType = "image";
        renderPreview();
    });

    // --- Background color ---
    el<HTMLInputElement>("background-color")?.addEventListener("input", (e) => {
        const v = (e.target as HTMLInputElement).value;
        staged.bgColor = v;
        staged.bgType = "color";
        staged.bgImage = null;
        staged.bgVideo = null;
        const m = el<HTMLInputElement>("bgManual");
        if (m) m.value = v;
        renderPreview();
    });
    el<HTMLInputElement>("bgManual")?.addEventListener("input", (e) => {
        const v = (e.target as HTMLInputElement).value.trim();
        if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(v)) {
            staged.bgColor = v;
            staged.bgType = "color";
            staged.bgImage = null;
            staged.bgVideo = null;
            const c = el<HTMLInputElement>("background-color");
            if (c) c.value = v.slice(0, 7);
            renderPreview();
        }
    });

    // --- Font color ---
    el<HTMLInputElement>("font-color")?.addEventListener("input", (e) => {
        const v = (e.target as HTMLInputElement).value;
        staged.fontColor = v;
        const m = el<HTMLInputElement>("fontClrManual");
        if (m) m.value = v;
        renderPreview();
    });
    el<HTMLInputElement>("fontClrManual")?.addEventListener("input", (e) => {
        const v = (e.target as HTMLInputElement).value.trim();
        if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(v)) {
            staged.fontColor = v;
            const c = el<HTMLInputElement>("font-color");
            if (c) c.value = v.slice(0, 7);
            renderPreview();
        }
    });

    // --- Text shadow ---
    el<HTMLInputElement>("textShadow")?.addEventListener("input", (e) => {
        const v = parseInt((e.target as HTMLInputElement).value, 10) || 0;
        staged.shadowOpacity = v;
        const p = el("textShadowInput");
        if (p) p.textContent = String(v);
        renderPreview();
    });
    el<HTMLInputElement>("blurShadow")?.addEventListener("input", (e) => {
        const v = parseInt((e.target as HTMLInputElement).value, 10);
        staged.shadowBlur = isNaN(v) ? 10 : v;
        renderPreview();
    });
    el<HTMLInputElement>("colorShadow")?.addEventListener("input", (e) => {
        staged.shadowColor = (e.target as HTMLInputElement).value;
        renderPreview();
    });

    // --- Lines per slide (staged only; applied on submit) ---
    el<HTMLInputElement>("nmbrOfLinesInput")?.addEventListener("input", (e) => {
        const v = parseInt((e.target as HTMLInputElement).value, 10);
        staged.linesPerSlide = isNaN(v) || v < 1 ? 0 : v;
    });

    // --- File drop zone ---
    DropZone?.addEventListener("click", () => fileChoose?.click());

    fileChoose?.addEventListener("change", (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) handleBackgroundFile(file);
    });

    DropZone?.addEventListener("dragover", (e) => {
        e.preventDefault();
        DropZone.style.borderColor = "#00ff88";
    });
    DropZone?.addEventListener("dragleave", () => {
        DropZone.style.borderColor = "#888";
    });
    DropZone?.addEventListener("drop", (e) => {
        e.preventDefault();
        DropZone.style.borderColor = "#888";
        const file = e.dataTransfer?.files?.[0];
        if (
            file &&
            (file.type.startsWith("image/") || file.type.startsWith("video/"))
        ) {
            handleBackgroundFile(file);
        }
    });

    wireAlignment();

    // --- Submit buttons ---
    el("submitForThisSongonly")?.addEventListener("click", () => {
        const container = document.getElementById("slides");
        if (!container) return;

        if (staged.linesPerSlide > 0) {
            reflowSlides(container, staged.linesPerSlide);
        }
        applyStyleToAll(container, staged);

        goToSlide(0);
        syncLiveWindow();
    });

    el("submitAsTheme")?.addEventListener("click", () => {
        const container = document.getElementById("slides");
        if (!container) return;

        if (staged.linesPerSlide > 0) {
            reflowSlides(container, staged.linesPerSlide);
        }
        applyStyleToAll(container, staged);
        saveTheme(staged);

        goToSlide(0);
        syncLiveWindow();
    });

    // --- Auto-refresh preview when the active slide changes ---
    const slidesContainer = document.getElementById("slides");
    if (slidesContainer) {
        const activeObserver = new MutationObserver(() => {
            refreshEditorPreview();
        });
        activeObserver.observe(slidesContainer, {
            subtree: true,
            attributes: true,
            attributeFilter: ["class"],
        });
    }

    // --- Auto-apply saved theme to newly-loaded slides ---
    const savedTheme = loadTheme();
    if (savedTheme && slidesContainer) {
        let reflowTimer: number | null = null;
        // Track the slide-array signature we already reflowed,
        // so we don't re-reflow the same batch.
        let lastReflowedSignature = "";

        const applyThemeBatch = () => {
            const slides = Array.from(
                slidesContainer.querySelectorAll<HTMLElement>(".slide"),
            );
            if (slides.length === 0) return;

            // Signature = slide count + first-slide text — changes when a new song loads
            const firstText =
                slides[0].querySelector<HTMLElement>(":scope > .slide-text")
                    ?.innerHTML ?? slides[0].innerHTML;
            const signature = `${slides.length}::${firstText.slice(0, 80)}`;

            // 1) Reflow ONCE per new batch
            if (
                savedTheme.linesPerSlide > 0 &&
                signature !== lastReflowedSignature
            ) {
                reflowSlides(slidesContainer, savedTheme.linesPerSlide);
                lastReflowedSignature = signature;
            }

            // 2) Apply visual style to every slide not styled yet
            slidesContainer
                .querySelectorAll<HTMLElement>(".slide")
                .forEach((s) => {
                    if (!s.dataset.zoxaStyled) {
                        applyStyle(s, savedTheme);
                    }
                });

            // 3) Ensure something is active so preview/monitor stay sane
            const active =
                slidesContainer.querySelector<HTMLElement>(".slide.active");
            if (!active && slidesContainer.querySelector(".slide")) {
                goToSlide(0);
            }
            syncLiveWindow();
        };

        const themeObserver = new MutationObserver(() => {
            if (reflowTimer !== null) window.clearTimeout(reflowTimer);
            reflowTimer = window.setTimeout(applyThemeBatch, 60); // debounce
        });
        themeObserver.observe(slidesContainer, { childList: true });
    }

    // --- Public API for nav handler ---
    (window as any).openEditor = () => {
        document.getElementById("editorView")?.classList.remove("hidden");
        document.getElementById("slides")?.classList.add("hidden");
        refreshEditorPreview();
    };
    (window as any).closeEditor = () => {
        document.getElementById("editorView")?.classList.add("hidden");
        document.getElementById("slides")?.classList.remove("hidden");
    };
    (window as any).refreshEditorPreview = refreshEditorPreview;

    // If editor is visible on load or becomes visible later, refresh
    const editorView = document.getElementById("editorView");
    if (editorView) {
        const visObs = new MutationObserver(() => {
            if (!editorView.classList.contains("hidden")) refreshEditorPreview();
        });
        visObs.observe(editorView, {
            attributes: true,
            attributeFilter: ["class"],
        });
    }
}
