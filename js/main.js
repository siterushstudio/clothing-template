/* ═══════════════════════════════════════════
   VOIDLABEL — Main JS
   Cursor · Loader · Hero · Reveal · FAQ
   ═══════════════════════════════════════════ */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  applyCSSVars();
  applySiteContent();
  initCursor();
  initNav();
  initReveal();
  initFAQ();
  const isHome = document.body.dataset.page === 'home';
  if (isHome) {
    initLoader();
  } else {
    document.getElementById('loader')?.remove();
    initHeroAnim();
  }
  initFilter();
  initWishlist();
  initHorizontalDrag();
  markActiveNav();
  fillFooterYear();
});

/* ── Apply colors from config ── */
function applyCSSVars() {
  if (!window.SITE?.colors) return;
  const r = document.documentElement, c = window.SITE.colors;
  if (c.bg)      r.style.setProperty('--bg',      c.bg);
  if (c.surface) r.style.setProperty('--surface',  c.surface);
  if (c.border)  r.style.setProperty('--border',   c.border);
  if (c.text)    r.style.setProperty('--text',     c.text);
  if (c.muted)   r.style.setProperty('--muted',    c.muted);
  if (c.accent)  r.style.setProperty('--accent',   c.accent);
}

/* ── Config helpers ── */
function cfg(path) {
  return path.split('.').reduce((o, k) => o?.[k], window.SITE);
}

function inPagesDir() {
  return /\/pages\//i.test(location.pathname);
}

function pageUrl(page) {
  const map = {
    home:       inPagesDir() ? '../index.html'       : 'index.html',
    collection: inPagesDir() ? 'collection.html'     : 'pages/collection.html',
    about:      inPagesDir() ? 'about.html'          : 'pages/about.html',
    contact:    inPagesDir() ? 'contact.html'        : 'pages/contact.html',
  };
  return map[page] || page;
}

function tpl(str) {
  if (!str) return '';
  const b = cfg('brand') || {};
  return String(str)
    .replace(/\{brand\}/g, b.name || '')
    .replace(/\{tagline\}/g, b.tagline || '')
    .replace(/\{since\}/g, b.since || '');
}

function setHtml(el, html) {
  if (el) el.innerHTML = tpl(html).replace(/\n/g, '<br>');
}

function setText(el, text) {
  if (el) el.textContent = tpl(text);
}

function catLabel(id) {
  return cfg('collections')?.find(c => c.id === id)?.label || id;
}

const WISH_SVG = '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';

/* ── Apply all site content from config ── */
function applySiteContent() {
  if (!window.SITE) return;
  applyPageMeta();
  applyBrandNames();
  applyDataCfg();
  applyHeroImages();
  renderNav();
  applyHeroCtas();
  renderMarquee();
  renderFilters();
  renderProducts();
  renderAboutExtras();
  applyContactPage();
  renderFooterNav();
  renderFooterSocial();
}

function renderFooterNav() {
  document.querySelectorAll('[data-render-nav-footer]').forEach(ul => {
    const links = (cfg('nav') || []).filter(n => n.page !== 'home');
    ul.innerHTML = links.map(n =>
      `<li><a href="${pageUrl(n.page)}">${n.label}</a></li>`
    ).join('');
  });
}

function applyPageMeta() {
  const page = document.body.dataset.page;
  const meta = cfg(`pages.${page}`);
  if (!meta) return;
  document.title = tpl(meta.title);
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = tpl(meta.description);
  const og = document.querySelector('meta[property="og:title"]');
  if (og) og.content = tpl(meta.title);
  const ogImg = document.querySelector('meta[property="og:image"]');
  if (ogImg && cfg('brand.ogImage')) ogImg.content = cfg('brand.ogImage');
}

function applyBrandNames() {
  document.querySelectorAll('[data-brand]').forEach(el => setText(el, cfg('brand.name')));
}

function applyDataCfg() {
  document.querySelectorAll('[data-cfg]').forEach(el => setText(el, cfg(el.dataset.cfg)));
  document.querySelectorAll('[data-cfg-html]').forEach(el => setHtml(el, cfg(el.dataset.cfgHtml)));
  document.querySelectorAll('[data-cfg-src]').forEach(el => {
    const v = cfg(el.dataset.cfgSrc);
    if (v) el.src = v;
  });
  document.querySelectorAll('[data-cfg-href]').forEach(el => {
    const key = el.dataset.cfgHref;
    if (key === 'whatsapp') el.href = cfg('contact.whatsapp');
    else if (key.startsWith('page:')) el.href = pageUrl(key.slice(5));
    else {
      const v = cfg(key);
      if (v) el.href = v;
    }
  });
  document.querySelectorAll('[data-cfg-page]').forEach(el => {
    el.href = pageUrl(el.dataset.cfgPage);
  });
}

function renderNav() {
  const links = cfg('nav');
  if (!links) return;
  const ul = document.querySelector('.nav-links');
  if (ul) {
    ul.innerHTML = links.map(n =>
      `<li><a href="${pageUrl(n.page)}">${n.label}</a></li>`
    ).join('');
  }
  const mob = document.querySelector('.mob-menu');
  if (mob) {
    mob.innerHTML = links.map(n =>
      `<a href="${pageUrl(n.page)}">${n.label}</a>`
    ).join('');
  }
  const nc = cfg('navContact');
  const btn = document.querySelector('.nav-contact');
  if (btn && nc) {
    btn.textContent = nc.label;
    btn.href = pageUrl(nc.page);
  }
}

function applyHeroImages() {
  if (document.body.dataset.page !== 'home') return;
  const wrap = document.querySelector('[data-hero-bg]');
  const desktop = cfg('hero.bgImageDesktop') || cfg('hero.bgImage');
  const mobile  = cfg('hero.bgImageMobile')  || desktop;
  if (!wrap || !desktop) return;
  const alt = `${cfg('brand.name')} ${cfg('brand.season') || ''}`.trim();
  wrap.innerHTML = `
    <picture>
      <source media="(max-width: 768px)" srcset="${mobile}">
      <img src="${desktop}" alt="${alt}"/>
    </picture>`;
}

function applyHeroCtas() {
  [['hero.cta1', '[data-hero-cta="1"]'], ['hero.cta2', '[data-hero-cta="2"]']].forEach(([path, sel]) => {
    const c = cfg(path);
    const a = document.querySelector(sel);
    if (!c || !a) return;
    a.href = pageUrl(c.page);
    const span = a.querySelector('span');
    if (span) span.textContent = c.text;
  });
  document.querySelectorAll('[data-home-cta]').forEach(a => {
    const key = a.dataset.homeCta;
    if (key === 'whatsapp') a.href = cfg('contact.whatsapp');
    else if (key === 'contact') a.href = pageUrl('contact');
    else if (key === 'collection') a.href = pageUrl('collection');
    else if (key === 'about') a.href = pageUrl('about');
  });
}

function renderMarquee() {
  const items = cfg('home.marquee');
  const track = document.querySelector('.marquee-t');
  if (!items?.length || !track) return;
  const html = items.map(t =>
    `<div class="marquee-i">${tpl(t)} <span class="dot">●</span></div>`
  ).join('');
  track.innerHTML = html + html;
}

function renderFilters() {
  const bar = document.querySelector('[data-render-filters]');
  const cats = cfg('collections');
  if (!bar || !cats) return;
  bar.innerHTML = cats.map((c, i) =>
    `<button class="f-btn${i === 0 ? ' active' : ''}" data-filter="${c.id}">${c.label}</button>`
  ).join('');
}

function renderProducts() {
  const grid = document.querySelector('[data-render-products]');
  if (!grid) return;
  let list = cfg('products') || [];
  if (grid.dataset.featuredOnly === 'true') {
    const ids = cfg('home.featuredProductIds') || [];
    list = list.filter(p => ids.includes(p.id));
  }
  grid.innerHTML = list.map((p, i) => productCardHtml(p, i)).join('');
}

function productCardHtml(p, i) {
  const raw = p.images?.[0] || '';
  const img = raw.includes('?') ? `${raw}&w=700&q=80` : `${raw}?w=700&q=80`;
  const delay = i > 0 ? ` data-d="${Math.min(i, 3)}"` : '';
  const badgeCls = p.badge?.toLowerCase() === 'limited' ? ' limited' : '';
  const badge = p.badge
    ? `<div class="prod-badge${badgeCls}">${p.badge}</div>` : '';
  return `
    <div class="prod-card reveal${delay}" data-pid="${p.id}" data-cat="${p.category}">
      ${badge}
      <button class="prod-wish" aria-label="Wishlist">${WISH_SVG}</button>
      <div class="prod-card-img">
        <img src="${img}" alt="${p.name}" loading="lazy"/>
      </div>
      <div class="prod-card-info">
        <div class="prod-card-top">
          <div class="prod-name">${p.name}</div>
          <div class="prod-price">${p.price}</div>
        </div>
        <div class="prod-cat">${catLabel(p.category)}</div>
      </div>
    </div>`;
}

function renderAboutExtras() {
  const statsEl = document.querySelector('[data-render-stats]');
  const stats = cfg('about.stats');
  if (statsEl && stats) {
    statsEl.innerHTML = stats.map((s, i) => `
      <div class="stat-cell reveal" data-d="${i + 1}">
        <div class="stat-val">${s.value}</div>
        <div class="stat-lbl">${s.label}</div>
      </div>`).join('');
  }
  const valsEl = document.querySelector('[data-render-values]');
  const values = cfg('about.values');
  if (valsEl && values) {
    valsEl.innerHTML = values.map((v, i) => `
      <div style="padding:40px 0;border-top:1px solid var(--border);display:grid;grid-template-columns:80px 1fr;gap:32px;" class="reveal">
        <p class="t-label" style="color:var(--accent);padding-top:6px;">0${i + 1}</p>
        <div>
          <h3 class="t-h3" style="margin-bottom:12px;">${v.title}</h3>
          <p class="t-body" style="max-width:500px;">${v.desc}</p>
        </div>
      </div>`).join('');
  }
}

function applyContactPage() {
  if (document.body.dataset.page !== 'contact') return;
  const c = cfg('contact');
  if (!c) return;
  const email = document.querySelector('[data-contact-email]');
  if (email) {
    email.textContent = c.email;
    email.href = `mailto:${c.email}`;
  }
  const phone = document.querySelector('[data-contact-phone]');
  if (phone) {
    phone.textContent = c.phone;
    phone.href = `tel:${c.phone.replace(/\s+/g, '')}`;
  }
  const wa = document.querySelector('[data-contact-whatsapp]');
  if (wa) wa.href = c.whatsapp;
  const ig = document.querySelector('[data-contact-instagram]');
  if (ig) {
    ig.href = c.instagram;
    ig.textContent = cfg('brand.instagram') || c.instagram;
  }
  const storeImg = document.querySelector('[data-contact-store-img]');
  if (storeImg && c.storeImage) storeImg.src = c.storeImage;
  const addr = document.querySelector('[data-contact-address]');
  if (addr && c.store) {
    addr.innerHTML = `${c.store.address}<br>${c.store.city}`;
  }
  const hours = document.querySelector('[data-contact-hours]');
  if (hours && c.store) hours.innerHTML = c.store.hours.replace(' | ', '<br>');
}

function renderFooterSocial() {
  const social = cfg('footer.social');
  document.querySelectorAll('[data-render-social]').forEach(ul => {
    if (!social) return;
    ul.innerHTML = social.map(s =>
      `<li><a href="${s.href}" target="_blank" rel="noopener">${s.label}</a></li>`
    ).join('');
  });
  document.querySelectorAll('.footer-copy').forEach(el => {
    const name = cfg('brand.name');
    const rights = cfg('footer.rights');
    const yr = new Date().getFullYear();
    el.innerHTML = `© <span class="yr">${yr}</span> ${name}. ${rights}`;
  });
}

/* ── Cursor ── */
function initCursor() {
  const dot  = document.getElementById('cur');
  const ring = document.getElementById('cur-r');
  if (!dot || !ring) return;
  let rx = 0, ry = 0, mx = 0, my = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });
  const tick = () => {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(tick);
  };
  tick();
}

/* ── Loader (home only) ── */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) { initHeroAnim(); return; }
  const fill = loader.querySelector('.ld-fill');
  const pct  = loader.querySelector('.ld-pct');
  document.body.style.overflow = 'hidden';
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 22;
    if (p >= 100) {
      p = 100;
      clearInterval(iv);
      if (fill) fill.style.width = '100%';
      if (pct)  pct.textContent  = '100%';
      setTimeout(() => {
        loader.classList.add('out');
        document.body.style.overflow = '';
        initHeroAnim();
      }, 350);
    } else {
      if (fill) fill.style.width = p + '%';
      if (pct)  pct.textContent  = Math.floor(p) + '%';
    }
  }, 55);
}

/* ── Hero word reveal ── */
function initHeroAnim() {
  // split words
  document.querySelectorAll('.h-line').forEach(line => {
    if (line.querySelector('.h-word')) return;
    const words = line.textContent.trim().split(/\s+/);
    line.innerHTML = words.map(w => `<span class="h-word">${w}&nbsp;</span>`).join('');
  });
  // animate
  const words   = document.querySelectorAll('.h-word');
  const eyebrow = document.querySelector('.hero-eyebrow');
  const meta    = document.querySelector('.hero-meta');
  const ctas    = document.querySelector('.hero-ctas');
  const scroll  = document.querySelector('.hero-scroll');

  words.forEach((w, i) => setTimeout(() => {
    w.style.transition = `transform 1s cubic-bezier(0.16,1,0.3,1) ${i * 0.07}s`;
    w.style.transform  = 'translateY(0)';
  }, 80));

  const show = (el, delay) => el && setTimeout(() => el.classList.add('show'), delay);
  show(eyebrow, 150);
  show(meta,    800);
  show(ctas,    980);
  show(scroll, 1400);

  // hero bg subtle zoom out
  const bg = document.querySelector('.hero-bg img');
  if (bg) setTimeout(() => { bg.style.transform = 'scale(1)'; bg.style.transition = 'transform 14s linear'; }, 200);

  // hero parallax on scroll
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (bg) bg.style.transform = `scale(1) translateY(${y * 0.18}px)`;
  }, { passive: true });
}

/* ── Nav ── */
function initNav() {
  const nav    = document.querySelector('.nav');
  const burger = document.querySelector('.burger');
  const mob    = document.querySelector('.mob-menu');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
  if (burger && mob) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      mob.classList.toggle('open');
      document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open');
      mob.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }
}

/* ── Scroll Reveal ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r,.reveal-s,.clip-wrap');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => io.observe(el));
}

/* ── FAQ ── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => {
        i.classList.remove('open');
        const ia = i.querySelector('.faq-a');
        if (ia) ia.style.maxHeight = '0';
      });
      if (!open) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* ── Product Filter ── */
function initFilter() {
  const btns  = document.querySelectorAll('.f-btn');
  const cards = document.querySelectorAll('.prod-card[data-cat]');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.style.opacity    = '0';
        card.style.transform  = 'scale(0.95)';
        card.style.pointerEvents = 'none';
        setTimeout(() => {
          card.style.display = match ? '' : 'none';
          if (match) setTimeout(() => {
            card.style.opacity    = '1';
            card.style.transform  = 'none';
            card.style.pointerEvents = '';
          }, 20);
        }, 180);
      });
    });
  });
  // init transitions
  cards.forEach(c => {
    c.style.transition = 'opacity .4s, transform .4s';
  });
}

/* ── Wishlist ── */
function initWishlist() {
  document.querySelectorAll('.prod-wish').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.classList.toggle('active');
    });
  });
}

/* ── Horizontal drag scroll ── */
function initHorizontalDrag() {
  document.querySelectorAll('.h-drag').forEach(el => {
    let down = false, sx, sl;
    el.addEventListener('mousedown', e => { down = true; sx = e.pageX - el.offsetLeft; sl = el.scrollLeft; });
    el.addEventListener('mouseleave', () => down = false);
    el.addEventListener('mouseup',   () => down = false);
    el.addEventListener('mousemove', e => {
      if (!down) return;
      e.preventDefault();
      el.scrollLeft = sl - (e.pageX - el.offsetLeft - sx) * 1.4;
    });
  });
}

/* ── Active nav link ── */
function markActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a, .mob-menu a').forEach(a => {
    if (a.href === window.location.href || (path.includes(a.getAttribute('href')?.split('/').pop()))) {
      a.classList.add('active');
    }
  });
}

/* ── Footer year ── */
function fillFooterYear() {
  document.querySelectorAll('.yr').forEach(el => el.textContent = new Date().getFullYear());
}
