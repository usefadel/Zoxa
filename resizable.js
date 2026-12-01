// resizable.js
console.log('Resizable.js loaded');

(function () {
    const body = document.body;

    const LIMITS = {
        // cssVar points to the width of the panel THIS handle controls
        left:   { min: 150, max: 700, cssVar: '--sidebar-left-w',  default: 350 }, // #rightside panel
        right:  { min: 120, max: 500, cssVar: '--sidebar-right-w', default: 200 }, // #leftside panel
        footer: { min: 40,  max: 300, cssVar: '--footer-h',        default: 50  },
    };

    let drag = null;

    function readVar(name, fallback) {
        const v = getComputedStyle(body).getPropertyValue(name).trim();
        return parseInt(v) || fallback;
    }

    function startDrag(e, type, el) {
        e.preventDefault();
        const cfg = LIMITS[type];
        drag = {
            type,
            el,
            cfg,
            startX: e.clientX,
            startY: e.clientY,
            startW: readVar(cfg.cssVar, cfg.default),
            // Detect which physical half this handle lives on ONCE at drag start.
            onRightSide: el.getBoundingClientRect().left +
                         el.getBoundingClientRect().width / 2 > window.innerWidth / 2,
        };
        el.classList.add('dragging');
        body.classList.add(type === 'footer' ? 'resizing-h' : 'resizing');
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
    }

    function onMove(e) {
        if (!drag) return;
        const { type, cfg, startX, startY, startW, onRightSide } = drag;
        let newW;

        if (type === 'footer') {
            // Footer handle sits at the TOP edge of the footer.
            // Dragging UP (smaller clientY) should GROW the footer.
            newW = startW - (e.clientY - startY);
        } else {
            // Sidebar handle:
            //   Panel on physical RIGHT: drag right (+Δx) → grow → +Δx
            //   Panel on physical LEFT : drag right (+Δx) → shrink → -Δx
            const deltaX = e.clientX - startX;
            newW = onRightSide ? startW + deltaX : startW - deltaX;
        }

        newW = Math.min(cfg.max, Math.max(cfg.min, newW));
        body.style.setProperty(cfg.cssVar, newW + 'px');
    }

    function onUp() {
        if (drag) {
            drag.el.classList.remove('dragging');
            body.classList.remove('resizing', 'resizing-h');
            drag = null;
        }
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        saveLayout();
    }

    // ---- Persistence (optional but handy) ----
    function saveLayout() {
        localStorage.setItem('zoxa-layout', JSON.stringify({
            leftW:   body.style.getPropertyValue('--sidebar-left-w'),
            rightW:  body.style.getPropertyValue('--sidebar-right-w'),
            footerH: body.style.getPropertyValue('--footer-h'),
        }));
    }

    function restoreLayout() {
        try {
            const s = JSON.parse(localStorage.getItem('zoxa-layout') || '{}');
            if (s.leftW)   body.style.setProperty('--sidebar-left-w',  s.leftW);
            if (s.rightW)  body.style.setProperty('--sidebar-right-w', s.rightW);
            if (s.footerH) body.style.setProperty('--footer-h',        s.footerH);
        } catch (_) {}
    }

    // ---- Bind handles ----
    const bind = (id, type) => {
        const el = document.getElementById(id);
        if (!el) {
            console.warn(`[resizable] missing #${id}`);
            return;
        }
        el.addEventListener('pointerdown', (e) => startDrag(e, type, el));

        // Double-click to reset this handle to default
        el.addEventListener('dblclick', () => {
            const cfg = LIMITS[type];
            body.style.setProperty(cfg.cssVar, cfg.default + 'px');
            saveLayout();
        });
    };

    bind('resizerLeft',  'left');   // controls #rightside panel (physical LEFT)
    bind('resizerRight', 'right');  // controls #leftside  panel (physical RIGHT)
    bind('resizerFooter', 'footer');

    restoreLayout();
})();