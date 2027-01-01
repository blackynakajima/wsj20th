/* Google アナリティクス（GA4）
   測定ID（G- で始まる文字列）をここに入れると計測が始まる。空のままなら何も読み込まない */
const GA_ID = 'G-KKZ7VVPNFV';

(() => {
  if (!/^G-[A-Z0-9]+$/.test(GA_ID)) { window.wsjTrack = () => {}; return; }
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);

  /* 独自イベント：アンケート・共有・写真の利用状況 */
  window.wsjTrack = (name, params) => gtag('event', name, params || {});
  document.addEventListener('click', e => {
    const a = e.target.closest('a, button');
    if (!a) return;
    if (a.matches('[data-survey]')) {
      const sec = a.closest('section, header');
      wsjTrack('survey_click', { location: sec ? (sec.id || sec.className.split(' ')[0]) : 'unknown' });
    } else if (a.id === 'copyLink' || a.id === 'shareLine' || a.id === 'shareX') {
      wsjTrack('share_click', { method: a.id.replace('share', '').replace('copyLink', 'copy').toLowerCase() });
    } else if (a.matches('.pcell')) {
      wsjTrack('photo_open', { photo: (a.getAttribute('aria-label') || '').replace('の写真を拡大', '') });
    } else if (a.matches('#ptabs button')) {
      wsjTrack('photo_filter', { period: a.firstChild ? a.firstChild.textContent : '' });
    }
  }, true);
})();
