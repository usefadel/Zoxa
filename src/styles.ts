// styles.ts — Slide style data model + apply/capture helpers

export interface SlideStyle {
    bgType: 'color' | 'image' | 'video';
    bgColor: string;
    bgImage: string | null;
    bgVideo: string | null;
    fontColor: string;
    hAlign: 'left' | 'center' | 'right';
    vAlign: 'top' | 'middle' | 'bottom';
    shadowOpacity: number; // 0..100
    shadowBlur: number;    // px
    shadowColor: string;   // hex
    linesPerSlide: number; // 0 = disabled
}

export const DEFAULT_STYLE: SlideStyle = {
    bgType: 'color',
    bgColor: '#121212',
    bgImage: null,
    bgVideo: null,
    fontColor: '#ffffff',
    hAlign: 'center',
    vAlign: 'middle',
    shadowOpacity: 0,
    shadowBlur: 10,
    shadowColor: '#000000',
    linesPerSlide: 0,
};

const THEME_KEY = 'zoxa_theme_v1';

// Per-element style store (also readable from inline styles, but this is our source of truth)
const styleMap = new WeakMap<HTMLElement, SlideStyle>();

// ---------------------------------------------------------
// Helpers
// ---------------------------------------------------------
function hexToRgb(hex: string): [number, number, number] {
    hex = hex.replace('#', '').trim();
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    if (hex.length === 8) hex = hex.slice(0, 6);
    if (hex.length !== 6) return [0, 0, 0];
    const n = parseInt(hex, 16);
    if (isNaN(n)) return [0, 0, 0];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function ensureTextWrapper(slide: HTMLElement): HTMLElement {
    let wrap = slide.querySelector<HTMLElement>(':scope > .slide-text');
    if (wrap) return wrap;

    wrap = document.createElement('div');
    wrap.className = 'slide-text';

    const label = slide.querySelector<HTMLElement>(':scope > .slide-label');
    Array.from(slide.childNodes).forEach(node => {
        if (node === label) return;
        if (node.nodeType === 1 && (node as HTMLElement).classList.contains('slide-bg-video')) return;
        wrap!.appendChild(node);
    });
    slide.appendChild(wrap);
    return wrap;
}

// ---------------------------------------------------------
// Apply style to a slide (clone or real)
// ---------------------------------------------------------
export function applyStyle(slide: HTMLElement, s: SlideStyle, opts: { preview?: boolean } = {}): void {
    styleMap.set(slide, { ...s });

    slide.style.position = 'relative';
    slide.style.overflow = 'hidden';
    slide.style.color = s.fontColor;
    slide.style.textAlign = s.hAlign;

    // ----- Background -----
    if (s.bgType === 'image' && s.bgImage) {
        slide.style.backgroundImage = `url("${s.bgImage}")`;
        slide.style.backgroundSize = 'cover';
        slide.style.backgroundPosition = 'center';
        slide.style.backgroundColor = s.bgColor || '#000';
    } else if (s.bgType === 'color') {
        slide.style.backgroundImage = 'none';
        slide.style.backgroundColor = s.bgColor || '#000';
    }

    // ----- Video background -----
    let vid = slide.querySelector<HTMLVideoElement>(':scope > .slide-bg-video');
    if (s.bgType === 'video' && s.bgVideo) {
        if (!vid) {
            vid = document.createElement('video');
            vid.className = 'slide-bg-video';
            vid.muted = true;
            vid.loop = true;
            vid.autoplay = true;
            vid.setAttribute('playsinline', '');
            vid.style.cssText =
                'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;' +
                'z-index:0;pointer-events:none;';
            slide.prepend(vid);
        }
        if (vid.src !== s.bgVideo) vid.src = s.bgVideo;
        slide.style.backgroundImage = 'none';
        slide.style.backgroundColor = '#000';
    } else if (vid) {
        vid.remove();
    }

    // ----- Text wrapper (absolute positioning) -----
    const wrap = ensureTextWrapper(slide);
    wrap.style.position = 'absolute';
    wrap.style.left = '0';
    wrap.style.right = '0';
    wrap.style.zIndex = '1';
    wrap.style.padding = '1em';
    wrap.style.boxSizing = 'border-box';
    wrap.style.textAlign = s.hAlign;

    if (s.vAlign === 'top') {
        wrap.style.top = '0';
        wrap.style.bottom = 'auto';
        wrap.style.transform = '';
    } else if (s.vAlign === 'middle') {
        wrap.style.top = '50%';
        wrap.style.bottom = 'auto';
        wrap.style.transform = 'translateY(-50%)';
    } else {
        wrap.style.bottom = '0';
        wrap.style.top = 'auto';
        wrap.style.transform = '';
    }

    // ----- Shadow -----
    if (s.shadowOpacity > 0) {
        const [r, g, b] = hexToRgb(s.shadowColor);
        const a = s.shadowOpacity / 100;
        const dx = 2, dy = 2;
        const shadow = `${dx}px ${dy}px ${s.shadowBlur}px rgba(${r},${g},${b},${a})`;
        slide.style.textShadow = shadow;
        wrap.style.textShadow = shadow;
    } else {
        slide.style.textShadow = 'none';
        wrap.style.textShadow = 'none';
    }

    if (!opts.preview) {
        slide.dataset.zoxaStyled = '1';
    }
}

// ---------------------------------------------------------
// Capture a slide's current style (for populating controls)
// ---------------------------------------------------------
export function captureStyle(slide: HTMLElement | null): SlideStyle {
    if (!slide) return { ...DEFAULT_STYLE };

    const stored = styleMap.get(slide);
    if (stored) return { ...stored };

    // Fallback: read inline styles
    const cs = slide.style;
    const bgImageMatch = /url\("?([^")]+)"?\)/.exec(cs.backgroundImage || '');
    const vid = slide.querySelector<HTMLVideoElement>(':scope > .slide-bg-video');

    return {
        ...DEFAULT_STYLE,
        bgType: vid ? 'video' : bgImageMatch ? 'image' : 'color',
        bgImage: bgImageMatch ? bgImageMatch[1] : null,
        bgVideo: vid?.src || null,
        bgColor: cs.backgroundColor || DEFAULT_STYLE.bgColor,
        fontColor: cs.color || DEFAULT_STYLE.fontColor,
        hAlign: (cs.textAlign as SlideStyle['hAlign']) || 'center',
    };
}

// ---------------------------------------------------------
// Apply style to every .slide in a container
// ---------------------------------------------------------
export function applyStyleToAll(container: HTMLElement, s: SlideStyle): void {
    container.querySelectorAll<HTMLElement>('.slide').forEach(slide => {
        applyStyle(slide, s);
    });
}

// ---------------------------------------------------------
// Reflow slides per-section (preserves ع/ق/ج boundaries)
// Renumbers each section: ع 1, ع 2, … ; ق 1, ق 2, …
// ---------------------------------------------------------
export function reflowSlides(container: HTMLElement, n: number): void {
    if (!n || n < 1) return;

    const slides = Array.from(container.querySelectorAll<HTMLElement>(".slide"));
    if (slides.length === 0) return;

    type Section = { key: string; letter: string; lines: string[][] };
    const sections: Section[] = [];

    // Group slides by their label category (letter), keeping each section block separate
    slides.forEach(slide => {
        const labelEl = slide.querySelector<HTMLElement>(":scope > .slide-label");
        const labelText = labelEl?.textContent?.trim() || "";

        // Extract letter (first word) — e.g. "ع 1" → "ع"
        const letter = labelText.split(/\s+/)[0] || "";

        // Read text lines (inside .slide-text if wrapped, else slide minus label)
        const textHost =
            slide.querySelector<HTMLElement>(":scope > .slide-text") ||
            (() => {
                const clone = slide.cloneNode(true) as HTMLElement;
                clone.querySelectorAll(".slide-label, .slide-bg-video").forEach(e => e.remove());
                return clone;
            })();

        const html = textHost.innerHTML.replace(/<br\s*\/?>/gi, "\n");
        const tmp = document.createElement("div");
        tmp.innerHTML = html.replace(/\n/g, "<br>");
        const lines = tmp.innerHTML
            .split(/<br\s*\/?>/i)
            .map(l => l.trim())
            .filter(l => l.length > 0);

        if (lines.length === 0) return;

        // Concatenate into a running per-letter section
        const existing = sections.find(sec => sec.key === letter);
        if (existing) {
            existing.lines.push(lines);
        } else {
            sections.push({ key: letter, letter, lines: [lines] });
        }
    });

    // Rebuild container, reflowing each section's line pool by N
    container.innerHTML = "";

    sections.forEach(sec => {
        // Flatten all lines for this section (in original order)
        const allLines = sec.lines.flat();

        // Chunk by N
        const chunks: string[][] = [];
        for (let i = 0; i < allLines.length; i += n) {
            chunks.push(allLines.slice(i, i + n));
        }

        // Emit slides with renumbered labels
        chunks.forEach((chunk, idx) => {
            const btn = document.createElement("button");
            btn.className = "slide";
            const labelHTML = sec.letter
                ? `<div class="slide-label">${sec.letter} ${idx + 1}</div>`
                : "";
            btn.innerHTML = labelHTML + chunk.join("<br>");
            container.appendChild(btn);
        });
    });
}

// ---------------------------------------------------------
// Theme persistence
// ---------------------------------------------------------
export function saveTheme(s: SlideStyle): void {
    try {
        localStorage.setItem(THEME_KEY, JSON.stringify(s));
    } catch { /* ignore quota */ }
}

export function loadTheme(): SlideStyle | null {
    try {
        const raw = localStorage.getItem(THEME_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return { ...DEFAULT_STYLE, ...parsed };
    } catch {
        return null;
    }
}

export function clearTheme(): void {
    try { localStorage.removeItem(THEME_KEY); } catch { /* noop */ }
}