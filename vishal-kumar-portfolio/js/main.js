(() => {
  'use strict';
  const config = window.PORTFOLIO_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  root.classList.add('js');

  // Only allow real HTTP(S) external links, never executable URL schemes.
  function webUrl(value) {
    try { const u = new URL(value); return ['https:', 'http:'].includes(u.protocol) ? u.href : ''; }
    catch { return ''; }
  }
  // Update client-side metadata when a real public URL is configured.
  // Set the same values in HTML before publication so non-JS crawlers receive them.
  const publicUrl = webUrl(config.siteUrl);
  if (publicUrl) {
    const canonical = document.createElement('link'); canonical.rel = 'canonical'; canonical.href = publicUrl;
    if (!document.querySelector('link[rel="canonical"]')) document.head.append(canonical);
    if (!document.querySelector('meta[property="og:url"]')) {
      const og = document.createElement('meta'); og.setAttribute('property', 'og:url'); og.content = publicUrl; document.head.append(og);
    }
    const img = $('meta[property="og:image"]');
    if (img && !webUrl(img.content)) img.content = new URL('assets/images/social-preview.png', publicUrl.endsWith('/') ? publicUrl : publicUrl + '/').href;
  }
  const email = typeof config.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email) ? config.email : '';
  const dialog = $('#notice');
  let lastFocus;
  function notice(title, message) {
    if (typeof dialog.showModal !== 'function') { window.alert(title + '\n\n' + message); return; }
    lastFocus = document.activeElement;
    $('#notice-title').textContent = title;
    $('#notice-text').textContent = message;
    if (!dialog.open) dialog.showModal();
    $('[data-close]', dialog).focus();
  }
  $$('[data-close]', dialog).forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', e => { if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  }});
  dialog.addEventListener('close', () => lastFocus?.focus());

  // Theme persistence, including when storage is unavailable.
  const theme = $('.theme-toggle');
  function setTheme(value) {
    root.dataset.theme = value;
    const dark = value === 'dark';
    theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    $('use', theme).setAttribute('href', dark ? '#i-sun' : '#i-moon');
    $('meta[name="theme-color"]').content = dark ? '#0d1321' : '#f7f9fc';
    try { localStorage.setItem('vk-theme', value); } catch { /* still works in memory */ }
  }
  setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  theme.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  const nav = $('#nav'), menu = $('#menu-toggle');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    $('use', menu).setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  document.addEventListener('click', e => { if (nav.classList.contains('open') && !e.target.closest('.nav-wrap')) setMenu(false); });
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  // A single frame-throttled scroll handler handles progress, nav and back-to-top.
  const navLinks = $$('a', nav);
  const sections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
  const top = $('#back-top'), progress = $('#scroll-progress');
  let ticking = false;
  function updateScroll() {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    const atBottom = scrollable > 0 && scrollY >= scrollable - 8;
    progress.style.width = (scrollable > 0 ? Math.min(100, scrollY / scrollable * 100) : 0) + '%';
    top.hidden = scrollY < 550;
    const offset = $('.header').offsetHeight + 90;
    const active = atBottom ? sections.at(-1) : sections.filter(section => section.getBoundingClientRect().top <= offset).at(-1) || sections[0];
    navLinks.forEach(link => {
      const selected = link.hash === '#' + active.id;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
    ticking = false;
  }
  function requestScroll() { if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); } }
  addEventListener('scroll', requestScroll, { passive: true });
  addEventListener('resize', requestScroll);
  top.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' }); $('.header .brand').focus({ preventScroll: true }); });
  updateScroll();

  // Content stays visible without JS or with reduced motion.
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.remove('pending'); entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .07 });
    $$('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pending'); observer.observe(el); }
    });
    reduced.addEventListener('change', e => { if (e.matches) { observer.disconnect(); $$('.pending').forEach(el => el.classList.remove('pending')); } });
  }

  // Interactive filtering, while native details provide accessible case studies.
  const filters = $$('.filter'), cards = $$('.project-card');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => { item.classList.toggle('active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    let count = 0;
    cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; if (!card.hidden) { card.classList.remove('pending'); count++; } });
    $('#filter-status').textContent = count + (count === 1 ? ' project shown' : ' projects shown');
    requestScroll();
  }));
  $$('details').forEach(details => details.addEventListener('toggle', requestScroll));

  // Social links remain honest when the profile has not been configured.
  $$('[data-social]').forEach(link => {
    const key = link.dataset.social, href = webUrl(config[key]);
    if (href) { link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    else link.addEventListener('click', e => { e.preventDefault(); notice('Profile not configured', 'The ' + (key === 'github' ? 'GitHub' : 'LinkedIn') + ' URL has not been added yet. Add the actual profile URL in js/config.js.'); });
  });
  $$('[data-project-links]').forEach(group => {
    const links = config.projects?.[group.dataset.projectLinks] || {};
    const valid = [['github', 'GitHub repository'], ['demo', 'Live demo']].filter(([key]) => webUrl(links[key]));
    if (valid.length) {
      group.replaceChildren(...valid.map(([key, label]) => {
        const a = document.createElement('a'); a.href = webUrl(links[key]); a.textContent = label; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a;
      }));
    }
  });
  const portrait = $('#profile-image');
  const placeholder = 'assets/images/profile-placeholder.svg';
  portrait.addEventListener('error', () => { if (!portrait.src.endsWith(placeholder)) { portrait.src = placeholder; portrait.alt = 'VK monogram placeholder'; } });
  if (config.photo && config.photo !== placeholder) { portrait.src = config.photo; portrait.alt = 'Professional portrait of Vishal Kumar'; }
  $$('[data-resume]').forEach(button => button.addEventListener('click', async () => {
    if (!config.resumeAvailable || !config.resume) {
      notice('Resume not available yet', 'The resume PDF has not been added. Place it in assets/resume and set resumeAvailable to true in js/config.js.'); return;
    }
    try {
      // On static hosting verify that the configured file exists and is actually a PDF.
      // File URLs cannot be fetched consistently; direct local download uses the configured file.
      if (location.protocol !== 'file:') {
        const result = await fetch(config.resume, { method: 'GET' });
        if (!result.ok) throw new Error('Missing PDF');
        const data = await result.blob();
        if (await data.slice(0, 5).text() !== '%PDF-') throw new Error('Not a PDF');
        const url = URL.createObjectURL(data);
        const a = document.createElement('a'); a.href = url; a.download = 'Vishal-Kumar-Resume.pdf'; document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
      } else {
        const a = document.createElement('a'); a.href = config.resume; a.download = 'Vishal-Kumar-Resume.pdf'; document.body.append(a); a.click(); a.remove();
      }
    } catch { notice('Resume unavailable', 'The configured PDF could not be loaded. Please try again later or check the resume path.'); }
  }));

  const emailDisplay = $('#email-display');
  if (email) { emailDisplay.textContent = email; emailDisplay.href = 'mailto:' + email; }
  else emailDisplay.addEventListener('click', e => { e.preventDefault(); notice('Email not configured', 'A professional email address has not been added yet. Edit js/config.js to enable direct email.'); });
  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(value); return; } catch { /* fallback */ }
    }
    const field = document.createElement('textarea'); field.value = value; field.style.position = 'fixed'; field.style.left = '-9999px';
    document.body.append(field); field.select();
    const ok = document.execCommand('copy'); field.remove(); if (!ok) throw new Error('Clipboard unavailable');
  }
  $('#copy-email').addEventListener('click', async () => {
    if (!email) { notice('Email not configured', 'Add your professional email address in js/config.js first.'); return; }
    try { await copyText(email); notice('Email copied', 'The email address has been copied to your clipboard.'); }
    catch { notice('Copy unavailable', 'Please copy this address manually: ' + email); }
  });
  const form = $('#contact-form');
  const formStatus = $('#form-status');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const values = Object.fromEntries([...data.entries()].map(([key, value]) => [key, String(value).trim()]));
    if (!values.name || !values.subject || !values.message) { formStatus.textContent = 'Please enter a name, subject and message, not only spaces.'; return; }
    if (!email) { formStatus.textContent = 'Contact email is not configured yet. No message was sent.'; return; }
    const body = 'Name: ' + values.name + '\nEmail: ' + values.email + '\n\n' + values.message;
    const url = 'mailto:' + email + '?subject=' + encodeURIComponent(values.subject) + '&body=' + encodeURIComponent(body);
    formStatus.textContent = 'Opening your email app. Review and send the draft there; this site has not sent a message.';
    location.href = url;
  });
  form.querySelector('button[type="submit"]').disabled = false;
  form.addEventListener('input', () => { formStatus.textContent = ''; });
  $('#year').textContent = String(new Date().getFullYear());
})();
