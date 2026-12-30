export interface AssessmentFormValues {
  name: string;
  email: string;
  scope: string;
}

export interface AssessmentValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AssessmentFormValues, string>>;
}

export const CONTACT_CHANNEL_OPTIONS = ['Email', 'Phone Call', 'WhatsApp'] as const;

export type ContactChannelOption = (typeof CONTACT_CHANNEL_OPTIONS)[number];

export const CONTACT_SUBJECT_MIN = 4;
export const CONTACT_SUBJECT_MAX = 120;
export const CONTACT_SCOPE_MIN = 20;
export const CONTACT_SCOPE_MAX = 1200;

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  organization: string;
  preferredChannel: ContactChannelOption;
  subject: string;
  scope: string;
}

export type ContactFormField = keyof ContactFormValues;
export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}

export const INITIAL_CONTACT_FORM: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  organization: '',
  preferredChannel: 'Email',
  subject: '',
  scope: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s\-()]+$/;

export function countPhoneDigits(phone: string): number {
  return phone.replace(/\D/g, '').length;
}

export function validateContactField(
  field: ContactFormField,
  values: ContactFormValues
): string | undefined {
  switch (field) {
    case 'name': {
      const trimmed = values.name.trim();
      if (!trimmed) return 'Full name is required.';
      if (trimmed.length < 2) return 'Enter at least 2 characters for your name.';
      if (trimmed.length > 80) return 'Name must be 80 characters or fewer.';
      return undefined;
    }

    case 'email': {
      const trimmed = values.email.trim();
      if (!trimmed) return 'Work or personal email is required.';
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Enter a valid email address (e.g. you@company.com).';
      }
      return undefined;
    }

    case 'phone': {
      const trimmed = values.phone.trim();
      const phoneRequired =
        values.preferredChannel === 'Phone Call' ||
        values.preferredChannel === 'WhatsApp';
      if (!trimmed) {
        return phoneRequired
          ? `Phone number is required when ${values.preferredChannel} is selected.`
          : undefined;
      }
      if (!PHONE_ALLOWED_PATTERN.test(trimmed)) {
        return 'Phone number can only include digits, spaces, +, -, and parentheses.';
      }
      const digits = countPhoneDigits(trimmed);
      if (digits < 7 || digits > 15) {
        return 'Enter a valid phone number with 7 to 15 digits.';
      }
      return undefined;
    }

    case 'organization': {
      const trimmed = values.organization.trim();
      if (trimmed.length > 100) {
        return 'Organization name must be 100 characters or fewer.';
      }
      return undefined;
    }

    case 'preferredChannel': {
      if (!CONTACT_CHANNEL_OPTIONS.includes(values.preferredChannel)) {
        return 'Choose a valid reply channel.';
      }
      return undefined;
    }

    case 'subject': {
      const trimmed = values.subject.trim();
      if (!trimmed) return 'Add a short subject line for your inquiry.';
      if (trimmed.length < CONTACT_SUBJECT_MIN) {
        return `Subject must be at least ${CONTACT_SUBJECT_MIN} characters.`;
      }
      if (trimmed.length > CONTACT_SUBJECT_MAX) {
        return `Subject must be ${CONTACT_SUBJECT_MAX} characters or fewer.`;
      }
      return undefined;
    }

    case 'scope': {
      const trimmed = values.scope.trim();
      if (!trimmed) return 'Describe your project, security review, or training goals.';
      if (trimmed.length < CONTACT_SCOPE_MIN) {
        return `Please share at least ${CONTACT_SCOPE_MIN} characters (${CONTACT_SCOPE_MIN - trimmed.length} more needed).`;
      }
      if (trimmed.length > CONTACT_SCOPE_MAX) {
        return `Message must stay within ${CONTACT_SCOPE_MAX} characters.`;
      }
      return undefined;
    }

  }
}

const VALIDATED_CONTACT_ORDER: ContactFormField[] = [
  'name',
  'email',
  'phone',
  'organization',
  'preferredChannel',
  'subject',
  'scope',
];

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: ContactFormErrors = {};
  for (const field of VALIDATED_CONTACT_ORDER) {
    const err = validateContactField(field, values);
    if (err) errors[field] = err;
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateInquiryRefId(seed?: number): string {
  const year = 2026;
  const raw = typeof seed === 'number' && Number.isFinite(seed)
    ? Math.abs(Math.floor(seed))
    : Math.floor(Math.random() * 0xffff);
  const code = raw.toString(16).toUpperCase().padStart(4, '0').slice(-4);
  return `SD-${year}-${code}`;
}

export function buildContactSummaryText(
  values: ContactFormValues,
  refId: string
): string {
  const lines = [
    `Reference: ${refId}`,
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ];
  if (values.phone.trim()) lines.push(`Phone / WhatsApp: ${values.phone.trim()}`);
  if (values.organization.trim()) lines.push(`Organization: ${values.organization.trim()}`);
  lines.push(
    `Preferred Reply Channel: ${values.preferredChannel}`,
    `Subject: ${values.subject.trim()}`,
    '',
    'Project Brief:',
    values.scope.trim()
  );
  return lines.join('\n');
}

export function validateAssessmentForm(
  values: AssessmentFormValues
): AssessmentValidationResult {
  const errors: Partial<Record<keyof AssessmentFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedScope = values.scope.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work email.';
  }

  if (trimmedScope.length < 8) {
    errors.scope = 'Briefly describe your project, security, or training need (8+ chars).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatCounterValue(
  value: number,
  decimals = 0,
  prefix = '',
  suffix = ''
): string {
  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  return `${prefix}${formatted}${suffix}`;
}

export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = Math.max(0, scrollHeight - viewportHeight);
  if (maxScroll === 0) return 0;
  const pct = (scrollY / maxScroll) * 100;
  return Math.min(100, Math.max(0, pct));
}

export function buildResumeDossierText(): string {
  return [
    'SIDDHANT DADEL — ETHICAL HACKER & SECURITY EXPERT',
    'Role: Director, TechnoKraft Services LLP | Technology Trainer',
    'Location: Nashik, Maharashtra, India',
    'Email: siddhantdadel10@gmail.com | Phone: +91 8459510159',
    'LinkedIn: https://www.linkedin.com/in/siddhantdadel',
    '----------------------------------------------------------------',
    '',
    'PROFESSIONAL SUMMARY',
    'IT and business management professional with 7+ years of experience',
    'spanning cybersecurity, cloud infrastructure, Linux/Windows server',
    'administration, business analysis, project delivery, and technical',
    'training. Experienced in leading cross-functional teams (30+),',
    'delivering 20+ projects, and training 5,000+ students.',
    '',
    'CAREER HIGHLIGHTS',
    '- 30+ team members managed across delivery & operations',
    '- 20+ projects personally handled (IT, cloud & Linux deployments)',
    '- 5,000+ students trained in cybersecurity, cloud, BI & Python',
    '- 7+ years experience (June 2019 – Present)',
    '',
    'EXPERIENCE — TECHNOKRAFT (NASHIK, MAHARASHTRA | JUNE 2019 – PRESENT)',
    '01. Director | TechnoKraft Services LLP',
    '    - Led cross-functional team of 30+ professionals across delivery & growth.',
    '    - Handled 20+ projects: requirements, coordination, Linux/cloud deployments.',
    '    - Implemented Attendance, Internship, Student, CRM, Fee Tracking & AI WhatsApp systems.',
    '    - Planned & executed Facebook/Instagram digital marketing campaigns.',
    '',
    '02. Technology Trainer | TechnoKraft Training and Solutions Pvt. Ltd.',
    '    - Trained 5,000+ students across Cybersecurity, Networking, Cloud, Servers,',
    '      Data Analytics, Power BI & Python.',
    '    - Delivered hands-on corporate training & operational data reporting.',
    '',
    'CORE COMPETENCIES & TECHNICAL SKILLS',
    '- IT Infrastructure & Security: AWS, Microsoft Azure, Linux/Windows servers,',
    '  cloud deployment, networking & cybersecurity.',
    '- Analytics & BI: Power BI, Microsoft Excel, SQL, Python, Pandas, Matplotlib.',
    '- Business & Leadership: Business analysis, project coordination, team leadership,',
    '  operations management, strategy & digital marketing.',
    '',
    'EDUCATION',
    'Diploma in Electronics and Telecommunication — 2020',
    '',
    '© 2026 Siddhant Dadel',
  ].join('\n');
}
