let currentLogoUrl: string | null = null;

export function quickAction() {

    // ==========================================
    // 1. ADD CHURCH LOGO (Drag, Drop, and Click)
    // ==========================================
    const addChurchLogoBtn = document.getElementById('addChurchLogo');
    const addLogoModal = document.getElementById('addlogo');
    const closeLogoBtn = document.getElementById('closeLogoBtn');
    const logoDropZone = document.getElementById('logoDropZone');
    const logoFileInput = document.getElementById('logoFileInput') as HTMLInputElement;

    addChurchLogoBtn?.addEventListener('click', () => addLogoModal?.classList.remove('hidden'));
    closeLogoBtn?.addEventListener('click', () => addLogoModal?.classList.add('hidden'));

    logoDropZone?.addEventListener('click', () => logoFileInput?.click());

    logoFileInput?.addEventListener('change', (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) processLogo(file);
    });

    logoDropZone?.addEventListener('dragover', (e) => { e.preventDefault(); logoDropZone.style.borderColor = '#00ff88'; });
    logoDropZone?.addEventListener('dragleave', () => { logoDropZone.style.borderColor = '#888'; });
    logoDropZone?.addEventListener('drop', (e) => {
        e.preventDefault();
        logoDropZone.style.borderColor = '#888';
        const file = e.dataTransfer?.files[0];
        if (file && file.type.startsWith('image/')) processLogo(file);
    });

    function processLogo(file: File) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            currentLogoUrl = ev.target?.result as string;
            const previewWin = document.getElementById('previewWin');
            if (previewWin) {
                previewWin.style.backgroundImage = `url(${currentLogoUrl})`;
                previewWin.style.backgroundSize = '60px';
                previewWin.style.backgroundRepeat = 'no-repeat';
                previewWin.style.backgroundPosition = 'top left';
            }
            addLogoModal?.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    }


    // ==========================================
    // 2. ADD BACKGROUND (Global, Drag, Drop, Click)
    // ==========================================
    const addBgBtn = document.getElementById('addBg');
    const addBgModal = document.getElementById('addBgModal');
    const closeBgBtn = document.getElementById('closeBgBtn');
    const bgDropZone = document.getElementById('bgDropZone');
    const bgFileInput = document.getElementById('bgFileInput') as HTMLInputElement;

    addBgBtn?.addEventListener('click', () => addBgModal?.classList.remove('hidden'));
    closeBgBtn?.addEventListener('click', () => addBgModal?.classList.add('hidden'));

    bgDropZone?.addEventListener('click', () => bgFileInput?.click());

    bgFileInput?.addEventListener('change', (e) => {
        const file = (e.target as HTMLInputElement).files?.[0];
        if (file) processBackground(file);
    });

    bgDropZone?.addEventListener('dragover', (e) => { e.preventDefault(); bgDropZone.style.borderColor = '#00ff88'; });
    bgDropZone?.addEventListener('dragleave', () => { bgDropZone.style.borderColor = '#888'; });
    bgDropZone?.addEventListener('drop', (e) => {
        e.preventDefault();
        bgDropZone.style.borderColor = '#888';
        const file = e.dataTransfer?.files[0];
        if (file && file.type.startsWith('image/')) processBackground(file);
    });

    function processBackground(file: File) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            const bgUrl = ev.target?.result as string;

            const allSlides = document.querySelectorAll<HTMLElement>('.slide');
            allSlides.forEach(slide => {
                slide.style.backgroundImage = `url(${bgUrl})`;
                slide.style.backgroundSize = 'cover';
                slide.style.backgroundPosition = 'center';
                slide.style.color = '#fff';
                slide.style.textShadow = '1px 1px 3px #000';
            });

            const previewWin = document.getElementById('previewWin');
            if (previewWin) {
                previewWin.style.backgroundImage = `url(${bgUrl})`;
                previewWin.style.backgroundSize = 'cover';
            }

            addBgModal?.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    }


    // ==========================================
    // 3. REMOVE BACKGROUND
    // ==========================================
    const removeBgBtn = document.getElementById('removeBg');
    const removeBgModal = document.getElementById('removeBgModal');
    const closeRemoveBgBtn = document.getElementById('closeRemoveBgBtn');
    const confirmRemoveBgBtn = document.getElementById('confirmRemoveBgBtn');

    removeBgBtn?.addEventListener('click', () => removeBgModal?.classList.remove('hidden'));
    closeRemoveBgBtn?.addEventListener('click', () => removeBgModal?.classList.add('hidden'));

    confirmRemoveBgBtn?.addEventListener('click', () => {
        const allSlides = document.querySelectorAll<HTMLElement>('.slide');
        allSlides.forEach(slide => {
            slide.style.backgroundImage = 'none';
            slide.style.backgroundColor = '#121212';
            slide.style.textShadow = 'none';
        });

        const previewWin = document.getElementById('previewWin');
        if (previewWin) previewWin.style.backgroundImage = 'none';

        removeBgModal?.classList.add('hidden');
    });


    // ==========================================
    // 4. COUNTDOWN TIMER (Auto-updating preview)
    // ==========================================
    const addCountdownBtn = document.getElementById('addCountdown');
    const countdownModal = document.getElementById('addCountDownModal');
    const closeCountdownBtn = document.getElementById('closeBtn');
    const startCountdownBtn = document.getElementById('countdownClose');
    const countdownInput = document.getElementById('countdown') as HTMLInputElement;
    let countdownInterval: number | null = null;

    addCountdownBtn?.addEventListener('click', () => countdownModal?.classList.remove('hidden'));
    closeCountdownBtn?.addEventListener('click', () => countdownModal?.classList.add('hidden'));

    startCountdownBtn?.addEventListener('click', () => {
        const minutes = parseInt(countdownInput?.value || "5", 10);
        if (isNaN(minutes) || minutes <= 0) return;

        countdownModal?.classList.add('hidden');
        if (countdownInterval) clearInterval(countdownInterval);

        let totalSeconds = minutes * 60;
        const slidesContainer = document.getElementById('slides');
        const previewWin = document.getElementById('previewWin');

        if (slidesContainer) {
            slidesContainer.innerHTML = "";
            const timerSlide = document.createElement('button');
            timerSlide.className = 'slide active';
            timerSlide.style.cssText = "width: 100%; height: 300px; font-size: 5rem; font-weight: bold; color: #00ff88; background-color: #121212; border: none;";

            const formatTime = (secs: number) => {
                const m = Math.floor(secs / 60).toString().padStart(2, "0");
                const s = (secs % 60).toString().padStart(2, "0");
                return `${m}:${s}`;
            };

            const initialTime = formatTime(totalSeconds);
            timerSlide.innerText = initialTime;
            slidesContainer.appendChild(timerSlide);

            // Force the preview to show the initial time immediately
            if (previewWin) {
                previewWin.innerHTML = initialTime;
                previewWin.style.color = '#00ff88';
            }

            countdownInterval = window.setInterval(() => {
                totalSeconds -= 1;
                const currentTime = formatTime(totalSeconds);

                timerSlide.innerText = currentTime;

                // FORCE THE PREVIEW TO UPDATE EVERY SECOND
                if (previewWin) {
                    previewWin.innerHTML = currentTime;
                }

                if (totalSeconds <= 0) {
                    if (countdownInterval) clearInterval(countdownInterval);
                    timerSlide.innerText = "00:00";
                    timerSlide.style.color = "#ff4a4a";

                    // Turn preview red at 00:00
                    if (previewWin) {
                        previewWin.innerHTML = "00:00";
                        previewWin.style.color = "#ff4a4a";
                    }
                }
            }, 1000);
        }
    });
    // add note/slide
    const addNote = document.getElementById('addNote');
    const addNoteModal = document.getElementById('addNoteModal');
    const closeNoteBtn = document.getElementById('closeNoteBtn')

    addNote?.addEventListener('click', () => {
        addNoteModal?.classList.remove('hidden');
    });

    closeNoteBtn?.addEventListener('click', ()=>{
        addNoteModal?.classList.add('hidden');
    });
    
        // ==========================================
    // 5. REMOVE CHURCH LOGO (Instant, no modal)
    // ==========================================
    const removeChurchLogoBtn = document.getElementById('removeChurchlogo');

    removeChurchLogoBtn?.addEventListener('click', () => {
        currentLogoUrl = null;

        const previewWin = document.getElementById('previewWin');
        if (previewWin) {
            previewWin.style.backgroundImage = 'none';
            previewWin.style.backgroundSize = '';
            previewWin.style.backgroundRepeat = '';
            previewWin.style.backgroundPosition = '';
        }
    });


    // ==========================================
    // 6. APPLY NOTE → SLIDES
    //    Rule: split on \n\n (one blank line between chunks)
    //    Line breaks inside a chunk → <br>
    //    Replaces existing slides, no auto-activate
    // ==========================================
    const applyNoteBtn = document.getElementById('applyNoteBtn');
    const noteTextarea = document.getElementById('noteText') as HTMLTextAreaElement | null;

    applyNoteBtn?.addEventListener('click', () => {
        if (!noteTextarea) return;

        const raw = noteTextarea.value;

        // Guard: do nothing if empty / whitespace only
        if (raw.trim() === '') return;

        // Split on a blank line (\n\n), tolerate trailing whitespace and \r\n
        const chunks = raw
            .replace(/\r\n/g, '\n')
            .split(/\n\s*\n/)
            .map(c => c.trim())
            .filter(c => c.length > 0);

        if (chunks.length === 0) return;

        const slidesContainer = document.getElementById('slides');
        if (!slidesContainer) return;

        // Replace existing slides
        slidesContainer.innerHTML = '';

        chunks.forEach(chunk => {
            const btn = document.createElement('button');
            btn.className = 'slide';

            // Escape user text first (safe), then turn real \n into <br>
            const escaped = chunk
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');

            btn.innerHTML = escaped.replace(/\n/g, '<br>');
            slidesContainer.appendChild(btn);
        });

        // Close modal + clear textarea
        addNoteModal?.classList.add('hidden');
        noteTextarea.value = '';
    });
}