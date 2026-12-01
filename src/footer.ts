type FooterTabKey = 'media' | 'templates' | 'overlay' | 'lowerThird';

const TAB_CONTENT: Record<FooterTabKey, { title: string; render: () => string }> = {
    media:      { title: 'الوسائط',        render: () => '<p>مكتبة الوسائط...</p>' },
    templates:  { title: 'القوالب',        render: () => '<p>القوالب...</p>' },
    overlay:    { title: 'الطبقات',        render: () => '<p>الطبقات...</p>' },
    lowerThird: { title: 'الشريط السفلي',  render: () => '<p>الشريط السفلي...</p>' }
};

const TAB_MAP: Record<string, FooterTabKey> = {
    mediaBtn: 'media',
    templatesBtn: 'templates',
    overlayBtn: 'overlay',
    lowerThirdBtn: 'lowerThird'
};

export function footerposition() {
    const footerTabs = document.querySelectorAll<HTMLButtonElement>('.footerTab');
    const body = document.body;

    // One-time panel injected INSIDE the footer so it lives in the grid
    let panel = document.getElementById('footerPanel') as HTMLDivElement | null;
    if (!panel) {
        panel = document.createElement('div');
        panel.id = 'footerPanel';
        panel.className = 'footer-panel hidden';
        panel.innerHTML = `
            <div class="footer-panel-header">
                <h3 id="footerPanelTitle"></h3>
                <button id="closeFooterPanel" class="icon-btn" type="button">x</button>
            </div>
            <div class="footer-panel-body" id="footerPanelBody"></div>
        `;
        document.querySelector('footer')?.appendChild(panel);
    }

    const panelRef: HTMLDivElement = panel;
    const titleEl = document.getElementById('footerPanelTitle') as HTMLHeadingElement;
    const bodyEl  = document.getElementById('footerPanelBody')  as HTMLDivElement;

    const close = () => {
        panelRef.classList.add('hidden');
        body.classList.remove('footer-expanded');
        footerTabs.forEach(t => t.classList.remove('active'));
    };

    document.getElementById('closeFooterPanel')
        ?.addEventListener('click', close);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && body.classList.contains('footer-expanded')) {
            close();
        }
    });

    footerTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const key = TAB_MAP[tab.id];
            if (!key) return;

            const isAlreadyOpen =
                body.classList.contains('footer-expanded') && tab.classList.contains('active');

            if (isAlreadyOpen) {
                close();
                return;
            }

            footerTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const content = TAB_CONTENT[key];
            titleEl.textContent = content.title;
            bodyEl.innerHTML = content.render();

            panelRef.classList.remove('hidden');
            body.classList.add('footer-expanded');
        });
    });
}