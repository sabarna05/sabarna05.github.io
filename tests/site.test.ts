import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();

function loadScriptExports() {
  const code = fs.readFileSync(path.join(ROOT, 'script.js'), 'utf8');
  const context: Record<string, unknown> = {
    URL,
    Set,
    console,
    performance: { now: () => 0 },
  };
  vm.createContext(context);
  vm.runInContext(code, context, { filename: 'script.js' });
  return context as {
    sanitizeExternalUrl: (u: string) => string | null;
    prepareCreativeSpaceLinks: (links: unknown[]) => Array<{ id: string; title: string; url: string; icon: string }>;
    buildProfileJsonLd: (content: unknown) => { '@context': string; '@graph': Array<Record<string, unknown>> };
  };
}

test('data/content.json contains valid structure and Goodreads between Amazon and GitHub', () => {
  const raw = fs.readFileSync(path.join(ROOT, 'data/content.json'), 'utf8');
  const content = JSON.parse(raw);

  const titles = content.creativeSpaceLinks.map((item: { title: string }) => item.title);
  assert.deepEqual(titles, [
    'Behance',
    'Instagram',
    'LinkedIn',
    'Amazon Author Central',
    'Goodreads',
    'GitHub',
  ]);

  const goodreads = content.creativeSpaceLinks[4];
  assert.equal(goodreads.url, 'https://www.goodreads.com/sabarna_karmakar');
  assert.ok(content.site.description.length >= 120 && content.site.description.length <= 160);
  assert.equal(content.publications.length, 2);
  for (const book of content.publications) {
    assert.ok(book.url.startsWith('https://www.goodreads.com/book/show/'));
  }
});

test('static index.html JSON-LD matches buildProfileJsonLd(content) and references Person @id consistently', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const content = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/content.json'), 'utf8'));
  const { buildProfileJsonLd } = loadScriptExports();

  const match = html.match(/<script id="structured-data" type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'structured-data script tag must exist');
  const staticSchema = JSON.parse(match[1]);
  const dynamicSchema = JSON.parse(JSON.stringify(buildProfileJsonLd(content)));

  assert.deepEqual(staticSchema, dynamicSchema);

  const personId = 'https://sabarna05.github.io/#person';
  const graph = staticSchema['@graph'];
  const person = graph.find((n: Record<string, unknown>) => n['@type'] === 'Person');
  assert.ok(person);
  assert.equal(person['@id'], personId);
  assert.deepEqual(person.sameAs, [
    'https://www.behance.net/sabarnakarmakar',
    'https://www.instagram.com/sabo_draws/',
    'https://www.linkedin.com/in/sabarnakarmakar/',
    'https://www.amazon.com/author/sabo',
    'https://www.goodreads.com/sabarna_karmakar',
    'https://github.com/sabarna05',
  ]);

  const books = graph.filter((n: Record<string, unknown>) => n['@type'] === 'Book');
  assert.equal(books.length, 2);
  for (const book of books) {
    assert.deepEqual(book.author, { '@id': personId });
    assert.ok(typeof book.url === 'string' && book.url.startsWith('https://'));
  }

  const works = graph.filter((n: Record<string, unknown>) =>
    ['SoftwareApplication', 'CreativeWork', 'VisualArtwork'].includes(String(n['@type']))
  );
  assert.equal(works.length, 3);
  for (const work of works) {
    assert.deepEqual(work.creator, { '@id': personId });
  }
});

test('index.html metadata, favicons, crawlable links, and full biography in DOM are intact', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  assert.match(html, /<html lang="en">/);
  assert.match(html, /<link rel="canonical" href="https:\/\/sabarna05\.github\.io\/" \/>/);
  assert.doesNotMatch(html, /noindex/i);
  assert.match(html, /<meta property="og:type" content="profile" \/>/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image" \/>/);
  assert.match(html, /href="\/assets\/favicon-96\.png"/);
  assert.match(html, /href="\/assets\/favicon-192\.png"/);
  assert.match(html, /href="\/assets\/apple-touch-icon\.png"/);

  for (const asset of ['favicon-96.png', 'favicon-192.png', 'apple-touch-icon.png', 'sabarna-karmakar.jpeg']) {
    assert.ok(fs.existsSync(path.join(ROOT, 'assets', asset)), `Missing asset: ${asset}`);
  }

  const anchorMatches = [...html.matchAll(/<a\s+class="link-card"[\s\S]*?<span class="link-card-title">([^<]+)<\/span>/g)];
  assert.deepEqual(
    anchorMatches.map((m) => m[1]),
    ['Behance', 'Instagram', 'LinkedIn', 'Amazon Author Central', 'Goodreads', 'GitHub']
  );

  const bioMatches = [...html.matchAll(/<p class="modal-paragraph">/g)];
  assert.equal(bioMatches.length, 7);
});

test('robots.txt and sitemap.xml are valid and consistent', () => {
  const robots = fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8');
  assert.match(robots, /User-agent:\s*\*/);
  assert.match(robots, /Allow:\s*\//);
  assert.doesNotMatch(robots, /Disallow:\s*\//);
  assert.match(robots, /Sitemap:\s*https:\/\/sabarna05\.github\.io\/sitemap\.xml/);

  const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<loc>https:\/\/sabarna05\.github\.io\/<\/loc>/);
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  assert.equal(locCount, 1);
  assert.doesNotMatch(sitemap, /<lastmod>/);
});

test('About modal CSS and JS specify 300ms/250ms pop-out/pop-in animations and cross-only close', () => {
  const css = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8');
  assert.match(css, /@keyframes aboutModalPopOut[\s\S]*scale\(0\.85\)[\s\S]*scale\(1\)/);
  assert.match(css, /@keyframes aboutModalPopIn[\s\S]*scale\(1\)[\s\S]*scale\(0\.85\)/);
  assert.match(css, /aboutModalPopOut 300ms cubic-bezier\(0\.16, 1, 0\.3, 1\)/);
  assert.match(css, /aboutModalPopIn 250ms cubic-bezier\(0\.4, 0, 1, 1\)/);

  const js = fs.readFileSync(path.join(ROOT, 'script.js'), 'utf8');
  const aboutFnMatch = js.match(/function setupAboutModal\(\) \{[\s\S]*?\n\}\n\nfunction setupAvatarModal/);
  assert.ok(aboutFnMatch, 'setupAboutModal function must exist');
  const aboutFn = aboutFnMatch[0];
  assert.doesNotMatch(aboutFn, /backdrop\.addEventListener\('click'/);
  assert.doesNotMatch(aboutFn, /Escape/);
});
