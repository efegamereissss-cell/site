import { siteConfig } from '../config/site.js';
import {
  $,
  $$,
  debounce,
  formatNumber,
  icon,
  initReveal,
  prefersReducedMotion,
  toast,
} from '../utils.js';

let navBooted = false;
let currentSection = '';

/* ---------- Yapılandırmayı arayüze yaz ---------- */

export function applyConfig() {
  const { game, release, server } = siteConfig;
  const values = {
    season: game.season,
    status: server.status,
    players: formatNumber(server.players),
    region: server.region,
    ping: `${server.ping}`,
    version: release.version,
    size: release.size,
    date: release.date,
    checksum: release.checksum,
  };

  $$('[data-config]').forEach((element) => {
    const key = element.dataset.config;
    if (Object.prototype.hasOwnProperty.call(values, key)) {
      element.textContent = values[key];
    }
  });

  const year = $('#footer-year');
  if (year) year.textContent = String(new Date().getFullYear());
}

/* ---------- Hero istatistikleri ---------- */

function renderStats() {
  const container = $('#hero-stats');
  if (!container) return;

  container.innerHTML = siteConfig.stats
    .map((stat) => {
      const decimals = Number.isInteger(stat.value) ? 0 : 1;
      return `
        <div class="hero-stat">
          <span class="hero-stat__value" data-value="${stat.value}" data-decimals="${decimals}">
            ${formatNumber(stat.value, { minimumFractionDigits: 0, maximumFractionDigits: decimals })}<span>${stat.suffix || ''}</span>
          </span>
          <span class="hero-stat__label">${stat.label}</span>
        </div>`;
    })
    .join('');

  if (prefersReducedMotion) return;

  const values = $$('.hero-stat__value', container);
  window.setTimeout(() => {
    values.forEach((element) => {
      const target = Number(element.dataset.value);
      const decimals = Number(element.dataset.decimals || 0);
      const suffix = siteConfig.stats.find((stat) => stat.value === target)?.suffix || '';
      const duration = 1500;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        element.innerHTML = `${formatNumber(value, {
          minimumFractionDigits: 0,
          maximumFractionDigits: decimals,
        })}<span>${suffix}</span>`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, 420);
}

/* ---------- Navigasyon ---------- */

function positionIndicator(link) {
  const indicator = $('#nav-indicator');
  const nav = $('#main-nav');
  if (!indicator || !nav || !link) return;
  if (!nav.offsetWidth) return;
  indicator.style.width = `${link.offsetWidth}px`;
  indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  indicator.classList.add('is-ready');
}

function setActiveSection(id) {
  if (!id || id === currentSection) return;
  currentSection = id;
  $$('[data-nav]').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === id);
  });
  positionIndicator($(`#main-nav [data-nav="${id}"]`));
}

function updateScrollSpy() {
  const sections = $$('[data-section]');
  if (!sections.length) return;
  const header = $('#site-header');
  const offset = (header?.offsetHeight || 70) + 130;
  const position = window.scrollY + offset;
  let active = sections[0].dataset.section;

  sections.forEach((section) => {
    if (position >= section.offsetTop) active = section.dataset.section;
  });

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    active = sections[sections.length - 1].dataset.section;
  }
  setActiveSection(active);
}

function initMobileNav() {
  const hamburger = $('#hamburger');
  const mobileNav = $('#mobile-nav');
  if (!hamburger || !mobileNav) return;

  const close = () => {
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Menüyü aç');
    mobileNav.hidden = true;
  };

  hamburger.addEventListener('click', () => {
    const willOpen = mobileNav.hidden;
    if (willOpen) {
      mobileNav.hidden = false;
      hamburger.classList.add('is-open');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', 'Menüyü kapat');
    } else {
      close();
    }
  });

  $$('a', mobileNav).forEach((link) => link.addEventListener('click', close));

  document.addEventListener('click', (event) => {
    if (mobileNav.hidden) return;
    if (event.target.closest('#site-header')) return;
    close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileNav.hidden) close();
  });

  window.addEventListener(
    'resize',
    debounce(() => {
      if (window.innerWidth > 1180) close();
    }, 120)
  );
}

function initHeroEffects() {
  const hero = $('.hero');
  const bg = $('.hero__bg');
  const header = $('#site-header');
  const progress = $('#page-progress-bar');
  const toTop = $('#to-top');
  if (!hero) return;

  let frame = null;

  const update = () => {
    frame = null;
    const y = window.scrollY;

    header?.classList.toggle('is-scrolled', y > 10);
    toTop?.classList.toggle('is-visible', y > 650);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0}%`;

    if (bg && !prefersReducedMotion && y < window.innerHeight * 1.15) {
      bg.style.transform = `translate3d(0, ${y * 0.2}px, 0) scale(1.045)`;
    }

    updateScrollSpy();
  };

  const requestUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', debounce(update, 120));
  update();

  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      hero.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`);
    });
  }

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

/* ---------- Footer & bağlantılar ---------- */

function initFooter() {
  const socials = $('#footer-socials');
  if (socials) {
    socials.innerHTML = siteConfig.socials
      .map((social) => {
        const isPlaceholder = !social.url || social.url === '#';
        return `<a href="${isPlaceholder ? '#' : social.url}"
          data-social="${social.id}"
          aria-label="${social.label}"
          ${isPlaceholder ? '' : 'target="_blank" rel="noopener noreferrer"'}>
          ${icon(social.icon)}
        </a>`;
      })
      .join('');
  }

  const legal = $('#footer-legal');
  if (legal) {
    legal.innerHTML = siteConfig.legal
      .map((item) => `<a href="${item.href}" data-legal="${item.label}">${item.label}</a>`)
      .join('');
  }
}

function initLinkFeedback() {
  document.addEventListener('click', (event) => {
    const legal = event.target.closest('[data-legal]');
    if (legal) {
      event.preventDefault();
      toast('Yasal metinler yakında yayınlanacak.', 'info');
      return;
    }

    const social = event.target.closest('[data-social]');
    if (social) {
      const config = siteConfig.socials.find((item) => item.id === social.dataset.social);
      if (config && config.url && config.url !== '#') return;
      event.preventDefault();
      toast(`${config?.label || 'Topluluk'} kanalımız çok yakında yayında.`, 'info');
      return;
    }

    const soon = event.target.closest('[data-soon]');
    if (soon) {
      event.preventDefault();
      toast(`${soon.dataset.soon} çok yakında yayında.`, 'info');
    }
  });

  const newsletter = $('#newsletter-form');
  if (newsletter) {
    newsletter.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = $('#newsletter-email');
      if (!input || !input.checkValidity()) {
        if (input) input.reportValidity();
        return;
      }
      toast('Bültene kaydoldun. İlk sezon bülteni yakında gelecek.', 'success');
      newsletter.reset();
    });
  }
}

/* ---------- Başlat ---------- */

export function initNavigation() {
  if (navBooted) return;
  navBooted = true;

  renderStats();
  initMobileNav();
  initHeroEffects();
  initFooter();
  initLinkFeedback();
  initReveal();

  const initial = window.location.hash ? window.location.hash.replace('#', '') : 'anasayfa';
  setActiveSection(initial === 'destek' ? 'indir' : initial);

  window.addEventListener(
    'resize',
    debounce(() => {
      const active = $(`#main-nav [data-nav="${currentSection}"]`);
      if (active) positionIndicator(active);
    }, 150)
  );

  // Yazı tipleri yüklendiğinde göstergeyi yeniden hizala
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      const active = $(`#main-nav [data-nav="${currentSection}"]`);
      if (active) positionIndicator(active);
    });
  }
}
