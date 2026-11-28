import { $, $$, closeModal, icon, initTabs, openModal, toast } from '../utils.js';

const STORAGE_KEY = 'bloodfang_user';
let authTabs = null;
let authBooted = false;

function readUser() {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
}

function saveUser(user) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } catch {
    /* Depolama kapalıysa sessizce devam et */
  }
}

function applyUser(user) {
  const button = $('.header__login');
  if (!button || !user || !user.nickname) return;
  button.innerHTML = `${icon('user')}<span></span>`;
  const label = button.querySelector('span');
  if (label) label.textContent = user.nickname;
  button.setAttribute('aria-label', `${user.nickname} hesabı`);
}

function showAuthTab(mode) {
  const tab = $(`#auth-tabs [data-auth-tab="${mode}"]`);
  if (!tab || !authTabs) return;
  authTabs.activate(tab, true);
}

function openAuth(mode = 'login') {
  const modal = $('#auth-modal');
  if (!modal) return;
  openModal(modal);
  showAuthTab(mode);
}

function toggleForms(mode) {
  const loginForm = $('#login-form');
  const registerForm = $('#register-form');
  if (!loginForm || !registerForm) return;
  const isLogin = mode === 'login';
  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;
  const title = $('#auth-title');
  const intro = $('#auth-intro-text');
  if (title) {
    title.innerHTML = isLogin
      ? 'Hesabına <em>giriş yap.</em>'
      : 'Sürüye <em>katıl.</em>';
  }
  if (intro) {
    intro.textContent = isLogin
      ? 'Hesabınla giriş yap, sezon ilerlemeni ve envanterini her cihazda koru.'
      : 'Avcı hesabını oluştur, sezon ödüllerini ve envanterini ilk günden güvenle koru.';
  }
}

function handleSubmit(form) {
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const email = String(data.get('email') || '').trim();
    const nickname = String(data.get('nickname') || email.split('@')[0] || 'Avcı').trim();
    const user = { nickname, email };

    saveUser(user);
    applyUser(user);
    form.reset();
    closeModal($('#auth-modal'));
    toast(`Hoş geldin ${nickname}. Av seni bekliyor.`, 'success');
  });
}

export function initAuth() {
  if (authBooted) return;
  authBooted = true;

  authTabs = initTabs($('#auth-tabs'), (tab) => toggleForms(tab.dataset.authTab));

  document.addEventListener('click', (event) => {
    const authTrigger = event.target.closest('[data-auth]');
    if (authTrigger) {
      event.preventDefault();
      openAuth(authTrigger.dataset.auth || 'login');
      return;
    }
    const playTrigger = event.target.closest('[data-play]');
    if (playTrigger) {
      event.preventDefault();
      openAuth('login');
    }
  });

  $$('[data-toggle-password]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = button.closest('.field__wrap')?.querySelector('input');
      if (!input) return;
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      button.setAttribute('aria-label', isHidden ? 'Şifreyi gizle' : 'Şifreyi göster');
    });
  });

  handleSubmit($('#login-form'));
  handleSubmit($('#register-form'));

  applyUser(readUser());
}
