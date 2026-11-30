(() => {
  'use strict';

  document.documentElement.classList.add('js-ready');

  const data = window.SITE_CONTENT || {};

  /* ---------- Utilities ---------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function socialIconSvg(type) {
    switch (type) {
      case 'scholar':
        return `<svg viewBox="0 0 22 22" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M2.5 8.8 L11 4.4 L19.5 8.8 L11 13.2 Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M5.6 10.6 L5.6 15.4 C7.5 16.9 9.3 17.5 11 17.5 C12.7 17.5 14.5 16.9 16.4 15.4 L16.4 10.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M19.2 9.2 L19.2 14.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`;
      case 'github':
        return `<svg viewBox="0 0 22 22" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M9.2 17.8 C5.6 18.8 5.4 15.9 3.8 15.4 M13.4 19.2 L13.4 16.3 C13.5 15.3 13.2 14.4 12.6 13.8 C15.2 13.5 17.8 12.4 17.8 8.3 C17.8 7.1 17.4 6 16.6 5.2 C16.9 4.3 16.8 3.2 16.4 2.4 C16.4 2.4 15.4 2.1 13.3 3.5 C11.7 3.1 10 3.1 8.4 3.5 C6.3 2.1 5.3 2.4 5.3 2.4 C4.9 3.2 4.8 4.3 5.1 5.2 C4.3 6 3.9 7.1 3.9 8.3 C3.9 12.4 6.5 13.5 9.1 13.8 C8.5 14.4 8.2 15.3 8.3 16.3 L8.3 19.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'cv':
        return `<svg viewBox="0 0 22 22" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M6 3.5 H13.2 L17 7.3 V18.5 H6 Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M13 3.5 V7.5 H17 M8.5 11.2 H14.5 M8.5 14.4 H13" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
        </svg>`;
      case 'x':
        return `<svg viewBox="0 0 22 22" width="15" height="15" fill="none" aria-hidden="true">
          <path d="M4.5 4.5 L17.5 17.5 M17.5 4.5 L4.5 17.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        </svg>`;
      case 'linkedin':
        return `<svg viewBox="0 0 22 22" width="16" height="16" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="15" height="15" rx="2.6" stroke="currentColor" stroke-width="1.5"/>
          <path d="M7.5 9.8 V15 M7.5 7.2 V7.3 M11 15 V11.7 C11 10.4 11.9 9.7 13 9.7 C14.1 9.7 14.8 10.4 14.8 11.8 V15 M11 9.8 V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'orcid':
        return `<svg viewBox="0 0 22 22" width="16" height="16" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="1.5"/>
          <path d="M8 9.6 V14.6 M8 7.3 V7.4 M10.6 9.6 H12.6 C14.1 9.6 15 10.6 15 12.1 C15 13.6 14.1 14.6 12.6 14.6 H10.6 V9.6 Z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      default:
        return `<svg viewBox="0 0 22 22" width="16" height="16" fill="none" aria-hidden="true">
          <path d="M9.5 12.5 L12.5 9.5 M8.2 14.8 L6.6 16.4 C5.5 17.5 3.7 17.5 2.6 16.4 C1.5 15.3 1.5 13.5 2.6 12.4 L5.4 9.6 C6.5 8.5 8.3 8.5 9.4 9.6 M13.8 7.2 L15.4 5.6 C16.5 4.5 18.3 4.5 19.4 5.6 C20.5 6.7 20.5 8.5 19.4 9.6 L16.6 12.4 C15.5 13.5 13.7 13.5 12.6 12.4" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/>
        </svg>`;
    }
  }

  function formatAuthors(authors, highlightName) {
    if (!authors) return '';
    const list = Array.isArray(authors) ? authors : [authors];
    const target = (highlightName || '').trim().toLowerCase();

    return list
      .map((author) => {
        const clean = author.replace(/[*†‡\s]+$/g, '').trim().toLowerCase();
        if (target && clean === target) {
          return `<strong class="me">${escapeHtml(author)}</strong>`;
        }
        return escapeHtml(author);
      })
      .join(', ');
  }

  /* ---------- Render Content From content.js ---------- */
  function renderSite() {
    const meta = data.meta || {};
    const profile = data.profile || {};

    if (meta.title) document.title = meta.title;
    const metaDesc = document.getElementById('meta-description');
    if (metaDesc && meta.description) metaDesc.setAttribute('content', meta.description);
    const favicon = document.getElementById('site-favicon');
    if (favicon && meta.favicon) favicon.setAttribute('href', meta.favicon);

    // Header brand
    const brandName = document.getElementById('brand-name');
    const brandLink = document.getElementById('brand-link');
    const brandAvatar = document.getElementById('brand-avatar');
    if (brandName && profile.nameEn) brandName.textContent = profile.nameEn;
    if (brandLink && profile.nameEn) brandLink.setAttribute('aria-label', `${profile.nameEn} Home`);
    if (brandAvatar && profile.navAvatar) brandAvatar.src = profile.navAvatar;

    // Hero kicker
    const kickerEl = document.getElementById('hero-kicker');
    if (kickerEl) {
      const parts = [profile.role, profile.institution].filter(Boolean);
      kickerEl.innerHTML = parts
        .map((part) => `<span>${escapeHtml(part)}</span>`)
        .join('<span class="kicker-sep">/</span>');
    }

    // Hero title
    const titleEl = document.getElementById('hero-title');
    if (titleEl) {
      const cnPart = profile.nameCn
        ? `<span class="hero-cn" lang="zh-Hans">${escapeHtml(profile.nameCn)}</span>`
        : '';
      titleEl.innerHTML = `${escapeHtml(profile.nameEn || 'Your Name')} ${cnPart}`;
    }

    // Hero bio paragraphs
    const bioContainer = document.getElementById('hero-bio-container');
    if (bioContainer && Array.isArray(profile.bio)) {
      bioContainer.innerHTML = profile.bio
        .map((html, idx) => `<p class="${idx === 0 ? 'hero-lead' : 'hero-bio'}">${html}</p>`)
        .join('');
    }

    // Portrait
    const portraitEl = document.getElementById('hero-portrait');
    if (portraitEl) {
      if (profile.portrait) portraitEl.src = profile.portrait;
      portraitEl.alt = `Portrait of ${profile.nameEn || 'Author'}`;
    }

    // Email copy button
    const emailBtn = document.getElementById('hero-email-btn');
    const emailText = document.getElementById('hero-email-text');
    if (emailBtn && emailText && profile.email) {
      emailBtn.setAttribute('data-copy', profile.email);
      emailBtn.setAttribute('aria-label', `Copy email address ${profile.email}`);
      emailText.textContent = profile.email;
    }

    // Social pills
    const socialRow = document.getElementById('hero-social-row');
    if (socialRow && Array.isArray(profile.socials)) {
      if (profile.socials.length !== 2) {
        socialRow.classList.add('is-even');
      }
      socialRow.innerHTML = profile.socials
        .map(
          (item) => `<a class="social-pill" href="${escapeHtml(item.url)}" target="_blank" rel="noopener">
            ${socialIconSvg(item.icon)}
            <span>${escapeHtml(item.label)}</span>
          </a>`
        )
        .join('');
    }

    // Research Vision callout
    const visionCallout = document.getElementById('vision-callout');
    const visionText = document.getElementById('vision-text');
    const vision = profile.researchVision;
    if (visionCallout && visionText) {
      if (vision && vision.enabled && vision.html) {
        visionCallout.hidden = false;
        visionText.innerHTML = `<strong>${escapeHtml(vision.label || 'Research Vision')}</strong> — ${vision.html}`;
      } else {
        visionCallout.hidden = true;
      }
    }

    // 01 News
    const newsData = data.news || {};
    const newsSection = document.getElementById('news');
    const newsList = document.getElementById('news-list');
    const newsFooter = document.getElementById('news-footer');
    const newsToggleLabel = document.getElementById('news-toggle-label');
    const newsTitle = document.getElementById('news-title');
    const newsNote = document.getElementById('news-note');

    if (newsTitle && newsData.title) newsTitle.textContent = newsData.title;
    if (newsNote) newsNote.textContent = newsData.note || '';

    const newsItems = Array.isArray(newsData.items) ? newsData.items : [];
    const visibleCount = Number.isFinite(newsData.visibleCount) ? newsData.visibleCount : 7;

    if (newsSection && newsList) {
      if (!newsItems.length) {
        newsSection.hidden = true;
      } else {
        newsList.innerHTML = newsItems
          .map((item, idx) => {
            const isExtra = idx >= visibleCount;
            return `<li class="news-item${isExtra ? ' news-extra' : ''}"${isExtra ? ' hidden' : ''}>
              <time class="news-date" datetime="${escapeHtml(item.datetime || '')}">${escapeHtml(item.date)}</time>
              <p class="news-text">${item.html}</p>
            </li>`;
          })
          .join('');

        const extraCount = Math.max(0, newsItems.length - visibleCount);
        if (newsFooter && newsToggleLabel) {
          if (extraCount > 0) {
            newsFooter.hidden = false;
            newsToggleLabel.textContent = `Show earlier news (${extraCount})`;
          } else {
            newsFooter.hidden = true;
          }
        }
      }
    }

    // 02 Publications
    const pubData = data.publications || {};
    const pubSection = document.getElementById('publications');
    const pubTitle = document.getElementById('publications-title');
    const pubNote = document.getElementById('publications-note');
    const filterBar = document.getElementById('pub-filter-bar');
    const pubList = document.getElementById('pub-list');

    if (pubTitle && pubData.title) pubTitle.textContent = pubData.title;
    if (pubNote) pubNote.innerHTML = pubData.note || '';

    const pubItems = Array.isArray(pubData.items) ? pubData.items : [];
    const categories = Array.isArray(pubData.categories) ? pubData.categories : [];

    if (pubSection && pubList) {
      if (!pubItems.length) {
        pubSection.hidden = true;
      } else {
        // Render filter tabs with automatic counts
        if (filterBar) {
          if (categories.length > 1) {
            filterBar.hidden = false;
            filterBar.innerHTML = categories
              .map((cat, idx) => {
                const count =
                  cat.key === 'all'
                    ? pubItems.length
                    : pubItems.filter((p) => p.category === cat.key).length;
                const active = idx === 0;
                return `<button type="button" class="filter-tab${active ? ' is-active' : ''}" role="tab" aria-selected="${active}" data-filter="${escapeHtml(cat.key)}">
                  ${escapeHtml(cat.label)} <span class="tab-count">${count}</span>
                </button>`;
              })
              .join('');
          } else {
            filterBar.hidden = true;
          }
        }

        // Render publication cards
        pubList.innerHTML = pubItems
          .map((pub) => {
            const thumb = pub.thumbnail || 'assets/papers/paper-placeholder-1.svg';
            const titleHtml = pub.titleUrl
              ? `<a href="${escapeHtml(pub.titleUrl)}" target="_blank" rel="noopener">${escapeHtml(pub.title)}</a>`
              : escapeHtml(pub.title);

            const actionLinks = (Array.isArray(pub.links) ? pub.links : [])
              .map(
                (l) =>
                  `<a class="pub-link" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
              )
              .join('');

            const hasBibtex = Boolean(pub.bibtex && pub.bibtex.trim());

            return `<li class="pub-item" id="${escapeHtml(pub.id || '')}" data-category="${escapeHtml(pub.category || 'all')}">
              <button type="button" class="pub-thumb-btn" data-lightbox-src="${escapeHtml(thumb)}" data-lightbox-title="${escapeHtml(pub.title)}" aria-label="Enlarge overview figure for ${escapeHtml(pub.title)}">
                <img src="${escapeHtml(thumb)}" alt="${escapeHtml(pub.thumbnailAlt || pub.title)}" loading="lazy">
                <span class="thumb-zoom-hint" aria-hidden="true">
                  <svg viewBox="0 0 18 18" width="13" height="13" fill="none">
                    <circle cx="8" cy="8" r="4.8" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M11.6 11.6 L15.5 15.5 M8 6 L8 10 M6 8 L10 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                </span>
              </button>

              <div class="pub-body">
                <div class="pub-meta">
                  ${pub.venue ? `<span class="venue-tag${pub.venueHighlight ? ' venue-highlight' : ''}">${escapeHtml(pub.venue)}</span>` : ''}
                  ${pub.oral ? `<span class="oral-badge">${escapeHtml(pub.oral)}</span>` : ''}
                  ${pub.status ? `<span class="status-tag">${escapeHtml(pub.status)}</span>` : ''}
                  ${pub.categoryLabel ? `<span class="cat-tag">${escapeHtml(pub.categoryLabel)}</span>` : ''}
                </div>

                <h3 class="pub-title">${titleHtml}</h3>

                <p class="pub-authors">${formatAuthors(pub.authors, profile.authorHighlightName || profile.nameEn)}</p>

                ${pub.award ? `<p class="pub-award">${escapeHtml(pub.award)}</p>` : ''}

                <div class="pub-actions">
                  ${actionLinks}
                  ${hasBibtex ? '<button type="button" class="pub-link bibtex-toggle" aria-expanded="false">BibTeX</button>' : ''}
                </div>

                ${
                  hasBibtex
                    ? `<div class="bibtex-box" hidden>
                        <div class="bibtex-head">
                          <span>BibTeX</span>
                          <button type="button" class="bibtex-copy-btn">Copy</button>
                        </div>
                        <pre><code>${escapeHtml(pub.bibtex.trim())}</code></pre>
                      </div>`
                    : ''
                }
              </div>
            </li>`;
          })
          .join('');
      }
    }

    // 03 Experience
    const expData = data.experience || {};
    const expSection = document.getElementById('experience');
    const expTitle = document.getElementById('experience-title');
    const expGroupsEl = document.getElementById('experience-groups');

    if (expTitle && expData.title) expTitle.textContent = expData.title;
    const expGroups = Array.isArray(expData.groups) ? expData.groups : [];

    if (expSection && expGroupsEl) {
      if (!expGroups.length) {
        expSection.hidden = true;
      } else {
        expGroupsEl.innerHTML = expGroups
          .map((group) => {
            const itemsHtml = (group.items || [])
              .map((item) => {
                const iconHtml = item.logo
                  ? `<img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.org)} logo" width="34" height="34" loading="lazy">`
                  : `<span class="exp-icon-fallback">${escapeHtml(item.shortName || (item.org || 'ORG').slice(0, 3).toUpperCase())}</span>`;

                return `<li class="exp-item">
                  <div class="exp-icon">${iconHtml}</div>
                  <div class="exp-main">
                    <div class="exp-org">${escapeHtml(item.org)}</div>
                    ${item.roleHtml ? `<div class="exp-role">${item.roleHtml}</div>` : ''}
                    ${item.descHtml ? `<p class="exp-desc">${item.descHtml}</p>` : ''}
                  </div>
                  <div class="exp-date">${escapeHtml(item.date || '')}</div>
                </li>`;
              })
              .join('');

            return `<div class="exp-group">
              <h3 class="exp-subhead">${escapeHtml(group.subhead)}</h3>
              <ol class="exp-list">${itemsHtml}</ol>
            </div>`;
          })
          .join('');
      }
    }

    // 04 Honors & Services
    const hsData = data.honorsAndServices || {};
    const hsSection = document.getElementById('honors-services');
    const hsTitle = document.getElementById('honors-services-title');
    const honorsSubhead = document.getElementById('honors-subhead');
    const honorsList = document.getElementById('honors-list');
    const servicesSubhead = document.getElementById('services-subhead');
    const servicesList = document.getElementById('services-list');

    if (hsTitle && hsData.title) hsTitle.textContent = hsData.title;
    if (honorsSubhead && hsData.honorsTitle) honorsSubhead.textContent = hsData.honorsTitle;
    if (servicesSubhead && hsData.servicesTitle) servicesSubhead.textContent = hsData.servicesTitle;

    const honors = Array.isArray(hsData.honors) ? hsData.honors : [];
    const services = Array.isArray(hsData.services) ? hsData.services : [];

    if (hsSection && !honors.length && !services.length) {
      hsSection.hidden = true;
    } else {
      if (honorsList) {
        honorsList.innerHTML = honors
          .map(
            (h) => `<li>
              <span class="honor-name">
                <svg class="mini-star" viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
                  <path d="M8 2 L9.5 6 L13.8 6.4 L10.5 9.2 L11.5 13.4 L8 11.1 L4.5 13.4 L5.5 9.2 L2.2 6.4 L6.5 6 Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/>
                </svg>
                <span>${escapeHtml(h.name)}${h.note ? ` <span class="muted">${escapeHtml(h.note)}</span>` : ''}</span>
              </span>
              <span class="honor-meta">${escapeHtml(h.meta || '')}</span>
            </li>`
          )
          .join('');
      }

      if (servicesList) {
        servicesList.innerHTML = services
          .map(
            (s) => `<div class="service-row">
              <dt>${escapeHtml(s.role)}</dt>
              <dd>${escapeHtml(s.venues)}</dd>
            </div>`
          )
          .join('');
      }
    }

    // Footer
    const footerData = data.footer || {};
    const footerKicker = document.getElementById('footer-kicker');
    const footerEmailBtn = document.getElementById('footer-email-btn');
    const footerSub = document.getElementById('footer-sub');
    const footerLinks = document.getElementById('footer-links');
    const footerUpdated = document.getElementById('footer-updated');

    if (footerKicker && footerData.kicker) footerKicker.textContent = footerData.kicker;
    if (footerEmailBtn && profile.email) {
      footerEmailBtn.textContent = profile.email;
      footerEmailBtn.setAttribute('data-copy', profile.email);
      footerEmailBtn.setAttribute('aria-label', `Copy email address ${profile.email}`);
    }
    if (footerSub) footerSub.textContent = footerData.subtitle || '';
    if (footerUpdated) footerUpdated.textContent = footerData.lastUpdated || '';

    if (footerLinks) {
      const links =
        Array.isArray(footerData.links) && footerData.links.length
          ? footerData.links
          : [
              ...(Array.isArray(profile.socials) ? profile.socials : []),
              ...(profile.email ? [{ label: 'Email', url: `mailto:${profile.email}` }] : [])
            ];

      footerLinks.innerHTML = links
        .map((l) => {
          const isExternal = /^https?:\/\//i.test(l.url || '');
          const extra = isExternal ? ' target="_blank" rel="noopener"' : '';
          return `<a href="${escapeHtml(l.url)}"${extra}>${escapeHtml(l.label)}</a>`;
        })
        .join('');
    }
  }

  // Render content immediately before binding interactive behaviors
  renderSite();

  /* ---------- Theme Toggle (Obsidian Dark ↔ Pink & Blue Light) ---------- */
  function isLightTheme() {
    return document.documentElement.dataset.theme === 'light';
  }

  let footerRedrawCallback = null;

  function applyTheme(theme, persist) {
    const mode = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = mode;

    if (persist) {
      try {
        localStorage.setItem('site-theme', mode);
      } catch (e) {}
    }

    const metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'light' ? '#FAFBFD' : '#070709');
    }

    const profile = data.profile || {};
    const portraitSrc =
      mode === 'light' && profile.portraitLight ? profile.portraitLight : profile.portrait;
    const navAvatarSrc =
      mode === 'light' && profile.navAvatarLight
        ? profile.navAvatarLight
        : mode === 'light' && profile.portraitLight
          ? profile.portraitLight
          : profile.navAvatar;

    const portraitImg = document.getElementById('hero-portrait');
    const brandAvatarImg = document.getElementById('brand-avatar');
    const faviconEl = document.getElementById('site-favicon');

    if (portraitImg && portraitSrc) portraitImg.src = portraitSrc;
    if (brandAvatarImg && navAvatarSrc) brandAvatarImg.src = navAvatarSrc;
    if (faviconEl && navAvatarSrc) faviconEl.setAttribute('href', navAvatarSrc);

    const toggleBtn = document.getElementById('theme-toggle');
    const toggleLabel = document.getElementById('theme-toggle-label');
    if (toggleBtn) {
      const nextIsLight = mode === 'light';
      toggleBtn.setAttribute('aria-pressed', String(nextIsLight));
      toggleBtn.setAttribute(
        'aria-label',
        nextIsLight ? 'Switch to dark mode' : 'Switch to light mode'
      );
    }
    if (toggleLabel) {
      toggleLabel.textContent = mode === 'light' ? 'Dark' : 'Light';
    }

    if (typeof footerRedrawCallback === 'function') {
      footerRedrawCallback();
    }
  }

  const initialTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  applyTheme(initialTheme, false);

  const themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      applyTheme(isLightTheme() ? 'dark' : 'light', true);
    });
  }

  /* ---------- Toast notification ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2200);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(label || 'Copied to clipboard');
    } catch {
      showToast('Copy failed — please copy manually');
    }
  }

  /* ---------- One-click email copy ---------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (value) copyText(value, `Copied ${value}`);
    });
  });

  /* ---------- Collapsible News ---------- */
  const newsToggle = document.getElementById('news-toggle');
  const extraNews = document.querySelectorAll('.news-extra');

  if (newsToggle && extraNews.length) {
    const labelSpan = newsToggle.querySelector('span');
    newsToggle.addEventListener('click', () => {
      const expanded = newsToggle.getAttribute('aria-expanded') === 'true';
      const next = !expanded;
      newsToggle.setAttribute('aria-expanded', String(next));
      extraNews.forEach((item) => {
        item.hidden = !next;
      });
      if (labelSpan) {
        labelSpan.textContent = next
          ? 'Show fewer news'
          : `Show earlier news (${extraNews.length})`;
      }
    });
  }

  /* ---------- Publication category filter ---------- */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const pubItems = document.querySelectorAll('.pub-item');

  function applyFilter(category) {
    filterTabs.forEach((tab) => {
      const active = tab.getAttribute('data-filter') === category;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    pubItems.forEach((item) => {
      const itemCat = item.getAttribute('data-category');
      const show = category === 'all' || itemCat === category;
      item.classList.toggle('is-hidden', !show);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      applyFilter(tab.getAttribute('data-filter') || 'all');
    });
  });

  // If user clicks an anchor pointing to a hidden paper, reset filter to All
  document.querySelectorAll('a[href^="#pub-"]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl && targetEl.classList.contains('is-hidden')) {
        applyFilter('all');
      }
    });
  });

  /* ---------- BibTeX toggle (exclusive accordion + click outside to close) & copy ---------- */
  const bibtexToggles = Array.from(document.querySelectorAll('.bibtex-toggle'));

  function closeAllBibtex(exceptBtn) {
    bibtexToggles.forEach((toggle) => {
      if (toggle === exceptBtn) return;
      toggle.setAttribute('aria-expanded', 'false');
      const box = toggle.closest('.pub-body')?.querySelector('.bibtex-box');
      if (box) box.hidden = true;
    });
  }

  bibtexToggles.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const pubBody = btn.closest('.pub-body');
      const box = pubBody && pubBody.querySelector('.bibtex-box');
      if (!box) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      closeAllBibtex(btn);
      btn.setAttribute('aria-expanded', String(!expanded));
      box.hidden = expanded;
    });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.bibtex-box') && !event.target.closest('.bibtex-toggle')) {
      closeAllBibtex(null);
    }
  });

  document.querySelectorAll('.bibtex-copy-btn').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const code = btn.closest('.bibtex-box')?.querySelector('code');
      if (!code) return;
      copyText(code.textContent.trim(), 'BibTeX copied');
      const original = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    });
  });

  /* ---------- Framework Thumbnail Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  let lastFocused = null;

  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg || !lightboxTitle) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = lightbox.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.src = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  document.querySelectorAll('.pub-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-lightbox-src');
      const title = btn.getAttribute('data-lightbox-title') || '';
      if (src) openLightbox(src, title);
    });
  });

  document.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeLightbox();
      closeAllBibtex(null);
    }
  });

  /* ---------- Brand Avatar Random Greeting ---------- */
  const avatarWrap = document.querySelector('.brand-avatar-wrap');
  const greetingEl = document.getElementById('brand-greeting');
  const brandLink = document.querySelector('.brand');
  const configuredGreetings = data.profile?.greetings;

  if (avatarWrap && greetingEl) {
    const greetings =
      Array.isArray(configuredGreetings) && configuredGreetings.length
        ? configuredGreetings
        : ['Hi there! :)', 'Welcome to my page ✦', 'Nice to meet you ~', '你好呀 ~'];
    let lastGreetingIdx = -1;
    let hideTimer = null;

    function pickGreeting() {
      let idx = Math.floor(Math.random() * greetings.length);
      if (idx === lastGreetingIdx && greetings.length > 1) {
        idx = (idx + 1) % greetings.length;
      }
      lastGreetingIdx = idx;
      return greetings[idx];
    }

    function showGreeting(autoHideMs) {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      greetingEl.textContent = pickGreeting();
      avatarWrap.classList.add('is-greeting');
      if (autoHideMs) {
        hideTimer = setTimeout(() => {
          avatarWrap.classList.remove('is-greeting');
        }, autoHideMs);
      }
    }

    function hideGreeting() {
      if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      avatarWrap.classList.remove('is-greeting');
    }

    avatarWrap.addEventListener('mouseenter', () => showGreeting(0));
    avatarWrap.addEventListener('mouseleave', hideGreeting);

    if (brandLink) {
      brandLink.addEventListener('focus', () => showGreeting(0));
      brandLink.addEventListener('blur', hideGreeting);
      brandLink.addEventListener('click', () => showGreeting(2000));
    }

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.brand')) {
        hideGreeting();
      }
    });
  }

  /* ---------- Active Nav Highlight ---------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sectionIds = navLinks.map((a) => a.getAttribute('href')?.slice(1)).filter(Boolean);
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  function clearActiveNav() {
    navLinks.forEach((link) => link.classList.remove('is-active'));
  }

  if ('IntersectionObserver' in window && sections.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-25% 0px -65% 0px' }
    );
    sections.forEach((sec) => navObs.observe(sec));

    window.addEventListener(
      'scroll',
      () => {
        if (window.scrollY < 140) clearActiveNav();
      },
      { passive: true }
    );
  }

  /* ---------- Dynamic Cyberpunk Neon Signal Waves & Telemetry Grid Footer ---------- */
  const footerEl = document.getElementById('site-footer');
  const tideCanvas = document.getElementById('footer-tide-canvas');

  if (footerEl && tideCanvas && tideCanvas.getContext) {
    const ctx = tideCanvas.getContext('2d');
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;
    let startTime = performance.now();

    let pointerX = -9999;
    let pointerStrength = 0;
    let targetStrength = 0;

    // Ember, amber & titanium data sparks (dark) / Sakura pink & glacier blue sparks (light)
    const darkSparkColors = [
      [255, 107, 44],  // molten ember orange
      [250, 204, 21],  // amber gold
      [203, 213, 225]  // titanium silver
    ];
    const lightSparkColors = [
      [232, 90, 153],  // sakura rose pink
      [47, 124, 246],  // glacier cerulean blue
      [147, 197, 253]  // soft sky mist blue
    ];

    const dataSparks = Array.from({ length: 42 }, (_, i) => ({
      u: (i + 0.5) / 42 + (Math.sin(i * 12.9898) * 0.5) / 42,
      offset: -14 + ((i * 11) % 44),
      size: 1.4 + ((i * 7) % 3) * 0.6,
      phase: i * 1.41,
      speed: 0.9 + ((i * 5) % 9) * 0.11,
      colorIndex: i % 3
    }));

    // Horizontal telemetry scan dashes below the waveform
    const telemetry = Array.from({ length: 14 }, (_, i) => ({
      u: ((i * 0.073 + 0.04) % 0.92) + 0.04,
      yOffset: 24 + ((i * 19) % 64),
      len: 16 + ((i * 11) % 34),
      phase: i * 1.9,
      isSilver: i % 3 === 0
    }));

    function resize() {
      const rect = footerEl.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      tideCanvas.width = Math.round(width * dpr);
      tideCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced) {
        drawFrame(2.4);
      }
    }

    function tideCurve(t, freq, phase) {
      const a = t * freq + phase;
      return Math.sin(a) + 0.22 * Math.sin(2 * a - 0.5);
    }

    function waveY(x, t, cfg) {
      const nx = x / Math.max(width, 640);
      const tide = tideCurve(t, cfg.tideFreq, cfg.tidePhase) * cfg.tideAmp;
      const w1 = Math.sin(nx * Math.PI * 2 * cfg.k1 + t * cfg.s1 + cfg.p1) * cfg.a1;
      const w2 = Math.sin(nx * Math.PI * 2 * cfg.k2 - t * cfg.s2 + cfg.p2) * cfg.a2;
      const w3 = Math.sin(nx * Math.PI * 2 * cfg.k3 + t * cfg.s3 + cfg.p3) * cfg.a3;
      let wake = 0;
      if (pointerStrength > 0.005) {
        const dist = (x - pointerX) / 120;
        wake = Math.exp(-dist * dist) * Math.sin(t * 4.2 - Math.abs(dist) * 4.4) * 5.2 * pointerStrength;
      }
      return cfg.baseY - tide + w1 + w2 + w3 + wake;
    }

    function fillWaveLayer(t, cfg, fillStyle) {
      const step = width > 900 ? 10 : 8;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += step) {
        ctx.lineTo(x, waveY(x, t, cfg));
      }
      ctx.lineTo(width, waveY(width, t, cfg));
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }

    function strokeSignalLine(t, cfg, strokeStyle, lineWidth, yShift) {
      const step = width > 900 ? 10 : 8;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        const y = waveY(x, t, cfg) + yShift;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(width, waveY(width, t, cfg) + yShift);
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'butt';
      ctx.stroke();
    }

    function drawCyberGrid(light) {
      ctx.save();
      ctx.strokeStyle = light ? 'rgba(47, 124, 246, 0.065)' : 'rgba(255, 107, 44, 0.045)';
      ctx.lineWidth = 1;
      const spacing = 48;
      for (let x = 0; x <= width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 60);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 72; y <= height; y += 36) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, width, height);
      pointerStrength += (targetStrength - pointerStrength) * 0.08;
      const light = isLightTheme();

      // 1. Back harmonic carrier (titanium in dark, soft sakura rose in light)
      const backCfg = {
        baseY: 50,
        tideFreq: 0.56,
        tidePhase: 1.15,
        tideAmp: 10,
        k1: 1.7, s1: 0.62, p1: 1.1, a1: 6.5,
        k2: 3.4, s2: 0.86, p2: 2.4, a2: 3.0,
        k3: 6.2, s3: 1.25, p3: 0.5, a3: 1.4
      };
      const backGrad = ctx.createLinearGradient(0, 24, 0, height);
      if (light) {
        backGrad.addColorStop(0, 'rgba(232, 90, 153, 0.15)');
        backGrad.addColorStop(0.35, 'rgba(232, 90, 153, 0.05)');
        backGrad.addColorStop(1, 'rgba(242, 246, 252, 0.2)');
      } else {
        backGrad.addColorStop(0, 'rgba(203, 213, 225, 0.11)');
        backGrad.addColorStop(0.32, 'rgba(203, 213, 225, 0.03)');
        backGrad.addColorStop(1, 'rgba(7, 7, 9, 0.35)');
      }
      fillWaveLayer(t, backCfg, backGrad);
      strokeSignalLine(
        t,
        backCfg,
        light ? 'rgba(232, 90, 153, 0.42)' : 'rgba(203, 213, 225, 0.34)',
        1.15,
        0.5
      );

      // 2. Mid wave (molten ember in dark, glacier sky blue in light)
      const midCfg = {
        baseY: 62,
        tideFreq: 0.64,
        tidePhase: 0.35,
        tideAmp: 12,
        k1: 2.0, s1: -0.74, p1: 2.2, a1: 6.4,
        k2: 3.8, s2: 0.98, p2: 0.6, a2: 3.0,
        k3: 7.0, s3: -1.35, p3: 2.9, a3: 1.3
      };
      const midGrad = ctx.createLinearGradient(0, 34, 0, height);
      if (light) {
        midGrad.addColorStop(0, 'rgba(47, 124, 246, 0.16)');
        midGrad.addColorStop(0.35, 'rgba(235, 242, 255, 0.72)');
        midGrad.addColorStop(1, 'rgba(244, 247, 253, 0.94)');
      } else {
        midGrad.addColorStop(0, 'rgba(255, 107, 44, 0.16)');
        midGrad.addColorStop(0.3, 'rgba(22, 16, 16, 0.68)');
        midGrad.addColorStop(1, 'rgba(10, 10, 13, 0.92)');
      }
      fillWaveLayer(t, midCfg, midGrad);
      strokeSignalLine(
        t,
        midCfg,
        light ? 'rgba(47, 124, 246, 0.48)' : 'rgba(255, 138, 84, 0.45)',
        1.2,
        0.5
      );

      // 3. Foreground floor + gradient crest
      const frontCfg = {
        baseY: 74,
        tideFreq: 0.62,
        tidePhase: 0,
        tideAmp: 14,
        k1: 1.6, s1: 0.78, p1: 0.4, a1: 5.8,
        k2: 3.4, s2: 1.1, p2: 2.1, a2: 2.8,
        k3: 6.8, s3: 1.55, p3: 1.2, a3: 1.2
      };
      const frontGrad = ctx.createLinearGradient(0, 48, 0, height);
      if (light) {
        frontGrad.addColorStop(0, 'rgba(246, 249, 255, 0.96)');
        frontGrad.addColorStop(0.38, '#f5f8fd');
        frontGrad.addColorStop(1, '#fafbfd');
      } else {
        frontGrad.addColorStop(0, 'rgba(16, 15, 19, 0.96)');
        frontGrad.addColorStop(0.35, '#0b0b0f');
        frontGrad.addColorStop(1, '#070709');
      }
      fillWaveLayer(t, frontCfg, frontGrad);

      drawCyberGrid(light);

      const crestGrad = ctx.createLinearGradient(0, 0, width, 0);
      if (light) {
        crestGrad.addColorStop(0, 'rgba(232, 90, 153, 0.85)');
        crestGrad.addColorStop(0.48, 'rgba(168, 120, 240, 0.78)');
        crestGrad.addColorStop(1, 'rgba(47, 124, 246, 0.88)');
      } else {
        crestGrad.addColorStop(0, 'rgba(255, 107, 44, 0.94)');
        crestGrad.addColorStop(0.55, 'rgba(255, 138, 84, 0.8)');
        crestGrad.addColorStop(0.85, 'rgba(250, 204, 21, 0.85)');
        crestGrad.addColorStop(1, 'rgba(226, 232, 240, 0.72)');
      }
      strokeSignalLine(t, frontCfg, crestGrad, 1.85, 0.4);

      // Dashed digital telemetry echo traces
      ctx.save();
      ctx.setLineDash([16, 10, 4, 14, 24, 12]);
      ctx.lineDashOffset = -t * 22;
      strokeSignalLine(
        t,
        frontCfg,
        light ? 'rgba(47, 124, 246, 0.28)' : 'rgba(255, 107, 44, 0.28)',
        1.05,
        8
      );
      ctx.setLineDash([6, 18, 3, 22]);
      ctx.lineDashOffset = t * 14;
      strokeSignalLine(
        t,
        frontCfg,
        light ? 'rgba(232, 90, 153, 0.24)' : 'rgba(203, 213, 225, 0.2)',
        1,
        15
      );
      ctx.restore();

      // Square pixel sparks along the signal crest
      const activeSparkColors = light ? lightSparkColors : darkSparkColors;
      for (let i = 0; i < dataSparks.length; i += 1) {
        const d = dataSparks[i];
        const x = ((d.u + Math.sin(t * 0.24 + d.phase) * 0.012) * width + width) % width;
        const crestY = waveY(x, t, frontCfg);
        const bob = Math.sin(t * d.speed + d.phase) * 2.5;
        const y = crestY + d.offset + bob;
        const pulse = 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(t * (d.speed * 1.8) + d.phase));
        const alpha = (light ? 0.62 : 0.78) * pulse;
        const [r, g, b] = activeSparkColors[d.colorIndex];
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fillRect(x - d.size * 0.5, y - d.size * 0.5, d.size, d.size);
      }

      // Subtle terminal scanline pulses
      for (let i = 0; i < telemetry.length; i += 1) {
        const g = telemetry[i];
        const x = g.u * width + Math.sin(t * 0.4 + g.phase) * 16;
        const y = waveY(x, t, frontCfg) + g.yOffset;
        if (y > height - 12) continue;
        const shimmer = 0.5 + 0.5 * Math.sin(t * 1.3 + g.phase);
        const alpha = (light ? 0.24 : 0.2) * shimmer;
        ctx.beginPath();
        ctx.moveTo(x - g.len * 0.5, y);
        ctx.lineTo(x + g.len * 0.5, y);
        if (light) {
          ctx.strokeStyle = g.isSilver
            ? `rgba(232, 90, 153, ${alpha.toFixed(3)})`
            : `rgba(47, 124, 246, ${alpha.toFixed(3)})`;
        } else {
          ctx.strokeStyle = g.isSilver
            ? `rgba(203, 213, 225, ${alpha.toFixed(3)})`
            : `rgba(255, 107, 44, ${alpha.toFixed(3)})`;
        }
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    footerRedrawCallback = () => {
      if (prefersReduced) {
        drawFrame(2.4);
      }
    };

    function loop(now) {
      if (!isVisible) {
        rafId = null;
        return;
      }
      const elapsed = (now - startTime) * 0.001;
      drawFrame(elapsed);
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (prefersReduced) {
        drawFrame(2.4);
        return;
      }
      if (!rafId && isVisible) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    footerEl.addEventListener('pointermove', (event) => {
      const rect = footerEl.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      targetStrength = 1;
    });

    footerEl.addEventListener('pointerleave', () => {
      targetStrength = 0;
    });

    if ('IntersectionObserver' in window) {
      const visObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) start();
          });
        },
        { rootMargin: '120px 0px' }
      );
      visObs.observe(footerEl);
    }

    if ('ResizeObserver' in window) {
      const resObs = new ResizeObserver(resize);
      resObs.observe(footerEl);
    } else {
      window.addEventListener('resize', resize);
    }

    resize();
    start();
  }

  /* ---------- Click Ember & Titanium Spark Pulse Effect ---------- */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    const splashCanvas = document.createElement('canvas');
    splashCanvas.className = 'click-splash-canvas';
    splashCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(splashCanvas);

    const sCtx = splashCanvas.getContext && splashCanvas.getContext('2d');
    if (sCtx) {
      let vw = 0;
      let vh = 0;
      let fxDpr = 1;
      let splashRaf = null;
      const ripples = [];
      const sparks = [];

      const emberPalette = [
        [255, 107, 44],  // molten ember orange
        [250, 204, 21],  // amber gold
        [203, 213, 225], // titanium silver
        [255, 77, 61]    // hot ember red
      ];

      const sakuraSkyPalette = [
        [232, 90, 153],  // sakura rose pink
        [47, 124, 246],  // glacier cerulean blue
        [244, 114, 182], // soft petal pink
        [96, 165, 250]   // sky blue
      ];

      function resizeSplash() {
        vw = window.innerWidth;
        vh = window.innerHeight;
        fxDpr = Math.min(window.devicePixelRatio || 1, 2);
        splashCanvas.width = Math.round(vw * fxDpr);
        splashCanvas.height = Math.round(vh * fxDpr);
        sCtx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
      }

      function spawnSplash(x, y) {
        const now = performance.now();
        const light = isLightTheme();
        const palette = light ? sakuraSkyPalette : emberPalette;

        ripples.push({
          x,
          y,
          born: now,
          duration: 380,
          r0: 3,
          r1: 22,
          color: light ? [232, 90, 153] : [255, 107, 44],
          alpha: light ? 0.55 : 0.65
        });
        ripples.push({
          x,
          y,
          born: now + 45,
          duration: 330,
          r0: 2,
          r1: 13,
          color: light ? [47, 124, 246] : [203, 213, 225],
          alpha: light ? 0.5 : 0.45
        });

        const count = 10;
        for (let i = 0; i < count; i += 1) {
          const baseAngle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
          const speed = 1.35 + Math.random() * 1.9;
          sparks.push({
            x: x + Math.cos(baseAngle) * 2,
            y: y + Math.sin(baseAngle) * 2,
            vx: Math.cos(baseAngle) * speed,
            vy: Math.sin(baseAngle) * speed,
            size: 1.6 + Math.random() * 1.4,
            born: now,
            duration: 320 + Math.random() * 140,
            color: palette[i % palette.length]
          });
        }

        if (!splashRaf) {
          splashRaf = window.requestAnimationFrame(renderSplash);
        }
      }

      function renderSplash(now) {
        sCtx.clearRect(0, 0, vw, vh);

        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          const rp = ripples[i];
          if (now < rp.born) continue;
          const p = (now - rp.born) / rp.duration;
          if (p >= 1) {
            ripples.splice(i, 1);
            continue;
          }
          const ease = 1 - Math.pow(1 - p, 3);
          const r = rp.r0 + (rp.r1 - rp.r0) * ease;
          const alpha = rp.alpha * (1 - p);
          sCtx.beginPath();
          sCtx.arc(rp.x, rp.y, r, 0, Math.PI * 2);
          sCtx.strokeStyle = `rgba(${rp.color[0]}, ${rp.color[1]}, ${rp.color[2]}, ${alpha.toFixed(3)})`;
          sCtx.lineWidth = Math.max(0.6, 1.3 * (1 - p * 0.5));
          sCtx.stroke();
        }

        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const d = sparks[i];
          const p = (now - d.born) / d.duration;
          if (p >= 1) {
            sparks.splice(i, 1);
            continue;
          }

          d.vx *= 0.92;
          d.vy *= 0.92;
          d.x += d.vx;
          d.y += d.vy;

          const alpha = (1 - Math.pow(p, 1.5)) * 0.95;
          const s = d.size * (1 - p * 0.35);
          const [r, g, b] = d.color;

          sCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          sCtx.fillRect(d.x - s * 0.5, d.y - s * 0.5, s, s);
        }

        if (ripples.length > 0 || sparks.length > 0) {
          splashRaf = window.requestAnimationFrame(renderSplash);
        } else {
          splashRaf = null;
        }
      }

      document.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 && event.pointerType === 'mouse') return;
        spawnSplash(event.clientX, event.clientY);
      });

      window.addEventListener('resize', resizeSplash);
      resizeSplash();
    }
  }
})();
