'use strict';

const CONTENT_URL = './data/content.json';
const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);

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
      <circle cx="7.75" cy="8.25" r="1.25" fill="#000000" />
      <path d="M6.65 10.6h2.2v6.9h-2.2v-6.9zm3.65 0h2.1v.98c.38-.66 1.12-1.15 2.18-1.15 1.78 0 2.77 1.15 2.77 3.06v4.01h-2.2v-3.64c0-.95-.38-1.56-1.26-1.56-.84 0-1.39.58-1.39 1.56v3.64H10.3v-6.9z" fill="#000000" />
    </svg>
  `,
  amazon: `
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" focusable="false">
      <path d="M14.7 13.72c0 .92.02 1.68-.44 2.5-.38.67-.98 1.08-1.65 1.08-.92 0-1.46-.7-1.46-1.74 0-2.04 1.83-2.41 3.55-2.41v.57zm2.4 5.83c-.16.14-.38.15-.56.05-.79-.65-.93-.96-1.36-1.58-1.3 1.32-2.22 1.72-3.9 1.72-1.99 0-3.54-1.23-3.54-3.69 0-1.92 1.04-3.23 2.53-3.87 1.29-.57 3.09-.67 4.46-.83v-.31c0-.57.04-1.25-.29-1.74-.29-.44-.85-.62-1.34-.62-.91 0-1.72.47-1.92 1.43-.04.22-.2.43-.42.44l-2.34-.25c-.2-.05-.42-.21-.36-.52.54-2.85 3.12-3.71 5.42-3.71 1.18 0 2.72.31 3.65 1.2 1.18 1.1 1.07 2.57 1.07 4.17v3.78c0 1.14.47 1.64.92 2.25.16.22.19.48-.01.65-.5.42-1.39 1.19-1.88 1.62h-.09z" fill="currentColor" transform="translate(0 -1.5) scale(0.95)" />
      <path d="M4.2 18.6c4.4 2.55 10.6 2.55 15.2-.15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
      <path d="M17.5 17.3l2.25.88-.62 2.32" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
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
  const profile = content?.profile || {};
  const links = prepareCreativeSpaceLinks(content?.creativeSpaceLinks);
  const sameAs = links.map((link) => link.url);

  const avatarSrc = profile?.avatar?.src || './assets/sabarna-karmakar.jpeg';
  const absoluteImageUrl = new URL(avatarSrc.replace(/^\.\//, ''), siteUrl).toString();
  const siteTitle =
    content?.site?.title ||
    `${profile.name || 'Sabarna Karmakar'} | Graphic Designer, Writer & Independent Creator`;
  const siteDescription = content?.site?.description || profile.description || '';

  const fullBio = Array.isArray(content?.about?.biography)
    ? content.about.biography.join(' ')
    : siteDescription;

  const graph = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteUrl,
      name: profile.name || 'Sabarna Karmakar',
      description: siteDescription,
      publisher: { '@id': personId },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}#profilepage`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      isPartOf: { '@id': websiteId },
      mainEntity: { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: profile.name || 'Sabarna Karmakar',
      jobTitle: profile.jobTitle || 'Graphic Designer',
      description: fullBio,
      url: siteUrl,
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
    el.textContent = value;
  }
}

function renderCreativeSpace(links) {
  const listEl = document.getElementById('creative-space-list');
  if (!listEl) return;

  const prepared = prepareCreativeSpaceLinks(links);
  if (!prepared.length) return;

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
    const fragment = document.createDocumentFragment();
    for (const paragraph of biography) {
      if (typeof paragraph === 'string' && paragraph.trim()) {
        const p = document.createElement('p');
        p.className = 'modal-paragraph';
        p.textContent = paragraph.trim();
        fragment.appendChild(p);
      }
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
  if (avatarImg && profile?.avatar?.src) {
    avatarImg.src = profile.avatar.src;
    if (profile.avatar.alt) avatarImg.alt = profile.avatar.alt;
    if (profile.avatar.width) avatarImg.width = profile.avatar.width;
    if (profile.avatar.height) avatarImg.height = profile.avatar.height;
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
  const closeBtn = document.getElementById('about-modal-close');
  if (!openBtn || !backdrop || !closeBtn) return;

  const modalBody = document.getElementById('about-modal-biography');

  function openModal() {
    backdrop.hidden = false;
    if (modalBody) modalBody.scrollTop = 0;
    document.body.classList.add('modal-open');
    openBtn.setAttribute('aria-expanded', 'true');
    closeBtn.focus();
  }

  function closeModal() {
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove('modal-open');
    openBtn.setAttribute('aria-expanded', 'false');
    openBtn.focus();
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !backdrop.hidden) {
      closeModal();
    }
  });
}

async function init() {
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
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
