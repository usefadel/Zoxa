import { setupNav } from './nav.js';
import { createSearchEngine, searchUnified, type SearchEngine } from './search.js';
import type { ZoxaData } from './types.js';
import { shrtcts, btnShrt } from './preview.js';
import { setupSlideClicks, openLiveWindow, syncLiveWindow, openMonitorWindow } from './slides.js';
import { quickAction } from './quick.js';
import { setlistAction } from './setlist.js';
import { footerposition } from './footer.js';
import { editorSettings } from './editor.js'

let engine: SearchEngine | null = null;
let engineLoadPromise: Promise<void> | null = null;
let searchRequestId = 0;
let searchDebounceTimer: number | null = null;
let currentSearchFilter: 'all' | 'songs' | 'bible' = 'all';

async function ensureSearchEngine(): Promise<void> {
    if (engine) return;
    if (engineLoadPromise) {
        await engineLoadPromise;
        return;
    }

    const searchResult = document.getElementById('searchResult');
    if (searchResult) {
        searchResult.classList.remove('hidden');
        searchResult.innerHTML = '<p>جارٍ تجهيز البحث...</p>';
    }

    engineLoadPromise = (async () => {
        try {
            const [songsRes, bibleRes] = await Promise.all([
                fetch('./data/songs.json'),
                fetch('./data/bible.json')
            ]);

            if (!songsRes.ok || !bibleRes.ok) {
                throw new Error('Failed to load app data');
            }

            const [songsData, bibleData] = await Promise.all([
                songsRes.json(),
                bibleRes.json()
            ]);

            const combinedData: ZoxaData = {
                version: songsData.version || 1,
                songs: songsData.songs || [],
                bible: bibleData.bible
            };

            engine = await createSearchEngine(combinedData);
            console.log('✅ Search engine ready!');
        } catch (error) {
            console.error('❌ Failed to load data:', error);
            engine = null;
            throw error;
        }
    })();

    try {
        await engineLoadPromise;
    } catch {
        engineLoadPromise = null;
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    console.log('ZOXA V2 is booting up...');

    setupNav();
    setupSlideClicks();
    shrtcts();
    btnShrt();
    quickAction();
    setlistAction();
    footerposition();
    editorSettings();

    const searchInput = document.getElementById('search') as HTMLInputElement | null;
    const searchResult = document.getElementById('searchResult');
    const quickActions = document.getElementById('searchRBTNS');
    const searchSongsBtn = document.getElementById('searchSongsOnly');
    const searchBibleBtn = document.getElementById('searchBibleOnly');
    const liveBtn = document.getElementById('liveBtn');

    liveBtn?.addEventListener('click', () => {
        openLiveWindow();
        setTimeout(() => {
            syncLiveWindow();
        }, 5); // Delay to ensure the live window is ready
    });

    const monitorBtn = document.getElementById('openMoniterWindow');
    monitorBtn?.addEventListener('click', () => {
        openMonitorWindow();
    });

    searchSongsBtn?.addEventListener('click', () => {
        currentSearchFilter = 'songs';
        if (searchInput && searchResult && quickActions) {
            searchInput.placeholder = 'ابحث في الترانيم فقط...';
            searchInput.value = '';
            quickActions.classList.add('hidden');
            searchResult.classList.remove('hidden');
            searchResult.innerHTML = '<p>اكتب اسم الترنيمة...</p>';
        }
    });

    searchBibleBtn?.addEventListener('click', () => {
        currentSearchFilter = 'bible';
        if (searchInput && searchResult && quickActions) {
            searchInput.placeholder = 'ابحث في الكتاب المقدس فقط...';
            searchInput.value = '';
            quickActions.classList.add('hidden');
            searchResult.classList.remove('hidden');
            searchResult.innerHTML = '<p>اكتب اسم السفر أو الآية...</p>';
        }
    });

    if (searchInput && searchResult && quickActions) {
        const runSearch = async () => {
            const query = searchInput.value.trim();

            if (query === '') {
                quickActions.classList.remove('hidden');
                searchResult.classList.add('hidden');
                searchResult.innerHTML = '';
                currentSearchFilter = 'all';
                searchInput.placeholder = 'ابحث عن ترنيمه او ايه...';
                return;
            }

            quickActions.classList.add('hidden');
            searchResult.classList.remove('hidden');

            try {
                await ensureSearchEngine();
            } catch {
                searchResult.innerHTML = '<p>فشل تحميل البيانات. حاول مرة أخرى.</p>';
                return;
            }

            const requestId = ++searchRequestId;
            const results = await searchUnified(engine!, query, { limit: 40 }, undefined, currentSearchFilter);

            if (requestId !== searchRequestId) return;

            searchResult.innerHTML = '';

            if (results.length === 0) {
                searchResult.innerHTML = '<p>لا توجد نتائج</p>';
                return;
            }

            results.slice(0, 40).forEach((res) => {
                const btn = document.createElement('button');
                btn.className = 'searchBtnR';

                if (res.type === 'song') {
                    btn.innerHTML = `${res.song.title}`;
                } else if (res.type === 'verse') {
                    btn.innerText = `${res.book.nameAr} ${res.chapter}:${res.verse.number}`;
                } else if (res.type === 'chapter') {
                    btn.innerText = `${res.book.nameAr} ${res.chapter}`;
                }

                // --- NEW: DRAG AND DROP LOGIC ---
                btn.draggable = true;
                
                btn.addEventListener('dragstart', (e) => {
                    (window as any).draggedItemData = res;
                    btn.style.opacity = '0.5';
                });

                btn.addEventListener('dragend', () => {
                    btn.style.opacity = '1';
                });
                // --------------------------------

                btn.addEventListener('click', () => {
                    loadResultIntoSlides(res);
                });

                searchResult.appendChild(btn);
            });
        };

        searchInput.addEventListener('input', () => {
            if (searchDebounceTimer) {
                window.clearTimeout(searchDebounceTimer);
            }

            searchDebounceTimer = window.setTimeout(() => {
                void runSearch();
            }, 180);
        });
    } // <--- This closing brace was missing!

    function loadResultIntoSlides(res: any) {
        const slidesContainer = document.getElementById('slides');
        if (!slidesContainer) return;

        slidesContainer.innerHTML = ''; // Clear old slides

        if (res.type === 'song') {
            const sections = res.song.sections.sort((a: any, b: any) => a.position - b.position);
            const chorusSlides = sections
                .filter((section: any) => section.type === 1)
                .flatMap((section: any) => section.slides);

            let verseCounter = 0;
            let chorusCounter = 0;

            sections.forEach((section: any) => {
                if (section.type === 1) return; 

                section.slides.forEach((slide: any) => {
                    const btn = document.createElement('button');
                    btn.className = 'slide';
                    
                    // Build the label HTML
                    let labelHTML = "";
                    if (section.type === 0) {
                        labelHTML = `<div class="slide-label">ع ${++verseCounter}</div>`;
                    }
                    
                    btn.innerHTML = labelHTML + slide.segments.map((seg: any) => seg.content).join('<br>');
                    slidesContainer.appendChild(btn);
                });

                if (section.type === 0 && chorusSlides.length > 0) {
                    chorusSlides.forEach((slide: any) => {
                        const btn = document.createElement('button');
                        btn.className = 'slide';
                        let labelHTML = `<div class="slide-label">ق ${++chorusCounter}</div>`;
                        btn.innerHTML = labelHTML + slide.segments.map((seg: any) => seg.content).join('<br>');
                        slidesContainer.appendChild(btn);
                    });
                }
            });

        } else if (res.type === 'verse') {
            const btn = document.createElement('button');
            btn.className = 'slide';
            const shortBook = res.book.nameAr.substring(0, 2);
            btn.innerHTML = `<div class="slide-label">${shortBook} ${res.chapter}:${res.verse.number}</div>` + res.verse.text;
            slidesContainer.appendChild(btn);

        } else if (res.type === 'chapter') {
            res.verses.forEach((verse: any) => {
                const btn = document.createElement('button');
                btn.className = 'slide';
                const shortBook = res.book.nameAr.substring(0, 2);
                btn.innerHTML = `<div class="slide-label">${shortBook} ${res.chapter}:${verse.number}</div>` + verse.text;
                slidesContainer.appendChild(btn);
            });
        }
    }
    // Expose it globally HERE (outside the function, but inside DOMContentLoaded)
    (window as any).loadResultIntoSlides = loadResultIntoSlides;

}); // <--- DOMContentLoaded ends her
