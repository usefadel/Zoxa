import { nextSlide, prevSlide } from './slides.js';
export function setupPreview() {
    const previewWin = document.getElementById('previewWin');
    const slidesContainer = document.getElementById('slides'); // The main container
    slidesContainer?.addEventListener('click', (event) => {
        const target = event.target;
        const clickedSlide = target.closest('.slide');
        if (!clickedSlide || !previewWin)
            return;
        previewWin.innerHTML = clickedSlide.innerHTML;
        document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
        clickedSlide.classList.add('active');
    });
}
export function shrtcts() {
    document.addEventListener('keydown', (event) => {
        const tag = event.target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") {
            // If the user is ALREADY typing in the search bar and hits Escape, blur it (unfocus)
            if (event.key === "Escape") {
                event.target.blur();
            }
            return;
        }
        if (event.key === "ArrowLeft") {
            nextSlide();
        }
        else if (event.key === "ArrowRight") {
            prevSlide();
        }
        // NEW: Press Escape to focus the search bar
        else if (event.key === "Escape") {
            event.preventDefault(); // Stop default browser behavior
            const searchInput = document.getElementById('search');
            if (searchInput) {
                searchInput.focus();
                searchInput.select(); // Highlights existing text so they can just type over it
            }
        }
    });
}
export function btnShrt() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const blankBtn = document.getElementById('blankBtn');
    const clearbtn = document.getElementById('clearbtn');
    const previewWin = document.getElementById('previewWin');
    nextBtn?.addEventListener('click', () => {
        nextSlide();
    });
    prevBtn?.addEventListener('click', () => {
        prevSlide();
    });
    blankBtn?.addEventListener('click', () => {
        previewWin.innerText = ' ';
    });
    clearbtn?.addEventListener('click', () => {
        previewWin.innerHTML = ' ';
    });
}
