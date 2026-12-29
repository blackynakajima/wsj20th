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

  /* --- hero: スクロールで「20」が薄くなりながら、遅れて上へ抜ける --- */
  const num = document.querySelector('.hero-collage .hero-num');
  const col = document.querySelector('.hero-collage');
  if (num && col && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let target = 0, now = 0, ticking = false;
    const measure = () => {
      const r = col.getBoundingClientRect();
      // コラージュが画面上端から抜けていく割合（0〜1）
      target = Math.min(1, Math.max(0, (-r.top + 40) / (r.height * 0.9)));
      if (!ticking) { ticking = true; requestAnimationFrame(step); }
    };
    const step = () => {
      now += (target - now) * 0.09;           // 追いかけ係数：小さいほど遅れてついてくる
      const h = col.offsetHeight;
      num.style.transform = 'translateY(' + (-now * h * 0.55).toFixed(1) + 'px)';
      num.style.opacity = (1 - now * 0.9).toFixed(3);
      if (Math.abs(target - now) > 0.001) requestAnimationFrame(step);
      else ticking = false;
    };
    addEventListener('scroll', measure, { passive: true });
    addEventListener('resize', measure);
    measure();
  }

  /* --- photos: marquee / gallery / lightbox --- */
  const P = window.WSJ_PHOTOS || [];
  const PER = window.WSJ_PERIODS || [];
  const thumb = id => 'assets/photos/thumb/' + id + '.jpg';
  const full = id => 'assets/photos/full/' + id + '.jpg';
  const label = p => p.year + '　' + p.place + (p.cap ? '・' + p.cap : '');

  const mq = document.getElementById('marquee');
  if (mq && P.length) {
    const html = P.map(p => '<img src="' + thumb(p.id) + '" alt="" loading="lazy" width="320" height="213">').join('');
    mq.innerHTML = html + html; // 2周分並べて切れ目なく流す
  }

  const grid = document.getElementById('pgrid');
  const tabs = document.getElementById('ptabs');
  const empty = document.getElementById('pempty');
  let shown = P;
  const lb = document.getElementById('lb');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  let cur = 0, lastFocus = null;

  function render(list) {
    shown = list;
    grid.innerHTML = list.map((p, i) =>
      '<button class="pcell" type="button" data-i="' + i + '" aria-label="' + label(p) + 'の写真を拡大">' +
      '<img src="' + thumb(p.id) + '" alt="" loading="lazy"><span>' + p.year + '　' + p.place + '</span></button>'
    ).join('');
    empty.hidden = list.length > 0;
  }
  if (grid && tabs) {
    const opts = [{ label: 'すべて', from: 0, to: 9999 }].concat(PER);
    tabs.innerHTML = opts.map((o, i) => {
      const n = P.filter(p => p.year >= o.from && p.year <= o.to).length;
      return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + o.label + '<small>' + n + '</small></button>';
    }).join('');
    tabs.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const o = opts[+b.dataset.i];
      tabs.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
      render(P.filter(p => p.year >= o.from && p.year <= o.to));
    });
    grid.addEventListener('click', e => {
      const c = e.target.closest('.pcell'); if (c) open(+c.dataset.i);
    });
    render(P);
  }

  function show(i) {
    cur = (i + shown.length) % shown.length;
    const p = shown[cur];
    lbImg.src = full(p.id);
    lbImg.alt = label(p);
    lbCap.textContent = label(p) + '　（' + (cur + 1) + ' / ' + shown.length + '）';
  }
  function open(i) {
    lastFocus = document.activeElement;
    lb.hidden = false; document.body.classList.add('lb-open');
    show(i); document.getElementById('lbClose').focus();
  }
  function shut() {
    lb.hidden = true; document.body.classList.remove('lb-open');
    if (lastFocus) lastFocus.focus();
  }
  if (lb) {
    document.getElementById('lbClose').onclick = shut;
    document.getElementById('lbPrev').onclick = () => show(cur - 1);
    document.getElementById('lbNext').onclick = () => show(cur + 1);
    lb.addEventListener('click', e => { if (e.target === lb) shut(); });
    addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') shut();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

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
  const targets = document.querySelectorAll('.sec h2, .quote, .prose, .three li, .who-card, .share, .timeline li, .sec-photo, .band, .pgrid, .list, .faq-list, .final-cta h2');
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
