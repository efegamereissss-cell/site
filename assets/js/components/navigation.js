import { siteConfig } from '../config/site.js';
import { $, $$ , debounce, icon, initReveal, prefersReducedMotion, toast } from '../utils.js';

let navBooted = false;
let currentSection = '';


export function applyConfig() {
  const author = siteConfig.author || {};
  const values = {
    authorName: author.name || 'onlyany_',
    authorRole: author.role || 'Yazılımcı',
    authorTagline: author.tagline || '',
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
      if (window.innerWidth > 900) close();
    }, 120)
  );
}

function initHeroEffects() {
  const hero = $('.hero');
  const header = $('#site-header');
  const toTop = $('#to-top');
  if (!hero) return;

  let frame = null;

  const update = () => {
    frame = null;
    const y = window.scrollY;

    header?.classList.toggle('is-scrolled', y > 10);
    toTop?.classList.toggle('is-visible', y > 650);

    updateScrollSpy();
  };

  const requestUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', debounce(update, 120));
  update();

  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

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
}

export function initNavigation() {
  if (navBooted) return;
  navBooted = true;

  initMobileNav();
  initHeroEffects();
  initFooter();
  initLinkFeedback();
  initReveal();

  const initial = window.location.hash ? window.location.hash.replace('#', '') : 'anasayfa';
  setActiveSection(initial);

  window.addEventListener(
    'resize',
    debounce(() => {
      const active = $(`#main-nav [data-nav="${currentSection}"]`);
      if (active) positionIndicator(active);
    }, 150)
  );

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      const active = $(`#main-nav [data-nav="${currentSection}"]`);
      if (active) positionIndicator(active);
    });
  }
}
