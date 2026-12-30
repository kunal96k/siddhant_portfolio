import assert from 'node:assert/strict';
import test from 'node:test';
import { getRouteMeta, parsePageFromHash, ROUTES } from './router';

test('parsePageFromHash maps empty, primary, alias, and secondary routes accurately', () => {
  assert.equal(parsePageFromHash(''), 'home');
  assert.equal(parsePageFromHash('#/'), 'home');
  assert.equal(parsePageFromHash('#top'), 'home');
  assert.equal(parsePageFromHash('#/about'), 'about');
  assert.equal(parsePageFromHash('#experience'), 'about');
  assert.equal(parsePageFromHash('#/expertise/'), 'expertise');
  assert.equal(parsePageFromHash('#services'), 'expertise');
  assert.equal(parsePageFromHash('#/work?tab=cloud'), 'work');
  assert.equal(parsePageFromHash('#projects'), 'work');
  assert.equal(parsePageFromHash('#/arsenal'), 'arsenal');
  assert.equal(parsePageFromHash('#skills'), 'arsenal');
  assert.equal(parsePageFromHash('#/training'), 'training');
  assert.equal(parsePageFromHash('#workshops'), 'training');
  assert.equal(parsePageFromHash('#/reviews'), 'reviews');
  assert.equal(parsePageFromHash('#testimonials'), 'reviews');
  assert.equal(parsePageFromHash('#feedback'), 'reviews');
  assert.equal(parsePageFromHash('#/blog'), 'blog');
  assert.equal(parsePageFromHash('#blogs'), 'blog');
  assert.equal(parsePageFromHash('#articles'), 'blog');
  assert.equal(parsePageFromHash('#/gallery'), 'gallery');
  assert.equal(parsePageFromHash('#photos'), 'gallery');
  assert.equal(parsePageFromHash('#media'), 'gallery');
  assert.equal(parsePageFromHash('#/contact'), 'contact');
  assert.equal(parsePageFromHash('#/privacy'), 'privacy');
  assert.equal(parsePageFromHash('#privacy-policy'), 'privacy');
  assert.equal(parsePageFromHash('#/terms'), 'terms');
  assert.equal(parsePageFromHash('#terms-of-use'), 'terms');
});

test('unknown hash routes return not-found with 404 metadata', () => {
  assert.equal(parsePageFromHash('#/unknown-route-xyz'), 'not-found');
  assert.equal(getRouteMeta('not-found').id, 'not-found');
  assert.ok(getRouteMeta('not-found').title.includes('Not Found'));
});

test('all routes include SEO titles and descriptions in proper length ranges', () => {
  assert.ok(ROUTES.length >= 12);
  for (const route of ROUTES) {
    assert.ok(route.title.length >= 25 && route.title.length <= 70, `Title length check: ${route.title}`);
    assert.ok(
      route.description.length >= 90 && route.description.length <= 165,
      `Description length check (${route.description.length}): ${route.description}`
    );
  }
});
