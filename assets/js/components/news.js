import { newsItems } from '../data/news.js';
import { categoryMeta } from '../config/site.js';
import { $, escapeHtml, icon, initTabs, openModal } from '../utils.js';

let currentFilter = 'all';
let newsBooted = false;

function categoryBadge(category) {
  const meta = categoryMeta[category] || { label: category, tone: 'steel' };
  return `<span class="badge badge--${meta.tone}">${escapeHtml(meta.label)}</span>`;
}

function cardMarkup(item, index) {
  const meta = categoryMeta[item.category] || {};
  const featured = Boolean(item.featured);
  return `
    <article class="news-card ${featured ? 'news-card--featured' : ''}"
      tabindex="0" role="button" data-news-id="${escapeHtml(item.id)}"
      aria-label="Haberi aç: ${escapeHtml(item.title)}"
      style="--d:${Math.min(index * 45, 220)}ms">
      <div class="news-card__media">
        <img src="${item.image}" alt="${escapeHtml(item.imageAlt)}" loading="${index < 2 ? 'eager' : 'lazy'}" />
        <span class="news-card__cat">${categoryBadge(item.category)}</span>
        ${featured ? `<span class="news-card__flag">${icon('bolt')} Öne çıkan</span>` : ''}
      </div>
      <div class="news-card__body">
        <div class="news-card__meta">
          <span>${icon('calendar')} ${escapeHtml(item.date)}</span>
          <span>${icon('clock')} ${escapeHtml(item.readTime)}</span>
          ${!featured ? `<span>${escapeHtml(item.tag || meta.label || '')}</span>` : ''}
        </div>
        <h3 class="news-card__title">${escapeHtml(item.title)}</h3>
        <p class="news-card__excerpt">${escapeHtml(item.excerpt)}</p>
        <span class="news-card__more">Devamını oku ${icon('arrow-right')}</span>
      </div>
    </article>
  `;
}

function renderNews(filter = 'all') {
  const grid = $('#news-grid');
  const empty = $('#news-empty');
  if (!grid) return;
  currentFilter = filter;

  const items = filter === 'all' ? newsItems : newsItems.filter((item) => item.category === filter);
  grid.innerHTML = items.map(cardMarkup).join('');
  if (empty) empty.hidden = items.length > 0;
}

function applyFilter(filter) {
  if (filter === currentFilter) return;
  const grid = $('#news-grid');
  if (!grid) return;
  grid.classList.add('is-switching');
  window.setTimeout(() => {
    renderNews(filter);
    grid.classList.remove('is-switching');
  }, 150);
}

function openNewsItem(id) {
  const item = newsItems.find((news) => news.id === id);
  if (!item) return;

  const modal = $('#news-modal');
  const content = $('#news-modal-content');
  if (!modal || !content) return;

  const meta = categoryMeta[item.category] || { label: item.category, tone: 'steel' };

  content.innerHTML = `
    <article class="news-detail">
      <div class="news-detail__media">
        <img src="${item.image}" alt="${escapeHtml(item.imageAlt)}" />
        <div class="news-detail__badges">
          ${categoryBadge(item.category)}
          <span class="badge badge--steel">${escapeHtml(item.tag || meta.label)}</span>
        </div>
      </div>
      <div class="news-detail__body">
        <div class="news-detail__meta">
          <span>${icon('calendar')} ${escapeHtml(item.date)}</span>
          <span>${icon('clock')} ${escapeHtml(item.readTime)} okuma</span>
          <span>${icon('user')} Bloodfang Ekibi</span>
        </div>
        <h2 class="news-detail__title" id="news-modal-title">${escapeHtml(item.title)}</h2>
        <div class="news-detail__text">
          ${(item.body || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}
        </div>
        ${
          item.bullets
            ? `<ul class="news-detail__list">${item.bullets
                .map((bullet) => `<li>${icon('check')} <span>${escapeHtml(bullet)}</span></li>`)
                .join('')}</ul>`
            : ''
        }
        <div class="news-detail__actions">
          <button class="btn btn--primary" type="button" data-download>${icon('download')} HEMEN İNDİR</button>
          <button class="btn btn--outline" type="button" data-close-modal>KAPAT</button>
        </div>
      </div>
    </article>
  `;

  openModal(modal);
}

export function initNews() {
  if (newsBooted) return;
  newsBooted = true;

  const grid = $('#news-grid');
  const tabs = $('#news-tabs');
  if (!grid || !tabs) return;

  renderNews('all');
  initTabs(tabs, (tab) => applyFilter(tab.dataset.filter));

  grid.addEventListener('click', (event) => {
    const card = event.target.closest('[data-news-id]');
    if (card) openNewsItem(card.dataset.newsId);
  });

  grid.addEventListener('keydown', (event) => {
    if (!['Enter', ' '].includes(event.key)) return;
    const card = event.target.closest('[data-news-id]');
    if (!card) return;
    event.preventDefault();
    openNewsItem(card.dataset.newsId);
  });

  const allButton = $('[data-news-all]');
  if (allButton) {
    allButton.addEventListener('click', () => {
      const allTab = tabs.querySelector('[data-filter="all"]');
      if (allTab && !allTab.classList.contains('is-active')) allTab.click();
      $('#haberler')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}
