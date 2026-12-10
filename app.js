(() => {
  const STORAGE_KEY = 'andres-theme';
  const DISPLAY_PHONE = '260 411-9947';
  const PAGE_URL = 'https://nicosgandurra.github.io/andres-lavados/';

  const root = document.documentElement;
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeSlider = document.getElementById('theme-slider');
  const copyBtn = document.getElementById('copy-phone-btn');
  const copyLabel = document.getElementById('copy-phone-label');
  const shareBtn = document.getElementById('share-btn');
  const toastEl = document.getElementById('status-toast');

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
    if (typeof window.updateAsciiTheme === 'function') {
      window.updateAsciiTheme(isDark ? 'dark' : 'light');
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
