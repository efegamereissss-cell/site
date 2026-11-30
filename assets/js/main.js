import { applyConfig, initNavigation } from './components/navigation.js';
import { initModalSystem, initReveal } from './utils.js';

function boot() {
  initModalSystem();
  applyConfig();

  initNavigation();

  // Dinamik içerik sonrası kalan reveal öğelerini bağla
  initReveal();

  document.documentElement.classList.add('is-ready');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
