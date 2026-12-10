(() => {
  const STORAGE_KEY = 'andres-theme';
  const DISPLAY_PHONE = '260 411-9947';
  const PAGE_URL = 'https://nicosgandurra.github.io/andres-lavados/';
  const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/4QkCgrbJcpE8gLH28';
  const APPLE_MAPS_URL =
    'https://maps.apple.com/?daddr=-34.629101,-68.3378641&q=Quiroga%20131%2C%20San%20Rafael%2C%20Mendoza';

  const root = document.documentElement;
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeSlider = document.getElementById('theme-slider');
  const mapsLink = document.getElementById('maps-link');
  const copyBtn = document.getElementById('copy-phone-btn');
  const copyLabel = document.getElementById('copy-phone-label');
  const shareBtn = document.getElementById('share-btn');
  const toastEl = document.getElementById('status-toast');

  if (mapsLink) {
    const isIOS =
      /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    mapsLink.href = isIOS ? APPLE_MAPS_URL : GOOGLE_MAPS_URL;
  }

  let toastTimer = null;
  let copyTimer = null;

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.textContent = '';
    }, 2800);
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    root.dataset.theme = isDark ? 'dark' : 'light';
    if (colorSchemeMeta) {
      colorSchemeMeta.content = isDark ? 'dark' : 'light';
    }
    if (themeSlider) {
      themeSlider.setAttribute('aria-checked', String(isDark));
      themeSlider.setAttribute(
        'aria-label',
        isDark ? 'Cambiar a fondo blanco' : 'Activar modo oscuro'
      );
    }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (themeSlider) {
    themeSlider.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {}
    });
  }

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY && (event.newValue === 'light' || event.newValue === 'dark')) {
      applyTheme(event.newValue);
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(DISPLAY_PHONE);
        showToast('Número copiado: 260 411-9947');
        if (copyLabel) {
          copyLabel.textContent = 'Número copiado';
          clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            copyLabel.textContent = 'Copiar número';
          }, 2200);
        }
      } catch {
        showToast('Teléfono: 260 411-9947');
      }
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Andrés Carballo | Lavado y Detailing',
        text: 'Contactá a Andrés Carballo por WhatsApp o Instagram:',
        url: PAGE_URL
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(PAGE_URL);
        showToast('Enlace copiado');
      } catch {
        showToast(PAGE_URL);
      }
    });
  }
})();
