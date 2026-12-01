// We need a way to store the actual search result data
// We'll use a global variable to hold the dragged item
let draggedItemData: any = null;

export function setlistAction() {
    const addSectionBtn = document.getElementById('addSection');
    const setlistContainer = document.getElementById('setlist');

    addSectionBtn?.addEventListener('click', () => {
        const sectionName = window.prompt('ادخل اسم القسم:');
        if (sectionName) {
            const sectionDiv = document.createElement('div');
            sectionDiv.className = 'setlist-section';
            sectionDiv.style.cssText = "border: 1px solid #444; padding: 10px; margin-bottom: 10px; border-radius: 5px; background: #2a2a2a;";
            
            const title = document.createElement('h3');
            title.innerText = sectionName;
            title.style.cssText = "margin-bottom: 10px; color: #00ff88; font-size: 1rem;";
            
            const dropZone = document.createElement('div');
            dropZone.className = 'section-drop-zone';
            // Make the drop zone big enough to drop into easily
            dropZone.style.cssText = "min-height: 60px; border: 2px dashed #555; padding: 10px; border-radius: 5px; display: flex; flex-direction: column; gap: 5px;";
            dropZone.innerHTML = "<p style='font-size:0.8rem; color:#888; text-align:center; margin:auto;'>اسحب الترنيمة أو الآية هنا</p>";

            // --- DRAG OVER FIX ---
            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault(); // CRITICAL: Tells browser this is a valid drop target
                e.stopPropagation();
                dropZone.style.borderColor = '#00ff88';
                dropZone.style.background = '#1a3a30';
            });

            dropZone.addEventListener('dragleave', (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropZone.style.borderColor = '#555';
                dropZone.style.background = 'transparent';
            });

            // --- DROP FIX ---
            dropZone.addEventListener('drop', (e) => {
                e.preventDefault(); // CRITICAL: Prevents default browser behavior
                e.stopPropagation();
                
                dropZone.style.borderColor = '#555';
                dropZone.style.background = 'transparent';
                
                // Read the global variable we set in app.ts
                const draggedData = (window as any).draggedItemData;
                
                if (!draggedData) {
                    console.log("No data found during drop");
                    return;
                }

                const item = document.createElement('div');
                item.className = 'setlist-item';
                item.style.cssText = "background: #365265; padding: 8px; border-radius: 4px; cursor: pointer; font-size: 0.9rem; display: flex; justify-content: space-between; align-items: center;";
                
                let titleText = "";
                if (draggedData.type === 'song') titleText = draggedData.song.title;
                else if (draggedData.type === 'verse') titleText = `${draggedData.book.nameAr} ${draggedData.chapter}:${draggedData.verse.number}`;
                else if (draggedData.type === 'chapter') titleText = `${draggedData.book.nameAr} ${draggedData.chapter}`;

                item.innerHTML = `<span>${titleText}</span>`;

                // Delete button
                const delBtn = document.createElement('button');
                delBtn.innerText = "x";
                delBtn.style.cssText = "background: transparent; border: none; color: #ff4a4a; cursor: pointer; font-weight: bold; padding: 0 5px;";
                delBtn.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    item.remove();
                });
                item.appendChild(delBtn);
                
                // Click to load
                item.addEventListener('click', () => {
                    if ((window as any).loadResultIntoSlides) {
                        (window as any).loadResultIntoSlides(draggedData);
                    }
                });

                // Clear placeholder if it's the first item
                const placeholder = dropZone.querySelector('p');
                if (placeholder) placeholder.remove();
                
                dropZone.appendChild(item);
                (window as any).draggedItemData = null; // Reset after drop
            });

            sectionDiv.appendChild(title);
            sectionDiv.appendChild(dropZone);
            setlistContainer?.appendChild(sectionDiv);
        }
    });
}
