import { siteConfig } from '../config/site.js';
import { $, $$, copyText, openModal, toast } from '../utils.js';

let downloadBooted = false;

function syncDownloadUi() {
  const { release, download } = siteConfig;
  const fileEl = $('#download-file');
  if (fileEl) fileEl.textContent = download.fileName || 'BloodFang_Setup.exe';

  const note = $('#download-modal-note');
  const hasUrl = Boolean(download.url);
  if (note) {
    note.textContent = hasUrl
      ? `Kurulum dosyası hazır. İndirme bağlantısı yeni sekmede açılacak. Sürüm ${release.version} · ${release.date}.`
      : 'İstemci sunucuları hazırlanıyor. İndirme bağlantısı yayınlandığında buradan ulaşabilirsin.';
  }
}

function openDownload() {
  syncDownloadUi();
  openModal($('#download-modal'));
}

function startDownload() {
  const { download, release } = siteConfig;
  if (!download.url) {
    toast('İndirme bağlantısı henüz yayında değil. Sürüm hazır olduğunda buradan indirebilirsin.', 'info', 5200);
    return;
  }
  toast(`${release.version} kurulum paketi yeni sekmede açılıyor.`, 'success');
  window.open(download.url, '_blank', 'noopener,noreferrer');
}

export function initDownload() {
  if (downloadBooted) return;
  downloadBooted = true;

  syncDownloadUi();

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-download]');
    if (trigger) {
      event.preventDefault();
      openDownload();
      return;
    }

    const copyTrigger = event.target.closest('[data-copy-checksum]');
    if (copyTrigger) {
      event.preventDefault();
      copyText(siteConfig.release.checksum, 'SHA-256 özeti panoya kopyalandı.');
      return;
    }

    const trailerTrigger = event.target.closest('[data-trailer]');
    if (trailerTrigger) {
      event.preventDefault();
      toast('Fragman yakında yayınlanacak. Takipte kal.', 'info', 4000);
    }
  });

  $('#download-start')?.addEventListener('click', startDownload);
}
