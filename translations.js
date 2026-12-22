// Interface text in English and Latin American Spanish.
// To change any wording, edit the text in quotes. {curly} words are filled in automatically.
const TRANSLATIONS = {
    en: {
        pageTitle: 'Random Letter Generator',
        title: 'Random Letter Generator',
        subtitle: 'Create expressive typography with mixed fonts and effects',
        language: 'Language',
        yourMessage: 'Your Message',
        placeholder: 'Enter your message...',
        generate: 'Generate',

        textEffects: 'Text Effects',
        blur: 'Blur',
        spacing: 'Spacing',
        stretch: 'Stretch',
        size: 'Size',
        strokeWeight: 'Stroke Weight',
        tilt: 'Tilt',

        animations: 'Animations',
        animationType: 'Animation Type',
        animNone: 'None',
        animBounce: 'Bounce',
        animChaos: 'Chaos',
        animFloat: 'Float',
        animPulse: 'Pulse',
        animTypewriter: 'Typewriter',
        animShuffle: 'Shuffle',
        sizeMax: 'Max',
        animExpand: 'Expand',
        animRubberband: 'Rubberband',
        speed: 'Speed',
        play: 'Play',
        stop: 'Stop',
        playAria: 'Play animation',
        stopAria: 'Stop animation',

        export: 'Export',
        downloadPng: 'Download PNG',
        downloadMp4: 'Download MP4',
        saveMp4: 'Save MP4',
        invert: 'Invert (white on black)',
        transparent: 'Transparent background (PNG only)',

        canvasAria: 'Generated letters display',
        loadingFonts: 'Loading fonts…',
        emptyCanvas: 'Enter your message on the left and click Generate',
        emptyCanvasMobile: 'Enter your message below and click Generate',

        mp4Hint: 'Pick an animation to export an MP4.',
        mp4NoTransparent: 'MP4 videos have a white or black background. Untick Transparent background to export one.',
        pngSaved: 'PNG saved ({w} × {h}px)',
        pngShared: 'Done.',
        pngCancelled: 'Cancelled. Tap Download PNG to try again.',
        creatingMp4: 'Creating MP4… {p}%',
        mp4Unsupported: 'This browser can’t create MP4 video. Please try the latest Chrome or Safari.',
        mp4Error: 'The video couldn’t be created. Try a shorter message or reload the page.',
        videoReady: 'Video ready ({s}s). Tap Save MP4 to save or share it.',
        mp4Saved: 'MP4 saved ({s}s, 1080 × 1080).',
        shareDone: 'Done. Tap Save MP4 again to share it somewhere else.',
        shareCancelled: 'Cancelled. Tap Save MP4 to try again.',
        mp4Downloaded: 'MP4 downloaded.'
    },

    es: {
        pageTitle: 'Generador de Letras Aleatorias',
        title: 'Generador de Letras Aleatorias',
        subtitle: 'Crea tipografía expresiva con fuentes y efectos mezclados',
        language: 'Idioma',
        yourMessage: 'Tu mensaje',
        placeholder: 'Escribe tu mensaje...',
        generate: 'Generar',

        textEffects: 'Efectos de texto',
        blur: 'Desenfoque',
        spacing: 'Espaciado',
        stretch: 'Estirar',
        size: 'Tamaño',
        strokeWeight: 'Grosor del trazo',
        tilt: 'Inclinación',

        animations: 'Animaciones',
        animationType: 'Tipo de animación',
        animNone: 'Ninguna',
        animBounce: 'Rebote',
        animChaos: 'Caos',
        animFloat: 'Flotar',
        animPulse: 'Pulso',
        animTypewriter: 'Máquina de escribir',
        animShuffle: 'Mezclar',
        sizeMax: 'Máx.',
        animExpand: 'Expandir',
        animRubberband: 'Elástico',
        speed: 'Velocidad',
        play: 'Reproducir',
        stop: 'Detener',
        playAria: 'Reproducir animación',
        stopAria: 'Detener animación',

        export: 'Exportar',
        downloadPng: 'Descargar PNG',
        downloadMp4: 'Descargar MP4',
        saveMp4: 'Guardar MP4',
        invert: 'Invertir (blanco sobre negro)',
        transparent: 'Fondo transparente (solo PNG)',

        canvasAria: 'Letras generadas',
        loadingFonts: 'Cargando fuentes…',
        emptyCanvas: 'Escribe tu mensaje a la izquierda y presiona Generar',
        emptyCanvasMobile: 'Escribe tu mensaje abajo y presiona Generar',

        mp4Hint: 'Elige una animación para exportar un MP4.',
        mp4NoTransparent: 'Los videos MP4 tienen fondo blanco o negro. Desmarca Fondo transparente para exportar uno.',
        pngSaved: 'PNG guardado ({w} × {h} px)',
        pngShared: 'Listo.',
        pngCancelled: 'Cancelado. Toca Descargar PNG para intentarlo de nuevo.',
        creatingMp4: 'Creando MP4… {p}%',
        mp4Unsupported: 'Este navegador no puede crear videos MP4. Prueba con la versión más reciente de Chrome o Safari.',
        mp4Error: 'No se pudo crear el video. Prueba con un mensaje más corto o recarga la página.',
        videoReady: 'Video listo ({s} s). Toca Guardar MP4 para guardarlo o compartirlo.',
        mp4Saved: 'MP4 guardado ({s} s, 1080 × 1080).',
        shareDone: 'Listo. Toca Guardar MP4 otra vez para compartirlo en otro lugar.',
        shareCancelled: 'Cancelado. Toca Guardar MP4 para intentarlo de nuevo.',
        mp4Downloaded: 'MP4 descargado.'
    }
};

const LANG_STORAGE_KEY = 'random-letters-language';

// Every visit starts fresh: nothing is remembered from last time.
// The starting language follows the device (Spanish if the phone/computer is set to Spanish).
function initialLanguage() {
    // Clear any choice saved by an earlier version of the site
    try { localStorage.removeItem(LANG_STORAGE_KEY); } catch (e) { /* storage unavailable */ }
    const device = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return device.toLowerCase().startsWith('es') ? 'es' : 'en';
}

let currentLang = 'en';

// Look up a piece of text, filling in any {placeholders}
function t(key, vars = {}) {
    const text = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ?? TRANSLATIONS.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m));
}

// Update every marked element on the page
function applyTranslations() {
    document.documentElement.lang = currentLang === 'es' ? 'es-419' : 'en';
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', t(el.dataset.i18nAria));
    });

    document.querySelectorAll('.lang-btn').forEach(btn => {
        const active = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
    });

    sortAnimationList();
    fitTitle();
    document.dispatchEvent(new Event('languagechange-app'));
}

// Animation list in alphabetical order for the current language, with "None" kept at the top
function sortAnimationList() {
    const select = document.getElementById('animationType');
    if (!select) return;
    const selected = select.value;
    const options = Array.from(select.options);
    const none = options.find(o => o.value === 'none');
    const rest = options.filter(o => o.value !== 'none')
        .sort((a, b) => a.textContent.localeCompare(b.textContent, currentLang, { sensitivity: 'base' }));
    [none, ...rest].forEach(o => select.appendChild(o));
    select.value = selected;
}

// Keep the title on one line beside the language toggle: shrink it a little if needed.
// Starts from the stylesheet size (20px on desktop, 18px / 16px on phones).
const TITLE_MIN_PX = 15;

function fitTitle() {
    const h1 = document.querySelector('header h1');
    if (!h1) return;
    h1.classList.remove('wrap');
    h1.style.fontSize = '';
    let size = parseFloat(getComputedStyle(h1).fontSize) || 20;
    h1.style.fontSize = size + 'px';
    while (h1.scrollWidth > h1.clientWidth && size > TITLE_MIN_PX) {
        size -= 0.5;
        h1.style.fontSize = size + 'px';
    }
    // Still too long on a very narrow phone: let it wrap instead
    if (h1.scrollWidth > h1.clientWidth) h1.classList.add('wrap');

    // The description wraps so its lines end where the title's text ends
    const desc = document.querySelector('header p');
    if (desc) {
        const range = document.createRange();
        range.selectNodeContents(h1);
        const titleTextWidth = range.getBoundingClientRect().width;
        desc.style.maxWidth = h1.classList.contains('wrap') ? '' : Math.ceil(titleTextWidth) + 'px';

        // Centre the language toggle on the description (all of its lines)
        const toggle = document.querySelector('.header-top .lang-toggle');
        if (toggle) {
            const nudge = (desc.offsetHeight - toggle.offsetHeight) / 2;
            toggle.style.setProperty('--toggle-nudge', nudge + 'px');
        }
    }
}

window.addEventListener('resize', fitTitle);

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    applyTranslations();
}

document.addEventListener('DOMContentLoaded', () => {
    currentLang = initialLanguage();
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
    applyTranslations();
});
