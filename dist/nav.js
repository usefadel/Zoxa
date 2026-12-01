export function setupNav() {
    // 1. slides and editor tabs
    const editorBtn = document.getElementById('Editor');
    const slidesBtn = document.getElementById('Slides');
    const slides = document.getElementById('slides');
    const editorView = document.getElementById('editorView');
    // 2. modals for what news modal
    const newsBtn = document.getElementById('news');
    const whatNewModal = document.getElementById('whatNew'); // The actual modal container
    const closeNewsBtn = document.getElementById('closeNewsBtn');
    const closeNewsFooterBtn = document.getElementById('closeNewsFooterBtn');
    editorBtn?.addEventListener('click', () => {
        slides?.classList.add('hidden');
        editorView?.classList.remove('hidden');
    });
    slidesBtn?.addEventListener('click', () => {
        slides?.classList.remove('hidden');
        editorView?.classList.add('hidden');
    });
    // --- News Modal Logic ---
    // 1. Open the modal
    newsBtn?.addEventListener('click', () => {
        whatNewModal?.classList.remove('hidden'); // Target the modal, not the button!
    });
    // 2. Close with the 'X' button
    closeNewsBtn?.addEventListener('click', () => {
        whatNewModal?.classList.add('hidden');
    });
    // 3. Close with the footer button
    closeNewsFooterBtn?.addEventListener('click', () => {
        whatNewModal?.classList.add('hidden');
    });
}
