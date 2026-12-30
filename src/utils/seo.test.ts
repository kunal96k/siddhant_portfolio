import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {
  DEFAULT_SITE_URL,
  getIndexableRoutes,
  getRouteSeoPayload,
  normalizeBaseUrl,
} from './seo';
import { ROUTES } from './router';

test('normalizeBaseUrl keeps valid HTTP(S) origins and falls back safely', () => {
  assert.equal(normalizeBaseUrl('https://example.com///'), 'https://example.com');
  assert.equal(normalizeBaseUrl('https://example.com/sub/'), 'https://example.com/sub');
  assert.equal(normalizeBaseUrl('javascript:alert(1)'), DEFAULT_SITE_URL);
  assert.equal(normalizeBaseUrl(''), DEFAULT_SITE_URL);
});

test('all indexable routes generate complete OpenGraph, Twitter, canonical, and JSON-LD SEO payloads', () => {
  const routes = getIndexableRoutes();
  assert.equal(routes.length, ROUTES.length);

  for (const route of routes) {
    const seo = getRouteSeoPayload(route.id, DEFAULT_SITE_URL);
    assert.ok(seo.title.length >= 25 && seo.title.length <= 70, `Title out of range: ${seo.title}`);
    assert.ok(
      seo.description.length >= 90 && seo.description.length <= 165,
      `Description out of range (${seo.description.length}): ${seo.description}`
    );
    assert.ok(seo.keywords.length > 20, `Keywords missing for ${route.id}`);
    assert.ok(seo.robots.startsWith('index, follow'), `Expected indexable robots on ${route.id}`);
    assert.ok(seo.canonicalUrl.startsWith('https://'), `Canonical must be absolute: ${seo.canonicalUrl}`);
    assert.equal(seo.ogUrl, seo.canonicalUrl);
    assert.ok(seo.ogImage.startsWith('https://') && seo.ogImage.endsWith('/og-image.jpg'));
    assert.equal(seo.ogImageSecureUrl, seo.ogImage);
    assert.equal(seo.twitterCard, 'summary_large_image');
    assert.equal(seo.twitterUrl, seo.canonicalUrl);
    assert.equal(seo.twitterImage, seo.ogImage);
    assert.equal(seo.twitterTitle, seo.title);
    assert.equal(seo.twitterDescription, seo.description);

    const graph = seo.jsonLd['@graph'] as Array<Record<string, unknown>>;
    assert.equal(seo.jsonLd['@context'], 'https://schema.org');
    assert.ok(Array.isArray(graph) && graph.length >= 4);
    assert.ok(graph.some((node) => node['@type'] === 'Person'));
    assert.ok(graph.some((node) => node['@type'] === 'WebSite'));
    assert.ok(graph.some((node) => node['@type'] === 'BreadcrumbList'));
  }
});

test('home, blog, training, and contact include specialized Schema.org types and 404 uses noindex', () => {
  const homeGraph = getRouteSeoPayload('home')['jsonLd']['@graph'] as Array<Record<string, unknown>>;
  assert.ok(homeGraph.some((n) => n['@type'] === 'ProfilePage'));
  assert.ok(homeGraph.some((n) => n['@type'] === 'ProfessionalService'));
  assert.ok(homeGraph.some((n) => n['@type'] === 'FAQPage'));

  const blogGraph = getRouteSeoPayload('blog')['jsonLd']['@graph'] as Array<Record<string, unknown>>;
  const blogNode = blogGraph.find((n) => n['@type'] === 'Blog');
  assert.ok(blogNode && Array.isArray(blogNode.blogPost) && blogNode.blogPost.length === 6);

  const trainingGraph = getRouteSeoPayload('training')['jsonLd']['@graph'] as Array<Record<string, unknown>>;
  assert.ok(trainingGraph.some((n) => n['@type'] === 'Course'));

  const contactGraph = getRouteSeoPayload('contact')['jsonLd']['@graph'] as Array<Record<string, unknown>>;
  assert.ok(contactGraph.some((n) => n['@type'] === 'ContactPage'));

  const notFound = getRouteSeoPayload('not-found');
  assert.equal(notFound.robots, 'noindex, follow');
});

test('public sitemap.xml and robots.txt contain valid absolute URLs covering every route', () => {
  const sitemapXml = fs.readFileSync(path.resolve('public/sitemap.xml'), 'utf8');
  const robotsTxt = fs.readFileSync(path.resolve('public/robots.txt'), 'utf8');

  assert.ok(robotsTxt.includes(`Sitemap: ${DEFAULT_SITE_URL}/sitemap.xml`));
  assert.ok(sitemapXml.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'));
  assert.ok(sitemapXml.includes('<lastmod>'));

  const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locMatches.length, ROUTES.length);
  for (const loc of locMatches) {
    assert.ok(loc.startsWith(`${DEFAULT_SITE_URL}/`), `Non-absolute sitemap loc: ${loc}`);
  }
  for (const route of ROUTES) {
    const expectedLoc = route.id === 'home' ? `${DEFAULT_SITE_URL}/` : `${DEFAULT_SITE_URL}/${route.href}`;
    assert.ok(locMatches.includes(expectedLoc), `Sitemap missing ${expectedLoc}`);
  }
});

test('public manifest, favicon, llms.txt, and og-image.jpg exist', () => {
  assert.ok(fs.existsSync(path.resolve('public/favicon.svg')));
  assert.ok(fs.existsSync(path.resolve('public/site.webmanifest')));
  assert.ok(fs.existsSync(path.resolve('public/llms.txt')));
  assert.ok(fs.existsSync(path.resolve('public/humans.txt')));
  assert.ok(fs.existsSync(path.resolve('public/og-image.jpg')));

  const manifest = JSON.parse(fs.readFileSync(path.resolve('public/site.webmanifest'), 'utf8'));
  assert.equal(manifest.theme_color, '#000000');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 1);
});
