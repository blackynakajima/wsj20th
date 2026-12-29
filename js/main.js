/* WSJ 20th — Ver.08 */

/* ===== 公開時にここだけ書き換える =====
   Googleフォームの「回答用URL」（https://docs.google.com/forms/d/e/.../viewform）
   空のままなら「公開準備中」表示になる */
const SURVEY_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeucoSwzFCIxbbngnotCJSYUoMfA-3BZh9Vx-CgxvFCmWz4FA/viewform';
/* ======================================= */

(() => {
  const root = document.documentElement;
  root.classList.add('js');

  /* --- survey links --- */
  if (/^https:\/\//.test(SURVEY_URL)) {
    document.querySelectorAll('[data-survey]').forEach(a => {
      a.href = SURVEY_URL;
      a.target = '_blank';
      a.rel = 'noopener';
    });
    const st = document.getElementById('surveyStatus');
    if (st) st.innerHTML = '<p><b>回答受付中です。</b>上のカードからご自身に当てはまるものを選んでください。</p>';
  }

  /* --- share --- */
  const pageUrl = location.href.split('#')[0];
  const shareText = 'あのときの子どもたちは、いま。ウィーラースクールジャパン20周年 調査プロジェクト';
  const line = document.getElementById('shareLine');
  const x = document.getElementById('shareX');
  if (line) line.href = 'https://social-plugins.line.me/lineit/share?url=' + encodeURIComponent(pageUrl);
  if (x) x.href = 'https://x.com/intent/post?text=' + encodeURIComponent(shareText) + '&url=' + encodeURIComponent(pageUrl);
  const copy = document.getElementById('copyLink');
  if (copy) copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(pageUrl); copy.textContent = 'コピーしました'; }
    catch { copy.textContent = pageUrl; }
    setTimeout(() => { copy.textContent = 'リンクをコピー'; }, 2400);
  });

  /* --- menu --- */
  const btn = document.getElementById('menuBtn');
  const close = () => { document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'メニューを開く'); };
  btn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  });
  document.querySelectorAll('#gnav a').forEach(a => a.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  /* --- progress --- */
  const bar = document.querySelector('.progress i');
  const onScroll = () => {
    const h = root.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!('IntersectionObserver' in window)) return;

  /* --- current section in nav --- */
  const links = [...document.querySelectorAll('#gnav a')];
  const secObs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + e.target.id;
        a.classList.toggle('is-current', on);
        on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => secObs.observe(s));

  /* --- reveal --- */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll('.sec h2, .quote, .prose, .three li, .who-card, .share, .timeline li, .archive, .list, .faq-list, .final-cta h2');
  const rvObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); rvObs.unobserve(e.target); }
  }), { threshold: .12 });
  targets.forEach((t, i) => {
    if (t.getBoundingClientRect().top < innerHeight) return;
    t.classList.add('rv');
    t.style.transitionDelay = (t.matches('.three li, .who-card, .timeline li') ? (i % 3) * 80 : 0) + 'ms';
    rvObs.observe(t);
  });
})();
