import { maps, modes } from '../data/maps.js';
import { $, escapeHtml, icon } from '../utils.js';

const accentMap = {
  red: '#DC2626',
  blue: '#2563EB',
  gold: '#F59E0B',
  cyan: '#22D3EE',
};

const modeIcons = {
  skull: 'skull',
  versus: 'versus',
  moon: 'moon',
};

function mapCard(map, index) {
  const accent = accentMap[map.accent] || accentMap.red;
  return `
    <article class="map-card" style="--accent:${accent}">
      <div class="map-card__bg">
        <img src="${map.image}" alt="${escapeHtml(map.name)} haritası" loading="lazy" />
      </div>
      <div class="map-card__top">
        <span class="map-card__index">HARİTA 0${index + 1}</span>
        <span class="map-card__size">${escapeHtml(map.size)}</span>
      </div>
      <div class="map-card__content">
        <span class="map-card__sub">${escapeHtml(map.subtitle)}</span>
        <h3 class="map-card__name">${escapeHtml(map.name)}</h3>
        <p class="map-card__desc">${escapeHtml(map.description)}</p>
        <div class="map-card__meta">
          ${map.modes
            .map((mode) => `<span class="badge badge--steel">${escapeHtml(mode)}</span>`)
            .join('')}
          <span class="map-card__players">${icon('user')} ${escapeHtml(map.players)} oyuncu</span>
        </div>
      </div>
    </article>
  `;
}

function modeCard(mode) {
  const accent = accentMap[mode.accent] || accentMap.red;
  return `
    <article class="mode-card" style="--accent:${accent}">
      <div class="mode-card__icon">${icon(modeIcons[mode.icon] || 'target')}</div>
      <div>
        <h4 class="mode-card__name">${escapeHtml(mode.name)}</h4>
        <p class="mode-card__desc">${escapeHtml(mode.desc)}</p>
        <span class="mode-card__meta">${escapeHtml(mode.meta)}</span>
      </div>
    </article>
  `;
}

export function initMaps() {
  const mapsGrid = $('#maps-grid');
  const modesGrid = $('#modes-grid');
  if (!mapsGrid || !modesGrid) return;

  mapsGrid.innerHTML = maps.map(mapCard).join('');
  modesGrid.innerHTML = modes.map(modeCard).join('');
}
