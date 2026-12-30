import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildContactSummaryText,
  buildResumeDossierText,
  calculateScrollProgress,
  CONTACT_SCOPE_MAX,
  formatCounterValue,
  generateInquiryRefId,
  INITIAL_CONTACT_FORM,
  validateAssessmentForm,
  validateContactField,
  validateContactForm,
} from './csumeLogic';

test('validateAssessmentForm rejects empty or invalid inputs', () => {
  const result = validateAssessmentForm({
    name: 'A',
    email: 'invalid-email',
    scope: 'short',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.scope);
});

test('validateAssessmentForm accepts valid assessment request', () => {
  const result = validateAssessmentForm({
    name: 'Rohan Mehta',
    email: 'rohan@company.com',
    scope: 'Linux server hardening and cloud infrastructure audit.',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm enforces all required fields', () => {
  const result = validateContactForm(INITIAL_CONTACT_FORM);
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.scope);
  assert.equal(result.errors.phone, undefined);
  assert.equal(result.errors.organization, undefined);
});

test('validateContactField requires valid phone when WhatsApp or Phone Call is chosen', () => {
  const missingPhone = validateContactField('phone', {
    ...INITIAL_CONTACT_FORM,
    preferredChannel: 'WhatsApp',
    phone: '',
  });
  assert.ok(missingPhone);

  const badChars = validateContactField('phone', {
    ...INITIAL_CONTACT_FORM,
    preferredChannel: 'Email',
    phone: '+91-84595-abcde',
  });
  assert.ok(badChars);

  const tooShort = validateContactField('phone', {
    ...INITIAL_CONTACT_FORM,
    preferredChannel: 'Phone Call',
    phone: '12345',
  });
  assert.ok(tooShort);

  const validPhone = validateContactField('phone', {
    ...INITIAL_CONTACT_FORM,
    preferredChannel: 'WhatsApp',
    phone: '+91 84595 10159',
  });
  assert.equal(validPhone, undefined);
});

test('validateContactForm accepts a complete valid inquiry and builds summary', () => {
  const values = {
    name: 'Rohan Mehta',
    email: 'rohan@company.com',
    phone: '+91 98220 11223',
    organization: 'Acme Infra Pvt. Ltd.',
    preferredChannel: 'Email' as const,
    subject: 'Production Linux Server Audit',
    scope: 'Looking for a comprehensive SSH, firewall, and AWS IAM hardening review across 8 nodes.',
  };
  const result = validateContactForm(values);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});

  const refId = generateInquiryRefId(0x1a2b);
  assert.equal(refId, 'SD-2026-1A2B');

  const summary = buildContactSummaryText(values, refId);
  assert.ok(summary.includes('Reference: SD-2026-1A2B'));
  assert.ok(summary.includes('Organization: Acme Infra Pvt. Ltd.'));
  assert.ok(summary.includes('Preferred Reply Channel: Email'));
  assert.ok(summary.includes('Production Linux Server Audit'));
  assert.ok(!summary.includes('Engagement Type:'));
  assert.ok(!summary.includes('Timeline:'));
});

test('validateContactField rejects oversized scope messages', () => {
  const err = validateContactField('scope', {
    ...INITIAL_CONTACT_FORM,
    scope: 'x'.repeat(CONTACT_SCOPE_MAX + 1),
  });
  assert.ok(err);
});

test('formatCounterValue formats integer, decimal, prefix, and suffix values', () => {
  assert.equal(formatCounterValue(5000, 0, '', '+'), '5000+');
  assert.equal(formatCounterValue(2.1, 1, '', 'M'), '2.1M');
  assert.equal(formatCounterValue(0, 0, '$', ''), '$0');
});

test('calculateScrollProgress clamps accurately between 0 and 100', () => {
  assert.equal(calculateScrollProgress(-20, 2000, 800), 0);
  assert.equal(calculateScrollProgress(600, 2000, 800), 50);
  assert.equal(calculateScrollProgress(5000, 2000, 800), 100);
  assert.equal(calculateScrollProgress(100, 800, 800), 0);
});

test('buildResumeDossierText includes Siddhant Dadel identity and TechnoKraft highlights', () => {
  const dossier = buildResumeDossierText();
  assert.ok(dossier.includes('SIDDHANT DADEL'));
  assert.ok(dossier.includes('siddhantdadel10@gmail.com'));
  assert.ok(dossier.includes('TechnoKraft Services LLP'));
  assert.ok(dossier.includes('5,000+ students trained'));
});
