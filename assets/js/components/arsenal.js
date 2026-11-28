import { wolves } from '../data/wolves.js';
import { weapons } from '../data/weapons.js';
import { $, $$, escapeHtml, icon, initTabs } from '../utils.js';

const accentMap = {
  red: '#DC2626',
  blue: '#2563EB',
  violet: '#8B5CF6',
  cyan: '#22D3EE',
  gold: '#F59E0B',
  steel: '#94A3B8',
};

let weaponFilter = 'all';
let arsenalBooted = false;

/* ---------- Silah çizimleri ---------- */

function weaponIcon(type) {
  const common = 'fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"';
  switch (type) {
    case 'sniper':
      return `<svg viewBox="0 0 240 80" ${common} aria-hidden="true">
        <path d="M6 48h44l10-8h42v-8h16v8h34l10 6h56v8h-22l-8 8h-18l-8-8h-62l-10 18h-18l6-18H54l-6 14H22l4-14H6z"/>
        <rect x="90" y="16" width="62" height="10" rx="3"/>
        <path d="M100 26v8M142 26v8M160 62l16 12M150 64l-8 12"/>
      </svg>`;
    case 'pistol':
      return `<svg viewBox="0 0 240 80" ${common}>
        <path d="M62 26h118v14h-44l-8 8h-14l-10 26H64l8-26H62z"/>
        <path d="M110 48q-8 8 2 12h16M158 40v8M86 52h18"/>
        <path d="M74 34h34"/>
      </svg>`;
    case 'knife':
      return `<svg viewBox="0 0 240 80" ${common}>
        <path d="M24 44h38v-8h12v8h12L204 20l-26 28 28 8-140 10H74v-8H24z"/>
        <path d="M74 36v22M96 42l60-10"/>
      </svg>`;
    case 'lmg':
      return `<svg viewBox="0 0 240 80" ${common}>
        <path d="M8 44h30l12-10h52l6-6h18l4 6h52l10 8h48v8h-26l-8 10h-18l-6-10H96l-8 18H66l4-18H42l-4 18H14l4-18H8z"/>
        <rect x="102" y="52" width="44" height="18" rx="3"/>
        <path d="M136 70l18 8M120 70l-10 8M150 38h20M168 34v8"/>
      </svg>`;
    case 'rifle':
    default:
      return `<svg viewBox="0 0 240 80" ${common}>
        <path d="M8 46h34l14-10h36l8-8h18l6 8h46l6 6h50v8h-30l-10 10h-14l-6-10h-52l-8 18h-22l4-18H48l-6 18H18l4-18H8z"/>
        <path d="M96 28V16h52v12M118 46v16h16V46M150 36h30"/>
      </svg>`;
  }
}

/* ---------- Kurtlar ---------- */

function wolfCard(wolf, index) {
  const accent = accentMap[wolf.accent] || accentMap.red;
  const stats = Object.entries(wolf.stats)
    .map(
      ([label, value]) => `
        <div class="wolf-stat">
          <span>${escapeHtml(label)}</span>
          <span class="wolf-stat__track"><span class="wolf-stat__fill" style="width:${value}%"></span></span>
          <span class="wolf-stat__val">${value}</span>
        </div>`
    )
    .join('');

  return `
    <article class="wolf-card" style="--accent:${accent}">
      <div class="wolf-card__media">
        <img src="${wolf.image}" alt="${escapeHtml(wolf.name)} kurt portresi" loading="lazy" />
        <span class="badge badge--steel wolf-card__role">${escapeHtml(wolf.role)}</span>
        <span class="wolf-card__num">0${index + 1}</span>
        <div class="wolf-card__name-wrap">
          <h3 class="wolf-card__name">${escapeHtml(wolf.name)}</h3>
          <p class="wolf-card__tagline">${escapeHtml(wolf.tagline)}</p>
        </div>
      </div>
      <div class="wolf-card__body">
        <p class="wolf-card__desc">${escapeHtml(wolf.description)}</p>
        <div class="wolf-card__ability">
          <strong>${icon('bolt')} ${escapeHtml(wolf.ability)}</strong>
          <p>${escapeHtml(wolf.abilityDesc)}</p>
        </div>
        <div class="wolf-stats">${stats}</div>
        <div class="wolf-card__foot">
          <span>${escapeHtml(wolf.playstyle)}</span>
          <strong>${escapeHtml(wolf.difficulty)}</strong>
        </div>
      </div>
    </article>
  `;
}

/* ---------- Silahlar ---------- */

function groupOf(weapon) {
  if (weapon.type === 'Keskin Nişancı') return 'sniper';
  if (weapon.type === 'Makineli Tüfek') return 'heavy';
  if (weapon.type === 'Tabanca' || weapon.type === 'Yakın Dövüş') return 'sidearm';
  return 'rifle';
}

function weaponRow(weapon) {
  const accent = accentMap[weapon.accent] || accentMap.red;
  const stats = Object.entries(weapon.stats)
    .map(
      ([label, value]) => `
        <div class="weapon-stat">
          <div class="weapon-stat__head"><span>${escapeHtml(label)}</span><strong>${value}</strong></div>
          <div class="weapon-stat__track"><span class="weapon-stat__fill" style="width:${value}%"></span></div>
        </div>`
    )
    .join('');

  return `
    <article class="weapon-row" style="--accent:${accent}">
      <div class="weapon-row__icon" aria-hidden="true">${weaponIcon(weapon.icon)}</div>
      <div class="weapon-row__id">
        <span class="weapon-row__type">${escapeHtml(weapon.type)}</span>
        <h3 class="weapon-row__name">${escapeHtml(weapon.name)}</h3>
        <span class="weapon-row__tag" style="color:${accent}">${escapeHtml(weapon.tag)}</span>
      </div>
      <div class="weapon-row__stats">${stats}</div>
      <div class="weapon-row__ammo"><span>Mermi</span><strong>${escapeHtml(weapon.ammo)}</strong></div>
    </article>
  `;
}

function renderWeapons() {
  const list = $('#weapons-list');
  if (!list) return;
  const filtered = weaponFilter === 'all' ? weapons : weapons.filter((weapon) => groupOf(weapon) === weaponFilter);
  list.innerHTML = filtered.map(weaponRow).join('');
}

function setWeaponFilter(filter) {
  weaponFilter = filter;
  $$('#weapon-filters [data-weapon-filter]').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.weaponFilter === filter);
  });
  renderWeapons();
}

/* ---------- Başlat ---------- */

export function initArsenal() {
  if (arsenalBooted) return;
  arsenalBooted = true;

  const wolvesGrid = $('#wolves-grid');
  const weaponList = $('#weapons-list');
  if (!wolvesGrid || !weaponList) return;

  wolvesGrid.innerHTML = wolves.map(wolfCard).join('');
  renderWeapons();

  const hint = $('#arsenal-hint');
  const panelWolves = $('#panel-wolves');
  const panelWeapons = $('#panel-weapons');

  initTabs($('#arsenal-tabs'), (tab) => {
    const isWolves = tab.dataset.tab === 'wolves';
    panelWolves.hidden = !isWolves;
    panelWeapons.hidden = isWolves;
    if (hint) {
      hint.textContent = isWolves
        ? 'Roller, yetenekler ve savaş istatistikleri'
        : 'Hasar, menzil ve kontrol değerleri';
    }
  });

  $$('#weapon-filters [data-weapon-filter]').forEach((chip) => {
    chip.addEventListener('click', () => setWeaponFilter(chip.dataset.weaponFilter));
  });
}
