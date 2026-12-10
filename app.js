(() => {
  const WA_NUMBER = '5492604119947';
  const DISPLAY_PHONE = '260 411-9947';
  const PAGE_URL = 'https://nicosgandurra.github.io/andres-lavados/';

  const PRESETS = {
    auto: 'Hola Andrés, me podrías pasar los precios y las fechas que tenés disponibles para pedirte un turno para lavar mi auto?',
    moto: 'Hola Andrés, me podrías pasar los precios y las fechas que tenés disponibles para pedirte un turno para lavar mi moto?',
    tapizados: 'Hola Andrés, me podrías pasar los precios y disponibilidad para hacer una limpieza de tapizados y asientos?',
    detailing: 'Hola Andrés, me podrías pasar info, precios y fechas disponibles para un servicio de detailing completo?'
  };

  const pillButtons = document.querySelectorAll('.pill-btn');
  const waLink = document.getElementById('wa-cta-link');
  const waPreviewText = document.getElementById('wa-preview-text');
  const copyBtn = document.getElementById('copy-phone-btn');
  const shareBtn = document.getElementById('share-page-btn');
  const toastEl = document.getElementById('action-toast');
  const motionToggle = document.getElementById('motion-toggle');

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.textContent = '';
    }, 3000);
  }

  function updateWhatsAppPreset(presetKey) {
    const message = PRESETS[presetKey] || PRESETS.auto;
    if (waLink) {
      waLink.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    }
    if (waPreviewText) {
      waPreviewText.textContent = `“${message}”`;
    }
    pillButtons.forEach((btn) => {
      const active = btn.dataset.preset === presetKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  pillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      updateWhatsAppPreset(btn.dataset.preset);
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(DISPLAY_PHONE);
        showToast('Número copiado: 260 411-9947');
      } catch {
        showToast('Teléfono: 260 411-9947');
      }
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Andrés Carballo — Lavadero de Autos & Detailing',
        text: 'Sacá tu turno para lavar tu auto o moto con Andrés Carballo:',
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
        showToast('Enlace copiado para compartir');
      } catch {
        showToast(PAGE_URL);
      }
    });
  }

  // Accessible background motion pause/play toggle (WCAG 2.2.2)
  const STORAGE_KEY = 'andres-lavados-motion-paused';

  function applyMotionState(paused) {
    document.body.classList.toggle('motion-paused', paused);
    if (motionToggle) {
      motionToggle.textContent = paused ? 'Activar animaciones' : 'Pausar animaciones';
    }
  }

  const savedPaused = localStorage.getItem(STORAGE_KEY) === 'true';
  applyMotionState(savedPaused);

  if (motionToggle) {
    motionToggle.addEventListener('click', () => {
      const nextPaused = !document.body.classList.contains('motion-paused');
      localStorage.setItem(STORAGE_KEY, String(nextPaused));
      applyMotionState(nextPaused);
    });
  }
})();
