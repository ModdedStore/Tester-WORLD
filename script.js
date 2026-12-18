const viewButtons = document.querySelectorAll('[data-view]');
const panels = document.querySelectorAll('[data-panel]');
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

function showView(selectedView) {
    const viewExists = Array.from(panels).some((panel) => panel.dataset.panel === selectedView);
    if (!viewExists) return;

    panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== selectedView;
    });
    document.querySelectorAll('.sidebar [data-view]').forEach((option) => {
        const isActive = option.dataset.view === selectedView;
        option.classList.toggle('is-active', isActive);
        if (isActive) {
            option.setAttribute('aria-current', 'page');
        } else {
            option.removeAttribute('aria-current');
        }
    });

    if (history.replaceState) {
        history.replaceState(null, '', selectedView === 'jill' ? '#jill' : window.location.pathname);
    }
}

viewButtons.forEach((button) => {
    button.addEventListener('click', () => {
        showView(button.dataset.view);
    });
});

showView(window.location.hash === '#jill' ? 'jill' : 'home');

if (music && musicToggle) {
    music.volume = 0.5;
    musicToggle.addEventListener('click', () => {
        if (music.paused) {
            music.play().then(() => {
                musicToggle.textContent = 'إيقاف الموسيقى';
                musicToggle.setAttribute('aria-pressed', 'true');
            }).catch(() => {
                musicToggle.textContent = 'تعذر تشغيل الموسيقى';
                musicToggle.setAttribute('aria-pressed', 'false');
            });
        } else {
            music.pause();
            musicToggle.textContent = 'تشغيل الموسيقى';
            musicToggle.setAttribute('aria-pressed', 'false');
        }
    });
}
