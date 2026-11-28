/* Yardımcı fonksiyonlar: DOM, ikon, bildirim, modal, biçimlendirme */

export const $ = (selector, scope = document) => scope.querySelector(selector);
export const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

export const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function icon(name, className = 'icon') {
  return `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

export function formatNumber(value, options = {}) {
  return Number(value).toLocaleString('tr-TR', {
    maximumFractionDigits: 1,
    ...options,
  });
}

export function debounce(fn, wait = 120) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/* ---------- Bildirimler ---------- */

const toastIcons = {
  success: 'check',
  info: 'bolt',
  error: 'alert',
};

export function toast(message, type = 'info', duration = 3800) {
  const region = $('#toast-region');
  if (!region) return;

  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.setAttribute('role', type === 'error' ? 'alert' : 'status');
  el.innerHTML = `${icon(toastIcons[type] || 'bolt', 'icon toast__icon')}<span>${escapeHtml(message)}</span>`;
  region.appendChild(el);

  const remove = () => {
    el.classList.add('is-out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 400);
  };
  const timer = setTimeout(remove, duration);
  el.addEventListener('click', () => {
    clearTimeout(timer);
    remove();
  });
}

/* ---------- Modal sistemi ---------- */

let activeModal = null;
let lastFocused = null;

const focusableSelector = [
  'a[href]',
  'button:not([disabled]):not([hidden])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function openModal(element) {
  if (!element) return;
  if (activeModal && activeModal !== element) closeModal(activeModal);

  lastFocused = document.activeElement;
  element.hidden = false;
  element.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');

  requestAnimationFrame(() => {
    const dialog = $('.modal__dialog', element);
    const target = dialog ? $('.modal__close', dialog) || dialog : element;
    if (target && target.focus) {
      target.setAttribute('tabindex', target.getAttribute('tabindex') || '-1');
      target.focus({ preventScroll: true });
    }
    const scrollable = $('.modal__dialog', element);
    if (scrollable) scrollable.scrollTop = 0;
  });

  activeModal = element;
}

export function closeModal(element = activeModal) {
  if (!element) return;
  element.hidden = true;
  element.setAttribute('aria-hidden', 'true');
  if (activeModal === element) activeModal = null;
  if (!document.querySelector('.modal:not([hidden])')) {
    document.body.classList.remove('is-locked');
  }
  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus({ preventScroll: true });
  }
}

export function initModalSystem() {
  document.addEventListener('click', (event) => {
    const closer = event.target.closest('[data-close-modal]');
    if (closer) {
      const modal = closer.closest('.modal');
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!activeModal) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal(activeModal);
      return;
    }
    if (event.key !== 'Tab') return;

    const focusables = $$(focusableSelector, activeModal).filter(
      (el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
}

/* ---------- Pano ---------- */

export async function copyText(text, successMessage = 'Panoya kopyalandı.') {
  try {
    await navigator.clipboard.writeText(text);
    toast(successMessage, 'success');
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      toast(successMessage, 'success');
    } catch {
      toast('Kopyalama başarısız oldu. Metni elle seçebilirsin.', 'error');
    }
    area.remove();
  }
}

/* ---------- Sekme kaydırıcısı ---------- */

export function initTabs(container, onChange) {
  if (!container) return null;
  const thumb = $('.tabs__thumb', container);
  const tabs = $$('.tab', container);
  if (!tabs.length) return null;

  const moveThumb = () => {
    const active = tabs.find((tab) => tab.classList.contains('is-active')) || tabs[0];
    if (!thumb || !active) return;
    const paddingLeft = parseFloat(getComputedStyle(container).paddingLeft) || 0;
    const x = active.offsetLeft - (container.clientLeft || 0) - paddingLeft;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${x}px)`;
  };

  const activate = (tab, notify = true) => {
    tabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-selected', String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });
    moveThumb();
    if (notify && onChange) onChange(tab);
  };

  tabs.forEach((tab, index) => {
    tab.tabIndex = tab.classList.contains('is-active') ? 0 : -1;
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      tabs[nextIndex].focus();
      activate(tabs[nextIndex]);
    });
  });

  requestAnimationFrame(moveThumb);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveThumb);
  window.addEventListener('resize', debounce(moveThumb, 100));

  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(moveThumb);
    observer.observe(container);
  }

  return { activate, moveThumb };
}

/* ---------- Görsel reveal ---------- */

export function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  items.forEach((item) => observer.observe(item));
}
