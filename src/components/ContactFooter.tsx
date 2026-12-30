import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { FOOTER_LINKS, PROFILE } from '../data/siteData';
import {
  buildContactSummaryText,
  CONTACT_CHANNEL_OPTIONS,
  CONTACT_SCOPE_MAX,
  CONTACT_SCOPE_MIN,
  CONTACT_SUBJECT_MAX,
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
  generateInquiryRefId,
  INITIAL_CONTACT_FORM,
  validateContactField,
  validateContactForm,
} from '../utils/csumeLogic';
import type { NotificationKind, NotificationOptions } from '../utils/notifications';
import { parsePageFromHash, type PageId } from '../utils/router';
import { CyberAlert, CyberFieldError, CyberFieldHint } from './CyberAlert';
import { Reveal } from './Reveal';

type NotifyFn = (
  kind: NotificationKind,
  message: string,
  options?: NotificationOptions
) => void;

const FIELD_LABELS: Record<ContactFormField, string> = {
  name: 'Full Name',
  email: 'Work Email',
  phone: 'Phone / WhatsApp',
  organization: 'Organization',
  preferredChannel: 'Preferred Reply Channel',
  subject: 'Subject',
  scope: 'Project Brief',
};

const REQUIRED_FIELDS: ContactFormField[] = [
  'name',
  'email',
  'subject',
  'scope',
];

function inputBaseClass(hasError: boolean, isValid: boolean): string {
  if (hasError) {
    return 'border-[#f87171]/65 bg-[#160b0b]/80 text-white placeholder-[#8b7a7a] focus:border-[#f87171] focus:ring-2 focus:ring-[#f87171]/20';
  }
  if (isValid) {
    return 'border-[#10b981]/50 bg-[#0b100c] text-white placeholder-[#6d7684] focus:border-[#c4f82a]/70 focus:ring-2 focus:ring-[#c4f82a]/15';
  }
  return 'border-white/[0.11] bg-[#0b0e0b] text-white placeholder-[#6d7684] focus:border-[#c4f82a]/65 focus:ring-2 focus:ring-[#c4f82a]/15';
}

export function ContactFormCard({
  onNotify,
  compact = false,
  idPrefix = 'contact',
}: {
  onNotify: NotifyFn;
  compact?: boolean;
  idPrefix?: string;
}) {
  const fieldDomIds: Record<ContactFormField, string> = {
    name: `${idPrefix}-name`,
    email: `${idPrefix}-email`,
    phone: `${idPrefix}-phone`,
    organization: `${idPrefix}-organization`,
    preferredChannel: `${idPrefix}-channel-0`,
    subject: `${idPrefix}-subject`,
    scope: `${idPrefix}-scope`,
  };
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_FORM);
  const [touched, setTouched] = useState<Partial<Record<ContactFormField, boolean>>>({});
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{
    refId: string;
    values: ContactFormValues;
    timestamp: string;
  } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleCopySummary = async (value: string) => {
    let copiedOk = false;
    try {
      await navigator.clipboard.writeText(value);
      copiedOk = true;
    } catch {
      copiedOk = false;
    }
    setCopiedSummary(true);
    if (copiedOk) {
      onNotify('success', 'Brief summary copied to clipboard.', { title: 'Copied' });
    } else {
      onNotify('warning', 'Could not access clipboard automatically. Please copy manually.', {
        title: 'Copy manually',
      });
    }
    window.setTimeout(() => setCopiedSummary(false), 2200);
  };

  const updateField = <K extends ContactFormField>(
    field: K,
    nextVal: ContactFormValues[K]
  ) => {
    const nextValues = { ...values, [field]: nextVal };
    setValues(nextValues);

    if (touched[field] || errors[field]) {
      const nextErr = validateContactField(field, nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }

    if (field === 'preferredChannel' && (touched.phone || errors.phone)) {
      const phoneErr = validateContactField('phone', nextValues);
      setErrors((prev) => ({ ...prev, phone: phoneErr }));
    }
  };

  const handleBlur = (field: ContactFormField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateContactField(field, values);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const focusField = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    }
  };

  const handleReset = () => {
    setValues(INITIAL_CONTACT_FORM);
    setTouched({});
    setErrors({});
    setHoneypot('');
    onNotify('info', 'Contact form cleared.', { title: 'Form Reset' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (honeypot.trim().length > 0) {
      onNotify('error', 'Unable to process submission. Please contact via email.', {
        title: 'Submission Blocked',
      });
      return;
    }

    const allTouched: Partial<Record<ContactFormField, boolean>> = {};
    for (const key of Object.keys(INITIAL_CONTACT_FORM) as ContactFormField[]) {
      allTouched[key] = true;
    }
    setTouched(allTouched);

    const result = validateContactForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      const errorKeys = (Object.keys(result.errors) as ContactFormField[]).filter(
        (key) => Boolean(result.errors[key])
      );
      onNotify(
        'error',
        `Please fix ${errorKeys.length} highlighted field${errorKeys.length > 1 ? 's' : ''} before sending.`,
        { title: 'Validation Failed' }
      );
      const firstInvalid = errorKeys[0];
      if (firstInvalid) {
        window.setTimeout(() => focusField(fieldDomIds[firstInvalid]), 60);
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const snapshot: ContactFormValues = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      organization: values.organization.trim(),
      subject: values.subject.trim(),
      scope: values.scope.trim(),
    };

    submitTimerRef.current = window.setTimeout(() => {
      const refId = generateInquiryRefId();
      const timestamp = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
      setIsSubmitting(false);
      setSubmitted({ refId, values: snapshot, timestamp });
      setValues(INITIAL_CONTACT_FORM);
      setTouched({});
      setErrors({});
      onNotify(
        'success',
        `Brief queued (${refId}). Use the email button below to dispatch directly.`,
        { title: `Thanks, ${snapshot.name}!`, durationMs: 5500 }
      );
    }, 350);
  };

  const errorEntries = (Object.keys(errors) as ContactFormField[])
    .filter((key) => Boolean(errors[key]))
    .map((key) => ({
      field: key,
      label: `${FIELD_LABELS[key]}: ${errors[key]}`,
      targetId: fieldDomIds[key],
    }));

  const isFieldValid = (field: ContactFormField): boolean => {
    if (!touched[field] || errors[field]) return false;
    const raw = values[field];
    if (typeof raw === 'string') return raw.trim().length > 0;
    return Boolean(raw);
  };

  const scopeTrimmedLen = values.scope.trim().length;
  const scopeRawLen = values.scope.length;
  const scopeProgressPct = Math.min(100, Math.round((scopeTrimmedLen / CONTACT_SCOPE_MIN) * 100));
  const phoneRequired =
    values.preferredChannel === 'Phone Call' || values.preferredChannel === 'WhatsApp';

  const completedRequiredCount = REQUIRED_FIELDS.filter(
    (field) => !validateContactField(field, values)
  ).length;
  const formCompletionPct = Math.round(
    (completedRequiredCount / REQUIRED_FIELDS.length) * 100
  );

  const summaryText = submitted
    ? buildContactSummaryText(submitted.values, submitted.refId)
    : '';

  if (submitted) {
    return (
      <div className={`space-y-5 rounded-2xl border border-[#c4f82a]/35 bg-[#090d07] ${compact ? 'p-4 sm:p-6' : 'p-5 sm:p-8'}`}>
        <CyberAlert
          kind="success"
          code="QUEUED"
          title={`Inquiry prepared, ${submitted.values.name}!`}
          message={`Reference ${submitted.refId} recorded on ${submitted.timestamp}. Dispatch it via your email app or copy the formatted brief below.`}
        />

        <dl className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-xl border border-white/[0.08] bg-[#060806] p-4 sm:grid-cols-2 sm:p-5">
          <div>
            <dt className="csume-terminal-font text-[10.5px] uppercase tracking-[0.12em] text-[#7e8794]">
              Reference ID
            </dt>
            <dd className="mt-1 font-mono text-[13.5px] font-semibold text-[#c4f82a]">
              {submitted.refId}
            </dd>
          </div>
          <div>
            <dt className="csume-terminal-font text-[10.5px] uppercase tracking-[0.12em] text-[#7e8794]">
              Reply Channel
            </dt>
            <dd className="mt-1 font-body text-[13.5px] text-white">
              {submitted.values.preferredChannel}
            </dd>
          </div>
          <div>
            <dt className="csume-terminal-font text-[10.5px] uppercase tracking-[0.12em] text-[#7e8794]">
              Email
            </dt>
            <dd className="mt-1 break-all font-body text-[13.5px] text-white">
              {submitted.values.email}
            </dd>
          </div>
          {submitted.values.phone && (
            <div>
              <dt className="csume-terminal-font text-[10.5px] uppercase tracking-[0.12em] text-[#7e8794]">
                Phone / WhatsApp
              </dt>
              <dd className="mt-1 font-body text-[13.5px] text-white">
                {submitted.values.phone}
              </dd>
            </div>
          )}
          {submitted.values.organization && (
            <div>
              <dt className="csume-terminal-font text-[10.5px] uppercase tracking-[0.12em] text-[#7e8794]">
                Organization
              </dt>
              <dd className="mt-1 font-body text-[13.5px] text-white">
                {submitted.values.organization}
              </dd>
            </div>
          )}
          <div className="sm:col-span-2">
            <dt className="csume-terminal-font text-[10.5px] uppercase tracking-[0.12em] text-[#7e8794]">
              Subject
            </dt>
            <dd className="mt-1 font-display text-[15px] font-semibold text-white">
              {submitted.values.subject}
            </dd>
          </div>
          <div className="border-t border-white/[0.07] pt-3 sm:col-span-2">
            <dt className="csume-terminal-font text-[10.5px] uppercase tracking-[0.12em] text-[#7e8794]">
              Project Brief
            </dt>
            <dd className="mt-1.5 whitespace-pre-wrap font-body text-[13.5px] leading-relaxed text-[#cbd5e1]">
              {submitted.values.scope}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
              `[${submitted.refId}] ${submitted.values.subject}`
            )}&body=${encodeURIComponent(summaryText)}`}
            className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13.5px] font-semibold text-black csume-lime-glow transition-shadow duration-150"
          >
            <Mail className="h-4 w-4" />
            <span>Send via Email App</span>
          </a>
          <button
            type="button"
            onClick={() => handleCopySummary(summaryText)}
            className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0b0e0b] px-5 font-display text-[13px] font-medium text-white transition-colors hover:border-[#00e5ff]/60 hover:text-[#00e5ff]"
          >
            {copiedSummary ? (
              <Check className="h-4 w-4 text-[#10b981]" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span>{copiedSummary ? 'Copied Brief' : 'Copy Brief'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 px-5 font-display text-[13px] font-medium text-[#cbd5e1] transition-colors hover:border-[#c4f82a]/60 hover:text-[#c4f82a]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>New Inquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`space-y-6 rounded-2xl border border-white/[0.09] bg-[#080b08]/95 ${
        compact ? 'p-4 sm:p-6' : 'p-5 sm:p-7 lg:p-8'
      }`}
    >
      {/* Form progress bar header */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className={`font-display font-semibold tracking-[-0.02em] text-white ${compact ? 'text-[18px] sm:text-[20px]' : 'text-[20px] sm:text-[22px]'}`}>
            Project &amp; Training Brief
          </h3>
          <p className="mt-0.5 font-body text-[13px] text-[#8b95a5]">
            Fields marked <span className="text-[#c4f82a]">*</span> are required.
          </p>
        </div>
        <div className="w-full sm:w-44">
          <div className="flex items-center justify-between csume-terminal-font text-[10.5px] text-[#9aa4b2]">
            <span>COMPLETION</span>
            <span className={formCompletionPct === 100 ? 'text-[#c4f82a]' : 'text-white'}>
              {formCompletionPct}%
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              style={{ width: `${formCompletionPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#10b981] to-[#c4f82a] transition-[width] duration-300"
            />
          </div>
        </div>
      </div>

      {/* Hidden honeypot anti-spam field */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor={`${idPrefix}-website`}>Leave this blank</label>
        <input
          id={`${idPrefix}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Validation Error Summary */}
      {errorEntries.length > 0 && (
        <CyberAlert
          kind="error"
          title={`Fix ${errorEntries.length} required field${errorEntries.length > 1 ? 's' : ''} to continue`}
          message="Select any item below to jump straight to that field."
          items={errorEntries.map((entry) => ({
            label: entry.label,
            targetId: entry.targetId,
          }))}
          onItemClick={focusField}
        />
      )}

      {/* Section 01: Contact Details */}
      <fieldset className="space-y-4">
        <legend className="mb-3 csume-terminal-font text-[11px] font-semibold tracking-[0.14em] text-[#c4f82a]">
          01 · CONTACT DETAILS
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={fieldDomIds.name}
              className="mb-1.5 flex items-center justify-between font-display text-[13px] font-medium text-[#e2e8f0]"
            >
              <span>
                Full Name <span className="text-[#c4f82a]">*</span>
              </span>
              {isFieldValid('name') && (
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-[#10b981]" />
              )}
            </label>
            <input
              id={fieldDomIds.name}
              type="text"
              autoComplete="name"
              value={values.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
              onChange={(e) => updateField('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              placeholder="e.g. Rohan Mehta"
              className={`w-full rounded-xl border px-4 py-3 font-body text-[14px] transition-colors focus:outline-none ${inputBaseClass(
                Boolean(errors.name),
                isFieldValid('name')
              )}`}
            />
            <CyberFieldError id={`${idPrefix}-name-error`} message={errors.name} />
          </div>

          <div>
            <label
              htmlFor={fieldDomIds.email}
              className="mb-1.5 flex items-center justify-between font-display text-[13px] font-medium text-[#e2e8f0]"
            >
              <span>
                Work Email <span className="text-[#c4f82a]">*</span>
              </span>
              {isFieldValid('email') && (
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-[#10b981]" />
              )}
            </label>
            <input
              id={fieldDomIds.email}
              type="email"
              autoComplete="email"
              value={values.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
              onChange={(e) => updateField('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              placeholder="name@company.com"
              className={`w-full rounded-xl border px-4 py-3 font-body text-[14px] transition-colors focus:outline-none ${inputBaseClass(
                Boolean(errors.email),
                isFieldValid('email')
              )}`}
            />
            <CyberFieldError id={`${idPrefix}-email-error`} message={errors.email} />
          </div>

          <div>
            <label
              htmlFor={fieldDomIds.phone}
              className="mb-1.5 flex items-center justify-between font-display text-[13px] font-medium text-[#e2e8f0]"
            >
              <span>
                Phone / WhatsApp{' '}
                {phoneRequired ? (
                  <span className="text-[#c4f82a]">*</span>
                ) : (
                  <span className="font-normal text-[#6b7280]">(optional)</span>
                )}
              </span>
              {isFieldValid('phone') && (
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-[#10b981]" />
              )}
            </label>
            <input
              id={fieldDomIds.phone}
              type="tel"
              autoComplete="tel"
              value={values.phone}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={
                errors.phone ? `${idPrefix}-phone-error` : `${idPrefix}-phone-hint`
              }
              onChange={(e) => updateField('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              placeholder="+91 98765 43210"
              className={`w-full rounded-xl border px-4 py-3 font-body text-[14px] transition-colors focus:outline-none ${inputBaseClass(
                Boolean(errors.phone),
                isFieldValid('phone')
              )}`}
            />
            {errors.phone ? (
              <CyberFieldError id={`${idPrefix}-phone-error`} message={errors.phone} />
            ) : (
              <CyberFieldHint id={`${idPrefix}-phone-hint`}>
                {phoneRequired
                  ? `Required for ${values.preferredChannel} follow-up.`
                  : 'Include country code for faster call/WhatsApp replies.'}
              </CyberFieldHint>
            )}
          </div>

          <div>
            <label
              htmlFor={fieldDomIds.organization}
              className="mb-1.5 flex items-center justify-between font-display text-[13px] font-medium text-[#e2e8f0]"
            >
              <span>
                Organization / Institute{' '}
                <span className="font-normal text-[#6b7280]">(optional)</span>
              </span>
              {isFieldValid('organization') && (
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 text-[#10b981]" />
              )}
            </label>
            <input
              id={fieldDomIds.organization}
              type="text"
              autoComplete="organization"
              value={values.organization}
              aria-invalid={Boolean(errors.organization)}
              aria-describedby={
                errors.organization ? `${idPrefix}-organization-error` : undefined
              }
              onChange={(e) => updateField('organization', e.target.value)}
              onBlur={() => handleBlur('organization')}
              placeholder="Company, college, or team"
              className={`w-full rounded-xl border px-4 py-3 font-body text-[14px] transition-colors focus:outline-none ${inputBaseClass(
                Boolean(errors.organization),
                isFieldValid('organization')
              )}`}
            />
            <CyberFieldError
              id={`${idPrefix}-organization-error`}
              message={errors.organization}
            />
          </div>
        </div>

        <div>
          <span className="mb-1.5 block font-display text-[13px] font-medium text-[#e2e8f0]">
            Preferred Reply Channel
          </span>
          <div
            role="radiogroup"
            aria-label="Preferred Reply Channel"
            className="grid max-w-md grid-cols-3 gap-1.5 rounded-xl border border-white/[0.1] bg-[#0b0e0b] p-1"
          >
            {CONTACT_CHANNEL_OPTIONS.map((channel, idx) => {
              const active = values.preferredChannel === channel;
              return (
                <button
                  key={channel}
                  id={`${idPrefix}-channel-${idx}`}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => {
                    setTouched((prev) => ({ ...prev, preferredChannel: true }));
                    updateField('preferredChannel', channel);
                  }}
                  className={`cursor-pointer rounded-lg px-2 py-2 font-display text-[12px] font-medium transition-colors sm:text-[12.5px] ${
                    active
                      ? 'bg-[#c4f82a]/16 text-[#c4f82a] ring-1 ring-[#c4f82a]/45'
                      : 'text-[#9aa4b2] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {channel === 'Phone Call' ? 'Call' : channel}
                </button>
              );
            })}
          </div>
        </div>
      </fieldset>

      {/* Section 02: Project Brief */}
      <fieldset className="space-y-4 border-t border-white/[0.08] pt-6">
        <legend className="mb-3 csume-terminal-font text-[11px] font-semibold tracking-[0.14em] text-[#c4f82a]">
          02 · PROJECT BRIEF
        </legend>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor={fieldDomIds.subject}
              className="font-display text-[13px] font-medium text-[#e2e8f0]"
            >
              Subject <span className="text-[#c4f82a]">*</span>
            </label>
            <span className="csume-terminal-font text-[10.5px] tabular-nums text-[#7e8794]">
              {values.subject.length}/{CONTACT_SUBJECT_MAX}
            </span>
          </div>
          <input
            id={fieldDomIds.subject}
            type="text"
            maxLength={CONTACT_SUBJECT_MAX}
            value={values.subject}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? `${idPrefix}-subject-error` : undefined}
            onChange={(e) => updateField('subject', e.target.value)}
            onBlur={() => handleBlur('subject')}
            placeholder="e.g. Linux server hardening or corporate workshop"
            className={`w-full rounded-xl border px-4 py-3 font-body text-[14px] transition-colors focus:outline-none ${inputBaseClass(
              Boolean(errors.subject),
              isFieldValid('subject')
            )}`}
          />
          <CyberFieldError id={`${idPrefix}-subject-error`} message={errors.subject} />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor={fieldDomIds.scope}
              className="font-display text-[13px] font-medium text-[#e2e8f0]"
            >
              Message &amp; Requirements <span className="text-[#c4f82a]">*</span>
            </label>
            <span
              className={`csume-terminal-font text-[10.5px] tabular-nums ${
                scopeTrimmedLen >= CONTACT_SCOPE_MIN
                  ? 'text-[#10b981]'
                  : 'text-[#7e8794]'
              }`}
            >
              {scopeRawLen}/{CONTACT_SCOPE_MAX}
            </span>
          </div>
          <textarea
            id={fieldDomIds.scope}
            rows={compact ? 3 : 4}
            maxLength={CONTACT_SCOPE_MAX}
            value={values.scope}
            aria-invalid={Boolean(errors.scope)}
            aria-describedby={
              errors.scope ? `${idPrefix}-scope-error` : `${idPrefix}-scope-hint`
            }
            onChange={(e) => updateField('scope', e.target.value)}
            onBlur={() => handleBlur('scope')}
            placeholder="Share key goals, environment or stack (AWS, Linux, Power BI, Python), team size, or desired outcomes..."
            className={`w-full resize-y rounded-xl border px-4 py-3 font-body text-[14px] leading-relaxed transition-colors focus:outline-none ${inputBaseClass(
              Boolean(errors.scope),
              isFieldValid('scope')
            )}`}
          />
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              style={{ width: `${scopeProgressPct}%` }}
              className={`h-full rounded-full transition-[width,background-color] duration-200 ${
                scopeTrimmedLen >= CONTACT_SCOPE_MIN
                  ? 'bg-[#10b981]'
                  : errors.scope
                    ? 'bg-[#f87171]'
                    : 'bg-[#c4f82a]/70'
              }`}
            />
          </div>
          {errors.scope ? (
            <CyberFieldError id={`${idPrefix}-scope-error`} message={errors.scope} />
          ) : (
            <CyberFieldHint id={`${idPrefix}-scope-hint`}>
              {scopeTrimmedLen >= CONTACT_SCOPE_MIN
                ? 'Great detail — minimum length met.'
                : `Minimum ${CONTACT_SCOPE_MIN} characters (${Math.max(
                    0,
                    CONTACT_SCOPE_MIN - scopeTrimmedLen
                  )} more needed).`}
            </CyberFieldHint>
          )}
        </div>
      </fieldset>

      {/* Submit & Reset Actions */}
      <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex h-[48px] flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#c4f82a] px-6 font-display text-[14px] font-semibold text-black csume-lime-glow transition-shadow duration-150 disabled:cursor-wait disabled:opacity-80"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Validating &amp; Preparing Brief...</span>
            </>
          ) : (
            <>
              <span>Send Project Brief</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-transparent px-5 font-display text-[13px] font-medium text-[#9aa4b2] transition-colors hover:border-white/30 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <p className="flex items-center justify-center gap-1.5 font-body text-[12px] text-[#7e8794] sm:justify-start">
        <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#10b981]" />
        <span>Instant client-side validation with zero tracking scripts.</span>
      </p>
    </form>
  );
}

export function ContactSection({
  onNotify,
  onOpenResume,
}: {
  onNotify: NotifyFn;
  onOpenResume: () => void;
}) {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (
    key: 'email' | 'phone',
    value: string,
    label: string
  ) => {
    let copiedOk = false;
    try {
      await navigator.clipboard.writeText(value);
      copiedOk = true;
    } catch {
      copiedOk = false;
    }
    setCopiedKey(key);
    if (copiedOk) {
      onNotify('success', `${label} copied to clipboard.`, { title: 'Copied' });
    } else {
      onNotify('warning', `Could not access clipboard automatically. ${label}: ${value}`, {
        title: 'Copy manually',
      });
    }
    window.setTimeout(() => setCopiedKey(null), 2200);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1440px] scroll-mt-24 px-4 pb-16 pt-6 sm:px-6 lg:px-14 lg:pb-24"
    >
      <Reveal variant="scale">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#060806] px-5 py-8 sm:rounded-3xl sm:px-9 sm:py-12 lg:px-12 lg:py-14">
          {/* Top radial lime wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c4f82a]/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Direct Channels & Assurance Column */}
            <aside className="space-y-6 lg:col-span-5 lg:sticky lg:top-28">
              <div>
                <p className="font-mono text-[11.5px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                  // DIRECT CHANNEL
                </p>
                <h2 className="mt-3 font-display text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[36px] lg:text-[40px]">
                  Need security, cloud, or IT leadership you can trust?
                </h2>
                <p className="mt-4 max-w-md font-body text-[14.5px] leading-[1.68] text-[#8b95a5] sm:text-[15px]">
                  Available for cybersecurity hardening, AWS/Azure &amp; Linux
                  deployments, Power BI analytics, IT delivery, and corporate
                  training from Nashik, India — worldwide.
                </p>
              </div>

              {/* Response metadata pills */}
              <div className="grid grid-cols-2 gap-3 sm:max-w-md">
                <div className="rounded-xl border border-white/[0.08] bg-[#0a0d0a] px-4 py-3">
                  <div className="flex items-center gap-2 text-[#c4f82a]">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span className="csume-terminal-font text-[10.5px] tracking-[0.1em]">
                      RESPONSE
                    </span>
                  </div>
                  <p className="mt-1 font-display text-[15px] font-semibold text-white">
                    Within 24 hrs
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0a0d0a] px-4 py-3">
                  <div className="flex items-center gap-2 text-[#00e5ff]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span className="csume-terminal-font text-[10.5px] tracking-[0.1em]">
                      TIMEZONE
                    </span>
                  </div>
                  <p className="mt-1 font-display text-[15px] font-semibold text-white">
                    IST (UTC +5:30)
                  </p>
                </div>
              </div>

              {/* Direct contact list */}
              <div className="space-y-3 rounded-2xl border border-white/[0.08] bg-[#090c09] p-5 csume-terminal-font text-[12.5px]">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-white transition-colors hover:text-[#c4f82a]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#c4f82a]" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PROFILE.email, 'Email address')}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-white/10 px-2.5 py-1 text-[10px] text-[#9aa4b2] transition-colors hover:border-[#c4f82a]/50 hover:text-[#c4f82a]"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-3 w-3 text-[#10b981]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copiedKey === 'email' ? 'COPIED' : 'COPY'}</span>
                  </button>
                </div>

                <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between gap-2">
                  <a
                    href={PROFILE.phoneHref}
                    className="flex min-w-0 items-center gap-3 text-white transition-colors hover:text-[#c4f82a]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#c4f82a]" />
                    <span className="truncate">{PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PROFILE.phone, 'Phone number')}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-white/10 px-2.5 py-1 text-[10px] text-[#9aa4b2] transition-colors hover:border-[#c4f82a]/50 hover:text-[#c4f82a]"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="h-3 w-3 text-[#10b981]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{copiedKey === 'phone' ? 'COPIED' : 'COPY'}</span>
                  </button>
                </div>

                <div className="border-t border-white/[0.06] pt-3">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-fit items-center gap-3 text-[#9aa4b2] transition-colors hover:text-[#00e5ff]"
                  >
                    <Linkedin className="h-4 w-4 shrink-0 text-[#00e5ff]" />
                    <span className="truncate">{PROFILE.linkedinLabel}</span>
                  </a>
                </div>

                <div className="border-t border-white/[0.06] pt-3">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="flex w-fit cursor-pointer items-center gap-3 text-[#9aa4b2] transition-colors hover:text-[#c4f82a]"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-[#c4f82a]" />
                    <span>View / Download PDF Résumé</span>
                  </button>
                </div>
              </div>

              <CyberAlert
                kind="info"
                compact
                code="NDA"
                title="Private & Confidential"
                message="Your brief is validated locally before you choose to send it via email or phone — no sensitive data is stored on third-party trackers."
              />
            </aside>

            {/* Right Interactive Project Brief Form */}
            <div className="lg:col-span-7">
              <ContactFormCard onNotify={onNotify} idPrefix="contact" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function SiteFooter({ activePage }: { activePage?: PageId }) {
  return (
    <footer className="overflow-hidden border-t border-white/[0.08] bg-black pt-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-14">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-center">
          {/* Brand */}
          <a
            href="#/"
            className="flex shrink-0 items-center gap-3 whitespace-nowrap"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#c4f82a]/35 bg-[#c4f82a]/10 csume-terminal-font text-sm font-bold text-[#c4f82a]">
              &gt;_
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[20px] font-bold tracking-[-0.03em] text-white">
                Siddhant<span className="text-[#c4f82a]">.</span>
              </span>
              <span className="mt-1 csume-terminal-font text-[9px] tracking-[0.2em] text-[#8b95a5]">
                CYBER RÉSUMÉ
              </span>
            </span>
          </a>

          {/* Links */}
          <nav
            aria-label="Footer"
            className="flex max-w-2xl flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-x-6 lg:justify-center"
          >
            {FOOTER_LINKS.map((link) => {
              const isActive = activePage === parsePageFromHash(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap font-body text-[14px] transition-colors ${
                    isActive
                      ? 'font-medium text-[#c4f82a]'
                      : 'text-[#8b95a5] hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Copyright */}
          <div className="flex items-center gap-2.5 csume-terminal-font text-[11px] tracking-[0.12em] text-[#8b95a5]">
            <span>© 2026 SIDDHANT DADEL · v6.9</span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#10b981] text-[#10b981] animate-csume-pulse"
            />
          </div>
        </div>

        {/* Giant fading SIDDHANT wordmark */}
        <div className="pointer-events-none select-none overflow-hidden pb-1 pt-6 text-center">
          <p className="font-display text-[14.5vw] font-bold uppercase leading-[0.92] tracking-[-0.05em] csume-footer-wordmark xl:text-[204px]">
            SIDDHANT
          </p>
        </div>
      </div>
    </footer>
  );
}

export function ContactFooter({
  onNotify,
  onOpenResume,
}: {
  onNotify: NotifyFn;
  onOpenResume: () => void;
}) {
  return (
    <>
      <ContactSection onNotify={onNotify} onOpenResume={onOpenResume} />
      <SiteFooter />
    </>
  );
}
