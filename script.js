'use strict';

const CONTENT_URL = './data/content.json';
const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);
const THEME_STORAGE_KEY = 'theme';
const VALID_THEMES = new Set(['dark', 'light']);

const THEME_ICONS = {
  sun: `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  `,
  moon: `
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
    </svg>
  `,
};

const PLATFORM_ICONS = {
  behance: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" focusable="false">
      <path d="M1.5 6.8h5.2c2.1 0 3.45 1.08 3.45 2.78 0 1.2-.62 2.1-1.7 2.48 1.4.38 2.18 1.42 2.18 2.86 0 1.96-1.5 3.28-3.95 3.28H1.5V6.8zm2.32 4.46h2.56c.96 0 1.56-.48 1.56-1.3 0-.82-.6-1.28-1.56-1.28H3.82v2.58zm0 5.04h2.78c1.08 0 1.74-.52 1.74-1.44 0-.9-.66-1.44-1.74-1.44H3.82v2.88z" fill="currentColor"/>
      <path d="M14.1 8.4h5.1v1.45h-5.1V8.4zm2.55 2.3c2.65 0 4.35 1.9 4.35 4.58 0 .28-.02.6-.08.86h-6.42c.16 1.22 1.06 2.02 2.36 2.02.96 0 1.68-.4 2.06-1.06h1.96c-.52 1.62-2 2.7-4.04 2.7-2.64 0-4.46-1.84-4.46-4.56 0-2.7 1.82-4.54 4.27-4.54zm-2.1 3.92h4.24c-.16-1.14-.96-1.92-2.08-1.92-1.14 0-1.94.78-2.16 1.92z" fill="currentColor"/>
    </svg>
  `,
  instagram: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  `,
  linkedin: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="3.5" fill="currentColor" />
      <circle cx="7.75" cy="8.25" r="1.25" fill="var(--bg-card)" />
      <path d="M6.65 10.6h2.2v6.9h-2.2v-6.9zm3.65 0h2.1v.98c.38-.66 1.12-1.15 2.18-1.15 1.78 0 2.77 1.15 2.77 3.06v4.01h-2.2v-3.64c0-.95-.38-1.56-1.26-1.56-.84 0-1.39.58-1.39 1.56v3.64H10.3v-6.9z" fill="var(--bg-card)" />
    </svg>
  `,
  amazon: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" focusable="false">
      <path d="M14.7 13.72c0 .92.02 1.68-.44 2.5-.38.67-.98 1.08-1.65 1.08-.92 0-1.46-.7-1.46-1.74 0-2.04 1.83-2.41 3.55-2.41v.57zm2.4 5.83c-.16.14-.38.15-.56.05-.79-.65-.93-.96-1.36-1.58-1.3 1.32-2.22 1.72-3.9 1.72-1.99 0-3.54-1.23-3.54-3.69 0-1.92 1.04-3.23 2.53-3.87 1.29-.57 3.09-.67 4.46-.83v-.31c0-.57.04-1.25-.29-1.74-.29-.44-.85-.62-1.34-.62-.91 0-1.72.47-1.92 1.43-.04.22-.2.43-.42.44l-2.34-.25c-.2-.05-.42-.21-.36-.52.54-2.85 3.12-3.71 5.42-3.71 1.18 0 2.72.31 3.65 1.2 1.18 1.1 1.07 2.57 1.07 4.17v3.78c0 1.14.47 1.64.92 2.25.16.22.19.48-.01.65-.5.42-1.39 1.19-1.88 1.62h-.09z" fill="currentColor" transform="translate(0 -1.5) scale(0.95)" />
      <path d="M4.2 18.6c4.4 2.55 10.6 2.55 15.2-.15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      <path d="M17.5 17.3l2.25.88-.62 2.32" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
  goodreads: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 6.2C10.5 4.8 8.3 4 5.5 4H3.5A1.5 1.5 0 0 0 2 5.5v11A1.5 1.5 0 0 0 3.5 18h2.8c2.4 0 4.4.7 5.7 2 1.3-1.3 3.3-2 5.7-2h2.8a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 20.5 4h-2c-2.8 0-5 .8-6.5 2.2Z" />
      <path d="M12 6.2V20" />
    </svg>
  `,
  github: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2.25C6.615 2.25 2.25 6.615 2.25 12c0 4.31 2.794 7.965 6.668 9.254.487.09.666-.211.666-.469 0-.231-.009-.843-.013-1.655-2.712.589-3.285-1.307-3.285-1.307-.443-1.126-1.082-1.426-1.082-1.426-.885-.605.067-.593.067-.593.978.069 1.493 1.005 1.493 1.005.87 1.49 2.281 1.06 2.837.81.088-.63.34-1.06.619-1.304-2.165-.246-4.442-1.083-4.442-4.82 0-1.065.38-1.936 1.004-2.618-.101-.247-.435-1.239.095-2.582 0 0 .819-.262 2.683 1a9.35 9.35 0 0 1 2.442-.328c.828.004 1.663.112 2.442.328 1.863-1.262 2.681-1 2.681-1 .532 1.343.198 2.335.097 2.582.625.682 1.003 1.553 1.003 2.618 0 3.747-2.281 4.571-4.453 4.812.35.302.662.898.662 1.81 0 1.306-.012 2.36-.012 2.68 0 .26.176.564.671.468A9.752 9.752 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75Z" />
    </svg>
  `,
  link: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  `,
};

function sanitizeExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function getPlatformIconSvg(iconKey) {
  const key = typeof iconKey === 'string' ? iconKey.trim().toLowerCase() : '';
  return PLATFORM_ICONS[key] || PLATFORM_ICONS.link;
}

function prepareCreativeSpaceLinks(links) {
  if (!Array.isArray(links)) return [];
  return links
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const safeUrl = sanitizeExternalUrl(item.url);
      if (!safeUrl || typeof item.title !== 'string' || !item.title.trim()) {
        return null;
      }
      return {
        id: typeof item.id === 'string' ? item.id.trim() : item.title.toLowerCase().replace(/\s+/g, '-'),
        title: item.title.trim(),
        url: safeUrl,
        icon: typeof item.icon === 'string' && item.icon.trim() ? item.icon.trim() : 'link',
      };
    })
    .filter(Boolean);
}

function buildProfileJsonLd(content) {
  const siteUrl = sanitizeExternalUrl(content?.site?.url) || 'https://sabarna05.github.io/';
  const personId = `${siteUrl}#person`;
  const websiteId = `${siteUrl}#website`;
  const profilePageId = `${siteUrl}#profilepage`;
  const primaryImageId = `${siteUrl}#primaryimage`;
  const profile = content?.profile || {};
  const links = prepareCreativeSpaceLinks(content?.creativeSpaceLinks);
  const sameAs = links.map((link) => link.url);

  const avatarSrc = profile?.avatar?.src || './assets/sabarna-karmakar.jpeg';
  const absoluteImageUrl = new URL(avatarSrc.replace(/^\.\//, ''), siteUrl).toString();
  const imageCaption =
    profile?.avatar?.alt ||
    'Portrait photograph of Sabarna Karmakar, graphic designer, writer, and independent creator';
  const siteTitle =
    content?.site?.title ||
    `${profile.name || 'Sabarna Karmakar'} | Graphic Designer, Writer & Independent Creator`;
  const siteDescription = content?.site?.description || profile.description || '';

  const personDescription =
    typeof profile.schemaDescription === 'string' && profile.schemaDescription.trim()
      ? profile.schemaDescription.trim()
      : Array.isArray(content?.about?.biography)
        ? content.about.biography.join(' ')
        : siteDescription;

  const graph = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteUrl,
      name: profile.name || 'Sabarna Karmakar',
      description: siteDescription,
      inLanguage: 'en',
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': profilePageId,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: 'en',
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
      primaryImageOfPage: { '@id': primaryImageId },
    },
    {
      '@type': 'ImageObject',
      '@id': primaryImageId,
      url: absoluteImageUrl,
      contentUrl: absoluteImageUrl,
      width: 2048,
      height: 2048,
      caption: imageCaption,
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.name || 'Sabarna Karmakar',
      jobTitle: profile.jobTitle || 'Graphic Designer',
      description: personDescription,
      url: siteUrl,
      mainEntityOfPage: { '@id': profilePageId },
      image: absoluteImageUrl,
      knowsAbout: Array.isArray(profile.interests) ? profile.interests.filter(Boolean) : [],
      sameAs,
    },
  ];

  if (Array.isArray(content?.publications)) {
    for (const book of content.publications) {
      if (!book || typeof book.title !== 'string' || !book.title.trim()) continue;
      const bookNode = {
        '@type': 'Book',
        '@id': `${siteUrl}#${book.id || book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        name: book.title.trim(),
        inLanguage: 'en',
        author: { '@id': personId },
      };
      const bookUrl = sanitizeExternalUrl(book.url);
      if (bookUrl) bookNode.url = bookUrl;
      graph.push(bookNode);
    }
  }

  if (Array.isArray(content?.creativeWorks)) {
    for (const work of content.creativeWorks) {
      if (!work || typeof work.title !== 'string' || !work.title.trim()) continue;
      const workNode = {
        '@type': work.type || 'CreativeWork',
        '@id': `${siteUrl}#${work.id || work.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        name: work.title.trim(),
        creator: { '@id': personId },
      };
      if (work.operatingSystem) workNode.operatingSystem = work.operatingSystem;
      if (work.applicationCategory) workNode.applicationCategory = work.applicationCategory;
      if (work.type === 'VisualArtwork') {
        workNode.artMedium = 'Graphite and charcoal pencil';
      }
      const workUrl = sanitizeExternalUrl(work.url);
      if (workUrl) workNode.url = workUrl;
      graph.push(workNode);
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && typeof value === 'string' && value.trim()) {
    const nextText = value.trim();
    if (el.textContent.trim() !== nextText) {
      el.textContent = nextText;
    }
  }
}

function renderCreativeSpace(links) {
  const listEl = document.getElementById('creative-space-list');
  if (!listEl) return;

  const prepared = prepareCreativeSpaceLinks(links);
  if (!prepared.length) return;

  const existingAnchors = listEl.querySelectorAll('a.link-card');
  const matchesExisting =
    existingAnchors.length === prepared.length &&
    prepared.every((item, index) => {
      const anchor = existingAnchors[index];
      const titleEl = anchor.querySelector('.link-card-title');
      return (
        anchor.href === item.url &&
        (titleEl ? titleEl.textContent.trim() === item.title : false)
      );
    });

  if (matchesExisting) return;

  const fragment = document.createDocumentFragment();

  for (const item of prepared) {
    const li = document.createElement('li');

    const anchor = document.createElement('a');
    anchor.className = 'link-card';
    anchor.href = item.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', `${item.title} (opens in new tab)`);

    const iconWrap = document.createElement('span');
    iconWrap.className = 'link-card-icon';
    iconWrap.setAttribute('aria-hidden', 'true');
    iconWrap.innerHTML = getPlatformIconSvg(item.icon);

    const divider = document.createElement('span');
    divider.className = 'link-card-divider';
    divider.setAttribute('aria-hidden', 'true');

    const title = document.createElement('span');
    title.className = 'link-card-title';
    title.textContent = item.title;

    anchor.append(iconWrap, divider, title);
    li.appendChild(anchor);
    fragment.appendChild(li);
  }

  listEl.replaceChildren(fragment);
}

function renderAboutModalContent(content) {
  const heading = content?.sections?.aboutHeading;
  const biography = content?.about?.biography;

  if (heading) {
    setText('about-modal-title', heading);
  }

  const bioContainer = document.getElementById('about-modal-biography');
  if (bioContainer && Array.isArray(biography) && biography.length > 0) {
    const cleanParagraphs = biography
      .filter((paragraph) => typeof paragraph === 'string' && paragraph.trim())
      .map((paragraph) => paragraph.trim());

    const existingParagraphs = bioContainer.querySelectorAll('p.modal-paragraph');
    const matchesExisting =
      existingParagraphs.length === cleanParagraphs.length &&
      cleanParagraphs.every((text, index) => existingParagraphs[index].textContent.trim() === text);

    if (matchesExisting) return;

    const fragment = document.createDocumentFragment();
    for (const text of cleanParagraphs) {
      const p = document.createElement('p');
      p.className = 'modal-paragraph';
      p.textContent = text;
      fragment.appendChild(p);
    }
    bioContainer.replaceChildren(fragment);
  }
}

function renderProfileAndChrome(content) {
  const { profile, navigation } = content || {};

  if (profile?.name) {
    setText('profile-name', profile.name);
  }
  if (profile?.tagline) {
    setText('profile-tagline', profile.tagline);
  }
  if (profile?.description) {
    setText('profile-description', profile.description);
  }

  const avatarImg = document.getElementById('profile-avatar');
  const avatarModalImg = document.getElementById('avatar-modal-image');
  if (profile?.avatar?.src) {
    if (avatarImg) {
      if (avatarImg.getAttribute('src') !== profile.avatar.src) {
        avatarImg.src = profile.avatar.src;
      }
      if (profile.avatar.alt && avatarImg.alt !== profile.avatar.alt) {
        avatarImg.alt = profile.avatar.alt;
      }
      if (profile.avatar.width && Number(avatarImg.width) !== Number(profile.avatar.width)) {
        avatarImg.width = profile.avatar.width;
      }
      if (profile.avatar.height && Number(avatarImg.height) !== Number(profile.avatar.height)) {
        avatarImg.height = profile.avatar.height;
      }
    }
    if (avatarModalImg) {
      if (avatarModalImg.getAttribute('src') !== profile.avatar.src) {
        avatarModalImg.src = profile.avatar.src;
      }
      if (profile.avatar.alt && avatarModalImg.alt !== profile.avatar.alt) {
        avatarModalImg.alt = profile.avatar.alt;
      }
    }
  }

  if (navigation?.aboutButtonLabel) {
    setText('nav-about-btn', navigation.aboutButtonLabel);
  }
}

function updateJsonLd(content) {
  const scriptEl = document.getElementById('structured-data');
  if (!scriptEl) return;
  try {
    const schema = buildProfileJsonLd(content);
    scriptEl.textContent = JSON.stringify(schema, null, 2);
  } catch {
    // Preserve static JSON-LD fallback on error
  }
}

function setupAboutModal() {
  const openBtn = document.getElementById('nav-about-btn');
  const backdrop = document.getElementById('about-modal-backdrop');
  const dialog = backdrop ? backdrop.querySelector('.modal-dialog') : null;
  const closeBtn = document.getElementById('about-modal-close');
  if (!openBtn || !backdrop || !dialog || !closeBtn) return;

  const modalBody = document.getElementById('about-modal-biography');
  const OPEN_ANIMATION_MS = 300;
  const CLOSE_ANIMATION_MS = 250;

  let modalState = 'closed'; // 'closed' | 'opening' | 'open' | 'closing'
  let activeTimer = null;
  let activeAnimHandler = null;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function clearActiveAnimationListeners() {
    if (activeAnimHandler) {
      dialog.removeEventListener('animationend', activeAnimHandler);
      activeAnimHandler = null;
    }
    if (activeTimer) {
      window.clearTimeout(activeTimer);
      activeTimer = null;
    }
  }

  function finalizeOpen(focusCloseButton) {
    clearActiveAnimationListeners();
    backdrop.classList.remove('is-opening');
    modalState = 'open';
    if (focusCloseButton) {
      closeBtn.focus({ preventScroll: true });
    }
  }

  function finalizeClose(restoreFocus) {
    clearActiveAnimationListeners();
    backdrop.classList.remove('is-opening', 'is-closing');
    backdrop.hidden = true;
    document.body.classList.remove('modal-open');
    openBtn.setAttribute('aria-expanded', 'false');
    modalState = 'closed';
    if (restoreFocus) {
      openBtn.focus({ preventScroll: true });
    }
  }

  function openModal(focusCloseButton) {
    if (modalState !== 'closed' || !backdrop.hidden) return;

    clearActiveAnimationListeners();
    backdrop.classList.remove('is-closing');
    if (modalBody) modalBody.scrollTop = 0;
    document.body.classList.add('modal-open');
    openBtn.setAttribute('aria-expanded', 'true');

    if (prefersReducedMotion()) {
      backdrop.classList.remove('is-opening');
      backdrop.hidden = false;
      modalState = 'open';
      if (focusCloseButton) {
        closeBtn.focus({ preventScroll: true });
      }
      return;
    }

    modalState = 'opening';
    backdrop.classList.add('is-opening');
    backdrop.hidden = false;

    const completeOpen = () => {
      if (modalState === 'opening') {
        finalizeOpen(focusCloseButton);
      }
    };

    activeAnimHandler = (event) => {
      if (event.target === dialog) {
        completeOpen();
      }
    };
    dialog.addEventListener('animationend', activeAnimHandler);
    activeTimer = window.setTimeout(completeOpen, OPEN_ANIMATION_MS + 80);
  }

  function closeModal(restoreFocus) {
    if (modalState !== 'open' || backdrop.hidden) return;

    if (prefersReducedMotion()) {
      finalizeClose(restoreFocus);
      return;
    }

    clearActiveAnimationListeners();
    modalState = 'closing';
    backdrop.classList.remove('is-opening');
    backdrop.classList.add('is-closing');

    const completeClose = () => {
      if (modalState === 'closing') {
        finalizeClose(restoreFocus);
      }
    };

    activeAnimHandler = (event) => {
      if (event.target === dialog) {
        completeClose();
      }
    };
    dialog.addEventListener('animationend', activeAnimHandler);
    activeTimer = window.setTimeout(completeClose, CLOSE_ANIMATION_MS + 80);
  }

  openBtn.addEventListener('click', (event) => {
    openModal(event.detail === 0);
  });

  closeBtn.addEventListener('click', (event) => {
    closeModal(event.detail === 0);
  });
}

function setupAvatarModal() {
  const triggerBtn = document.getElementById('avatar-trigger-btn');
  const backdrop = document.getElementById('avatar-modal-backdrop');
  const dialog = document.getElementById('avatar-modal-dialog');
  if (!triggerBtn || !backdrop || !dialog) return;

  const HOLD_DURATION_MS = 500;
  const CLOSE_ANIMATION_MS = 360;
  const MOVE_TOLERANCE_PX = 14;

  let holdTimer = null;
  let closeTimer = null;
  let closeAnimHandler = null;
  let holdOrigin = null;
  let awaitingHoldRelease = false;
  let ignoreBackdropClickUntil = 0;
  let pointerStartedOutsideDialog = false;

  function clearHoldTimer() {
    if (holdTimer) {
      window.clearTimeout(holdTimer);
      holdTimer = null;
    }
    holdOrigin = null;
  }

  function cleanupCloseListeners() {
    if (closeAnimHandler) {
      dialog.removeEventListener('animationend', closeAnimHandler);
      closeAnimHandler = null;
    }
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  }

  function finishClose() {
    cleanupCloseListeners();
    backdrop.classList.remove('is-closing');
    backdrop.hidden = true;
    document.body.classList.remove('modal-open');
    triggerBtn.setAttribute('aria-expanded', 'false');
  }

  function openAvatarModal(openedByHold) {
    cleanupCloseListeners();
    backdrop.classList.remove('is-closing');
    awaitingHoldRelease = Boolean(openedByHold);
    pointerStartedOutsideDialog = false;
    backdrop.hidden = false;
    document.body.classList.add('modal-open');
    triggerBtn.setAttribute('aria-expanded', 'true');
    dialog.focus({ preventScroll: true });
  }

  function closeAvatarModal(restoreFocus) {
    if (backdrop.hidden || backdrop.classList.contains('is-closing')) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      finishClose();
      if (restoreFocus) triggerBtn.focus({ preventScroll: true });
      return;
    }

    cleanupCloseListeners();
    backdrop.classList.add('is-closing');

    const completeClose = () => {
      finishClose();
      if (restoreFocus) triggerBtn.focus({ preventScroll: true });
    };

    closeAnimHandler = (event) => {
      if (event.target === dialog) {
        completeClose();
      }
    };
    dialog.addEventListener('animationend', closeAnimHandler);
    closeTimer = window.setTimeout(completeClose, CLOSE_ANIMATION_MS + 80);
  }

  triggerBtn.addEventListener('pointerdown', (event) => {
    if (event.button && event.button !== 0) return;
    if (!backdrop.hidden) return;
    clearHoldTimer();
    holdOrigin = { x: event.clientX, y: event.clientY };
    holdTimer = window.setTimeout(() => {
      clearHoldTimer();
      openAvatarModal(true);
    }, HOLD_DURATION_MS);
  });

  triggerBtn.addEventListener('pointermove', (event) => {
    if (!holdOrigin) return;
    const dx = Math.abs(event.clientX - holdOrigin.x);
    const dy = Math.abs(event.clientY - holdOrigin.y);
    if (dx > MOVE_TOLERANCE_PX || dy > MOVE_TOLERANCE_PX) {
      clearHoldTimer();
    }
  });

  triggerBtn.addEventListener('pointerup', clearHoldTimer);
  triggerBtn.addEventListener('pointercancel', clearHoldTimer);
  triggerBtn.addEventListener('pointerleave', clearHoldTimer);
  triggerBtn.addEventListener('contextmenu', (event) => {
    event.preventDefault();
  });

  function handleGlobalHoldRelease() {
    if (awaitingHoldRelease) {
      awaitingHoldRelease = false;
      ignoreBackdropClickUntil = performance.now() + 80;
    }
  }

  window.addEventListener('pointerup', handleGlobalHoldRelease, true);
  window.addEventListener('pointercancel', handleGlobalHoldRelease, true);

  triggerBtn.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openAvatarModal(false);
    }
  });

  backdrop.addEventListener('pointerdown', (event) => {
    pointerStartedOutsideDialog = !dialog.contains(event.target);
  });

  backdrop.addEventListener('click', (event) => {
    if (awaitingHoldRelease || performance.now() < ignoreBackdropClickUntil) {
      ignoreBackdropClickUntil = 0;
      return;
    }
    if (dialog.contains(event.target)) {
      return;
    }
    if (event.detail > 0 && !pointerStartedOutsideDialog) {
      return;
    }
    closeAvatarModal(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !backdrop.hidden) {
      closeAvatarModal(true);
    }
  });
}

function normalizeTheme(rawTheme) {
  return VALID_THEMES.has(rawTheme) ? rawTheme : 'dark';
}

function getStoredTheme() {
  try {
    return normalizeTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'dark';
  }
}

function saveThemePreference(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, normalizeTheme(theme));
  } catch {
    // Ignore storage failures when private mode or restrictions apply
  }
}

function updateThemeMeta(theme) {
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', theme === 'light' ? '#ffffff' : '#000000');
  }
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute('content', theme);
  }
}

function updateThemeToggleButton(theme) {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const iconEl = document.getElementById('theme-toggle-icon');
  const labelEl = document.getElementById('theme-toggle-label');
  if (!toggleBtn) return;

  const isLight = theme === 'light';
  toggleBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
  toggleBtn.setAttribute(
    'aria-label',
    isLight ? 'Switch to dark mode' : 'Switch to light mode'
  );

  if (iconEl) {
    iconEl.innerHTML = isLight ? THEME_ICONS.moon : THEME_ICONS.sun;
  }
  if (labelEl) {
    labelEl.textContent = isLight ? 'Dark' : 'Light';
  }
}

function applyTheme(rawTheme, persist) {
  const theme = normalizeTheme(rawTheme);
  document.documentElement.setAttribute('data-theme', theme);
  updateThemeMeta(theme);
  updateThemeToggleButton(theme);
  if (persist) {
    saveThemePreference(theme);
  }
  return theme;
}

let activeThemeTransition = null;
let themeTransitionSafetyTimer = null;
let fallbackThemeTimer = null;

function clearThemeTransitionState() {
  if (themeTransitionSafetyTimer) {
    window.clearTimeout(themeTransitionSafetyTimer);
    themeTransitionSafetyTimer = null;
  }
  activeThemeTransition = null;
  document.documentElement.classList.remove('view-transition-active');
}

function applyThemeWithFallback(next) {
  const rootEl = document.documentElement;
  if (fallbackThemeTimer) {
    window.clearTimeout(fallbackThemeTimer);
  }
  rootEl.classList.add('theme-smooth-fallback');
  applyTheme(next, true);
  fallbackThemeTimer = window.setTimeout(() => {
    rootEl.classList.remove('theme-smooth-fallback');
    fallbackThemeTimer = null;
  }, 420);
}

function toggleThemeWithCircleSpread(toggleBtn) {
  const rootEl = document.documentElement;
  const current = normalizeTheme(rootEl.getAttribute('data-theme'));
  const next = current === 'light' ? 'dark' : 'light';

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    applyTheme(next, true);
    return;
  }

  if (typeof document.startViewTransition !== 'function') {
    applyThemeWithFallback(next);
    return;
  }

  if (activeThemeTransition) {
    try {
      if (typeof activeThemeTransition.skipTransition === 'function') {
        activeThemeTransition.skipTransition();
      }
    } catch {
      // Ignore transition skip errors
    }
    clearThemeTransitionState();
  }

  const iconEl = document.getElementById('theme-toggle-icon');
  const originRect = (iconEl || toggleBtn).getBoundingClientRect();
  const x = Math.round(originRect.left + originRect.width / 2);
  const y = Math.round(originRect.top + originRect.height / 2);
  const viewportWidth = Math.max(window.innerWidth, document.documentElement.clientWidth || 0);
  const viewportHeight = Math.max(window.innerHeight, document.documentElement.clientHeight || 0);
  const endRadius = Math.ceil(
    Math.hypot(Math.max(x, viewportWidth - x), Math.max(y, viewportHeight - y)) * 1.28
  );

  rootEl.style.setProperty('--vt-x', `${x}px`);
  rootEl.style.setProperty('--vt-y', `${y}px`);
  rootEl.style.setProperty('--vt-r', `${endRadius}px`);
  rootEl.classList.remove('theme-smooth-fallback');
  rootEl.classList.add('view-transition-active');

  let transition;
  try {
    transition = document.startViewTransition(() => {
      applyTheme(next, true);
    });
  } catch {
    clearThemeTransitionState();
    applyThemeWithFallback(next);
    return;
  }

  activeThemeTransition = transition;
  themeTransitionSafetyTimer = window.setTimeout(() => {
    if (activeThemeTransition === transition) {
      clearThemeTransitionState();
    }
  }, 1250);

  transition.ready.catch(() => {
    if (activeThemeTransition === transition) {
      clearThemeTransitionState();
    }
  });

  transition.finished
    .catch(() => {})
    .finally(() => {
      if (activeThemeTransition === transition) {
        clearThemeTransitionState();
      }
    });
}

function setupThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const initialTheme = applyTheme(getStoredTheme(), false);

  if (!toggleBtn) return initialTheme;
  toggleBtn.addEventListener('click', () => {
    toggleThemeWithCircleSpread(toggleBtn);
  });

  return initialTheme;
}

async function init() {
  setupThemeToggle();
  setupAvatarModal();
  setupAboutModal();

  try {
    const response = await fetch(CONTENT_URL, { cache: 'no-cache' });
    if (!response.ok) return;
    const content = await response.json();

    renderProfileAndChrome(content);
    renderCreativeSpace(content.creativeSpaceLinks);
    renderAboutModalContent(content);
    updateJsonLd(content);
  } catch {
    // Static HTML fallback remains intact when content.json is unavailable
  }
}

if (typeof document !== 'undefined') {
  applyTheme(getStoredTheme(), false);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
