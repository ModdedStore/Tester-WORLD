const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const downloadBtn = document.getElementById('downloadBtn');
let isPlaying = false;

if (bgMusic) {
    bgMusic.volume = 0.5;
}

// دالة لتشغيل الموسيقى وتحديث شكل الزر
function startMusic() {
    if (!bgMusic || isPlaying) return;
    bgMusic.play().then(() => {
        isPlaying = true;
        if (musicToggle) musicToggle.innerHTML = '🔊 إيقاف الموسيقى';
    }).catch(() => {
        // في حال منع المتصفح التشغيل التلقائي الصارم، ننتظر أول حركة أو لمسة
        isPlaying = false;
        if (musicToggle) musicToggle.innerHTML = '🔇 تشغيل الموسيقى';
    });
}

// محاولة التشغيل التلقائي فور تحميل الصفحة
window.addEventListener('DOMContentLoaded', startMusic);
window.addEventListener('load', startMusic);

// زر الإيقاف والتشغيل اليدوي
if (musicToggle) {
    musicToggle.addEventListener('click', function(e) {
        e.stopPropagation(); // منع تداخل الضغطات
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.innerHTML = '🔇 تشغيل الموسيقى';
            isPlaying = false;
        } else {
            bgMusic.play();
            musicToggle.innerHTML = '🔊 إيقاف الموسيقى';
            isPlaying = true;
        }
    });
}

// خطة بديلة: إذا حظر المتصفح الصوت التلقائي، يشتغل فوراً بأول لمسة أو تحريك بالصفحة
['click', 'touchstart', 'keydown', 'scroll'].forEach(event => {
    document.addEventListener(event, function unlockAudio() {
        if (!isPlaying && bgMusic && bgMusic.paused) {
            startMusic();
        }
        document.removeEventListener(event, unlockAudio);
    }, { once: true });
});

if (downloadBtn) {
    downloadBtn.addEventListener('click', function() {
        alert('بدأ تحميل لانشر Tester World! تفقد مجلد التنزيلات في جهازك.');
    });
}
