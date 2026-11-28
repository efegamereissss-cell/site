import { applyConfig, initNavigation } from './components/navigation.js';
import { initNews } from './components/news.js';
import { initArsenal } from './components/arsenal.js';
import { initMaps } from './components/maps.js';
import { initAuth } from './components/auth.js';
import { initDownload } from './components/download.js';
import { initModalSystem, initReveal } from './utils.js';

function boot() {
  initModalSystem();
  applyConfig();

  initNavigation();
  initNews();
  initArsenal();
  initMaps();
  initAuth();
  initDownload();

  // Dinamik içerik sonrası kalan reveal öğelerini bağla
  initReveal();

  document.documentElement.classList.add('is-ready');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
