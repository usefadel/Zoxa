let currentIndex = 0;

let liveWindow: Window | null = null;
let previewSyncObserver: MutationObserver | null = null;
let monitorWindow: Window | null = null;

// ==========================================
// 1. LIVE VIEW (Projector) LOGIC
// ==========================================

export function openLiveWindow() {
    if (liveWindow && !liveWindow.closed) {
        liveWindow.focus();
        syncLiveWindow();
        return;
    }
    const url = new URL('./screens/view.html', window.location.href).toString();
    liveWindow = window.open(url, 'LiveViewWindow', 'width=1920,height=1080');
    
    if (liveWindow) {
        liveWindow.focus();
        setTimeout(() => syncLiveWindow(), 500);
    }
}

export function syncLiveWindow() {
    if (!liveWindow || liveWindow.closed) return;
    
    const previewWin = document.getElementById('previewWin');
    if (!previewWin) return;

    const activeSlide = document.querySelector('.slide.active') as HTMLElement;
    const bgImage = activeSlide?.style.backgroundImage || previewWin.style.backgroundImage || 'none';
    const bgColor = activeSlide?.style.backgroundColor || previewWin.style.backgroundColor || '#000';
    const textColor = activeSlide?.style.color || previewWin.style.color || '#fff';

    liveWindow.postMessage({
        type: 'UPDATE_VIEW',
        content: previewWin.innerHTML,
        bgImage: bgImage,
        bgColor: bgColor,
        textColor: textColor
    }, '*');
}

// This observer watches the preview window. If you add a logo or background via Quick Actions, it instantly syncs to the live view.
function installPreviewSyncObserver() {
    const previewWin = document.getElementById('previewWin');
    if (!previewWin) return;

    if (previewSyncObserver) {
        previewSyncObserver.disconnect();
    }

    previewSyncObserver = new MutationObserver(() => {
        if (liveWindow && !liveWindow.closed) {
            syncLiveWindow();
        }
    });

    previewSyncObserver.observe(previewWin, {
        childList: true,
        subtree: true,
        attributes: true,
        characterData: true,
    });
}


// ==========================================
// 2. MONITOR WINDOW (Stage) LOGIC
// ==========================================

export function openMonitorWindow() {
    if (monitorWindow && !monitorWindow.closed) {
        monitorWindow.focus();
        return;
    }
    const url = new URL('./screens/moniter.html', window.location.href).toString();
    monitorWindow = window.open(url, 'MonitorWindow', 'width=1024,height=768');
    
    if (monitorWindow) {
        monitorWindow.focus();
        setTimeout(() => updateMonitorContent(), 500);
    }
}

export function updateMonitorContent() {
    if (!monitorWindow || monitorWindow.closed) return;

    const slides = getSlides();
    if (slides.length === 0) return;

    const getCleanText = (slide: HTMLElement | undefined) => {
        if (!slide) return '—';
        
        // 1. Clone the slide so we don't break the main app
        const clone = slide.cloneNode(true) as HTMLElement;
        
        // 2. Remove the label
        const label = clone.querySelector('.slide-label');
        if (label) label.remove();
        
        // 3. Convert <br> tags to actual spaces/newlines before getting the text
        let html = clone.innerHTML;
        html = html.replace(/<br\s*\/?>/gi, '\n'); // Replace <br> with newline
        
        // 4. Use a temporary div to extract the text cleanly
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        
        // 5. Return the text, trimming only the very edges
        return tempDiv.textContent?.trim() || '—';
    };

    const currentSlideText = getCleanText(slides[currentIndex]);
    const nextSlideText = getCleanText(slides[currentIndex + 1]);

    monitorWindow.postMessage({
        type: 'UPDATE_MONITOR',
        current: currentSlideText,
        next: nextSlideText
    }, '*');
}

// ==========================================
// 3. CORE SLIDE NAVIGATION
// ==========================================

export function getSlides(): HTMLElement[] {
    const slidesContainer = document.getElementById('slides');
    return slidesContainer ? Array.from(slidesContainer.querySelectorAll<HTMLElement>('.slide')) : [];
}

export function goToSlide(index: number): void {
    const slides = getSlides();
    if (slides.length === 0) return;

    if (index < 0) index = 0;
    if (index >= slides.length) index = slides.length - 1;
    currentIndex = index;

    slides.forEach((s, i) => {
        s.classList.toggle('active', i === currentIndex);
    });

    const previewWin = document.getElementById('previewWin');
    const currentSlide = slides[currentIndex];
    
    if (previewWin && currentSlide) {
        previewWin.innerHTML = currentSlide.innerHTML;
        
        // Sync both windows instantly
        syncLiveWindow();
        updateMonitorContent();
    }
}

export function nextSlide(): void {
    goToSlide(currentIndex + 1);
}

export function prevSlide(): void {
    goToSlide(currentIndex - 1);
}

export function setupSlideClicks() {
    const slidesContainer = document.getElementById('slides');
    
    slidesContainer?.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;
        const clickedSlide = target.closest('.slide') as HTMLElement | null;
        
        if (!clickedSlide) return;

        const slides = getSlides();
        const clickedIndex = slides.indexOf(clickedSlide);
        
        if (clickedIndex !== -1) {
            goToSlide(clickedIndex);
        }
    });

    installPreviewSyncObserver();
}