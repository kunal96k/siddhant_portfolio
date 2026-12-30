export type ShellMode = 'bash' | 'pwsh' | 'cmd';

export interface TerminalTheme {
  code: string; // e.g. 'default', '02', '0A', '1F'
  name: string;
  bg: string;
  surface: string;
  fg: string;
  accent: string;
  prompt: string;
  muted: string;
  border: string;
}

export const DEFAULT_TERMINAL_THEME: TerminalTheme = {
  code: 'default',
  name: 'Cyber Lime',
  bg: '#050805',
  surface: '#090d09',
  fg: '#d4dae2',
  accent: '#c4f82a',
  prompt: '#10b981',
  muted: '#6b7280',
  border: 'rgba(196, 248, 42, 0.35)',
};

export interface CmdColorEntry {
  hex: string;
  label: string;
  bgHex: string;
  fgHex: string;
}

/** Authentic Windows CMD color table (0-9, A-F). */
export const CMD_COLOR_TABLE: CmdColorEntry[] = [
  { hex: '0', label: 'Black', bgHex: '#050805', fgHex: '#1e293b' },
  { hex: '1', label: 'Blue', bgHex: '#0a1f4a', fgHex: '#3b82f6' },
  { hex: '2', label: 'Green', bgHex: '#041f0f', fgHex: '#22c55e' },
  { hex: '3', label: 'Aqua', bgHex: '#032127', fgHex: '#06b6d4' },
  { hex: '4', label: 'Red', bgHex: '#260808', fgHex: '#ef4444' },
  { hex: '5', label: 'Purple', bgHex: '#1c0929', fgHex: '#a855f7' },
  { hex: '6', label: 'Yellow', bgHex: '#241a04', fgHex: '#eab308' },
  { hex: '7', label: 'White', bgHex: '#20262e', fgHex: '#e2e8f0' },
  { hex: '8', label: 'Gray', bgHex: '#12161d', fgHex: '#94a3b8' },
  { hex: '9', label: 'Light Blue', bgHex: '#081b3b', fgHex: '#60a5fa' },
  { hex: 'A', label: 'Light Green', bgHex: '#071705', fgHex: '#a3e635' },
  { hex: 'B', label: 'Light Aqua', bgHex: '#041b21', fgHex: '#22d3ee' },
  { hex: 'C', label: 'Light Red', bgHex: '#240a0a', fgHex: '#f87171' },
  { hex: 'D', label: 'Light Purple', bgHex: '#1c0a26', fgHex: '#c084fc' },
  { hex: 'E', label: 'Light Yellow', bgHex: '#211c05', fgHex: '#fde047' },
  { hex: 'F', label: 'Bright White', bgHex: '#2c333d', fgHex: '#ffffff' },
];

const COLOR_LOOKUP = new Map<string, CmdColorEntry>(
  CMD_COLOR_TABLE.map((c) => [c.hex, c])
);

export interface TerminalLine {
  id: string;
  kind: 'cmd' | 'out' | 'success' | 'error' | 'muted' | 'accent';
  text: string;
  promptPrefix?: string;
}

export interface StreamStep {
  delayMs: number;
  kind: TerminalLine['kind'];
  text: string;
  /** If true, updates the previous replaceKey line in place (progress bars, matrix frames). */
  replaceKey?: string;
}

export interface TerminalExecContext {
  installedPackages?: string[];
  extraFiles?: Record<string, string[]>;
  extraDirs?: string[];
}

export interface TerminalExecutionResult {
  lines: TerminalLine[];
  nextCwd: string;
  clear?: boolean;
  action?:
    | 'open-resume'
    | 'goto-contact'
    | 'download-resume'
    | 'close'
    | 'switch-bash'
    | 'switch-pwsh'
    | 'switch-cmd';
  theme?: TerminalTheme;
  windowTitle?: string;
  /** Optional progressive real-time output stream (install bars, ping, nmap, tracert, matrix). */
  streamSteps?: StreamStep[];
  installPackage?: string;
  removePackage?: string;
  addFile?: { path: string; content: string[] };
  addDir?: string;
  toast?: { kind: 'success' | 'error' | 'info'; message: string };
}

export const VIRTUAL_HOME = '/home/siddhant';

const BASE_VIRTUAL_FILES: Record<string, string[]> = {
  '/home/siddhant/profile.txt': [
    'SIDDHANT DADEL — ETHICAL HACKER & SECURITY EXPERT',
    'Role        : Director, TechnoKraft Services LLP | Tech Trainer',
    'Location    : Nashik, Maharashtra, India',
    'Experience  : 7+ years (June 2019 – Present)',
    'Leadership  : 30+ team managed · 20+ projects delivered',
    'Training    : 5,000+ students & corporate learners trained',
    'Tags        : cybersecurity, cloud, linux, analytics, leadership',
  ],
  '/home/siddhant/about.txt': [
    'SIDDHANT DADEL — ETHICAL HACKER & SECURITY EXPERT',
    'Location  : Nashik, Maharashtra, India',
    'Role      : Director, TechnoKraft Services LLP | Tech Trainer',
    'Experience: 7+ years (June 2019 – Present)',
    '',
    'Combines offensive security mindset with hands-on IT delivery,',
    'business operations, analytics, cloud deployment, and team',
    'leadership. Managed 30+ professionals, delivered 20+ projects,',
    'and trained 5,000+ students across India.',
  ],
  '/home/siddhant/skills.txt': [
    'CORE SKILLS & TECHNICAL TAGS — SIDDHANT DADEL',
    '────────────────────────────────────────────────────',
    '[SECURITY & INFRA]  Cybersecurity · Networking · Linux Servers',
    '                    Windows Servers · Hardening · Cloud Deployment',
    '[CLOUD PLATFORMS]   AWS · Microsoft Azure · Server Administration',
    '[DATA & CODE]       Python · SQL · Power BI · Pandas · Matplotlib',
    '                    Microsoft Excel · KPI Dashboards',
    '[OPS & AUTOMATION]  CRM · Attendance/Fee Portals · AI WhatsApp',
    '                    Business Analysis · Digital Marketing (FB/IG)',
    '[LEADERSHIP]        Project Delivery (20+) · Team Leadership (30+)',
    '                    Corporate Training (5,000+ learners)',
  ],
  '/home/siddhant/experience.txt': [
    'CAREER EXPERIENCE — 7+ YEARS (JUNE 2019 – PRESENT)',
    '────────────────────────────────────────────────────',
    '01. Director | TechnoKraft Services LLP (Nashik)',
    '    • Led cross-functional team of 30+ professionals',
    '    • Managed 20+ IT, cloud, Linux & business analysis projects',
    '    • Shipped 6 systems: Attendance, Internship, Student, CRM,',
    '      Fee Tracking & AI-powered WhatsApp automation',
    '    • Executed Facebook & Instagram digital growth campaigns',
    '',
    '02. Technology Trainer | TechnoKraft Training & Solutions Pvt. Ltd.',
    '    • Trained 5,000+ students across Cybersecurity, Networking,',
    '      Cloud (AWS/Azure), Linux/Windows, Python, SQL & Power BI',
    '    • Built admissions & fee-recovery analytics for leadership',
    '    • Delivered hands-on corporate upskilling programs',
  ],
  '/home/siddhant/experience.log': [
    '[2019–PRESENT] Director — TechnoKraft Services LLP (Nashik)',
    '  • Led cross-functional team of 30+ professionals',
    '  • Personally handled 20+ IT, business & Linux/cloud projects',
    '  • Implemented Attendance, Internship, Student, CRM, Fee Tracking',
    '    & AI-powered WhatsApp automation systems',
    '  • Planned & executed digital marketing across Facebook & Instagram',
    '',
    '[2019–PRESENT] Technology Trainer — TechnoKraft Training & Solutions',
    '  • Trained 5,000+ students in Cybersecurity, Cloud, Networking,',
    '    Linux/Windows Server Admin, Python, SQL & Power BI',
    '  • Analyzed admissions & fee recovery ops data for leadership',
    '  • Delivered corporate upskilling programs across industry sectors',
  ],
  '/home/siddhant/projects.txt': [
    'SELECTED PROJECTS & SYSTEMS',
    '────────────────────────────────────────────────────',
    '01. TechnoKraft Services LLP — Operations & Delivery',
    '    30+ team · 20+ IT/cloud & Linux deployments · FB/IG marketing',
    '02. 6 In-House Digital Systems',
    '    Attendance, Internship, Student, CRM, Fee Tracking &',
    '    AI-powered WhatsApp automation',
    '03. Technical Training & Corporate Programs',
    '    5,000+ learners upskilled in cyber, cloud, Linux & BI',
  ],
  '/home/siddhant/training.txt': [
    'TRAINING & CORPORATE UPSKILLING — 5,000+ LEARNERS',
    '────────────────────────────────────────────────────',
    'Tracks    : Cybersecurity · Networking · AWS · Microsoft Azure',
    '            Linux & Windows Servers · Python · SQL · Power BI',
    'Format    : Hands-on labs, real deployments & project evaluation',
    'Audience  : Engineering students, IT teams & corporate batches',
    'Location  : Nashik, Maharashtra, India (onsite & remote)',
  ],
  '/home/siddhant/skills.json': [
    '{',
    '  "security_infra": ["Cybersecurity", "Networking", "AWS", "Azure", "Linux Servers", "Windows Servers", "Cloud Deployment"],',
    '  "analytics_code": ["Python", "SQL", "Power BI", "Pandas", "Matplotlib", "Excel", "Dashboard Development"],',
    '  "business_ops":   ["Business Analysis", "Requirement Gathering", "Project Coordination", "Stakeholder Mgmt", "CRM", "AI WhatsApp Automation", "Digital Marketing"]',
    '}',
  ],
  '/home/siddhant/education.txt': [
    'Diploma in Electronics and Telecommunication — 2020',
  ],
  '/home/siddhant/contact.vcf': [
    'NAME     : Siddhant Dadel',
    'EMAIL    : siddhantdadel10@gmail.com',
    'PHONE    : +91 8459510159',
    'LOCATION : Nashik, Maharashtra, India',
    'LINKEDIN : https://www.linkedin.com/in/siddhantdadel',
  ],
  '/home/siddhant/projects/technokraft.md': [
    '# TechnoKraft Services LLP — Operations & Delivery',
    'Team Size : 30+ cross-functional professionals',
    'Projects  : 20+ personally handled (Linux/cloud + IT delivery)',
    'Systems   : Attendance, Internship, Student, CRM, Fee, AI WhatsApp',
  ],
  '/home/siddhant/projects/training.md': [
    '# TechnoKraft Training & Solutions Pvt. Ltd.',
    'Students  : 5,000+ trained hands-on',
    'Tracks    : Cybersecurity, Networking, Cloud, Servers, BI & Python',
  ],
};

const BASE_DIRECTORIES: Record<string, string[]> = {
  '/home/siddhant': [
    'profile.txt',
    'skills.txt',
    'experience.txt',
    'projects.txt',
    'training.txt',
    'about.txt',
    'education.txt',
    'experience.log',
    'skills.json',
    'contact.vcf',
    'resume.pdf',
    'projects/',
  ],
  '/home/siddhant/projects': ['technokraft.md', 'training.md'],
};

interface PackageMeta {
  name: string;
  version: string;
  size: string;
  summary: string;
}

const PACKAGE_CATALOG: Record<string, PackageMeta> = {
  nmap: { name: 'nmap', version: '7.95', size: '5.8 MB', summary: 'Network exploration & security scanner' },
  metasploit: { name: 'metasploit', version: '6.4.12', size: '48.2 MB', summary: 'Penetration testing framework' },
  wireshark: { name: 'wireshark', version: '4.2.5', size: '22.4 MB', summary: 'Packet analyzer & network protocol inspector' },
  burpsuite: { name: 'burpsuite', version: '2026.2', size: '64.0 MB', summary: 'Web security testing toolkit' },
  john: { name: 'john', version: '1.9.0', size: '11.3 MB', summary: 'John the Ripper security auditor' },
  hydra: { name: 'hydra', version: '9.5', size: '4.1 MB', summary: 'Parallelized login security checker' },
  sqlmap: { name: 'sqlmap', version: '1.8.6', size: '8.7 MB', summary: 'Automated SQL injection auditor' },
  nikto: { name: 'nikto', version: '2.5.0', size: '3.2 MB', summary: 'Web server misconfiguration scanner' },
  gobuster: { name: 'gobuster', version: '3.6.0', size: '6.4 MB', summary: 'URI & DNS enumeration tool' },
  'aircrack-ng': { name: 'aircrack-ng', version: '1.7', size: '3.9 MB', summary: 'Wi-Fi security auditing suite' },
  netcat: { name: 'netcat', version: '1.226', size: '0.4 MB', summary: 'TCP/UDP networking Swiss Army knife' },
  python3: { name: 'python3', version: '3.12.4', size: '18.5 MB', summary: 'Python runtime & scripting engine' },
  git: { name: 'git', version: '2.45.2', size: '14.2 MB', summary: 'Distributed version control system' },
  docker: { name: 'docker', version: '26.1.3', size: '36.8 MB', summary: 'Container build & deployment runtime' },
  node: { name: 'node', version: '22.2.0', size: '24.6 MB', summary: 'JavaScript server runtime' },
  curl: { name: 'curl', version: '8.7.1', size: '1.2 MB', summary: 'Command-line HTTP transfer utility' },
  htop: { name: 'htop', version: '3.3.0', size: '0.9 MB', summary: 'Interactive process & CPU viewer' },
  cmatrix: { name: 'cmatrix', version: '2.0', size: '0.3 MB', summary: 'Terminal Matrix digital rain simulator' },
  neofetch: { name: 'neofetch', version: '7.1.0', size: '0.5 MB', summary: 'System information display script' },
};

export const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'experience',
  'training',
  'projects',
  'services',
  'education',
  'tags',
  'keywords',
  'cat',
  'grep',
  'head',
  'tail',
  'wc',
  'find',
  'tree',
  'less',
  'more',
  'ls',
  'pwd',
  'cd',
  'neofetch',
  'contact',
  'email',
  'phone',
  'linkedin',
  'resume',
  'download',
  'hire',
  'uptime',
  'uname',
  'color',
  'install',
  'apt',
  'npm',
  'pip',
  'winget',
  'choco',
  'pkg',
  'remove',
  'uninstall',
  'packages',
  'ping',
  'nmap',
  'tracert',
  'traceroute',
  'ipconfig',
  'ifconfig',
  'ip',
  'netstat',
  'systeminfo',
  'tasklist',
  'ps',
  'htop',
  'top',
  'matrix',
  'cmatrix',
  'ver',
  'hostname',
  'title',
  'mkdir',
  'touch',
  'version',
  'date',
  'time',
  'history',
  'echo',
  'cmd',
  'bash',
  'pwsh',
  'powershell',
  'sudo',
  'clear',
  'cls',
  'dir',
  'type',
  'exit',
];

function makeId(prefix: string, idx: number): string {
  return `${prefix}-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`;
}

function toLines(
  texts: string[],
  kind: TerminalLine['kind'] = 'out',
  prefix = 'ln'
): TerminalLine[] {
  return texts.map((text, idx) => ({ id: makeId(prefix, idx), kind, text }));
}

function makeBar(pct: number, width = 22): string {
  const filled = Math.round((Math.min(100, Math.max(0, pct)) / 100) * width);
  return `[${'█'.repeat(filled)}${'░'.repeat(width - filled)}] ${String(pct).padStart(3, ' ')}%`;
}

/**
 * Parses authentic Windows CMD `color` arguments:
 * - '' or 'reset' -> default Cyber Lime theme
 * - '0'..'9' / 'A'..'F' -> sets foreground color cleanly on dark background ('0' resets)
 * - '<bg><fg>' (2 hex chars, e.g. '0A', '1F', '0C') -> sets both background and foreground
 */
export function parseCmdColorCode(
  rawArg: string
): { theme?: TerminalTheme; error?: string; showHelp?: boolean } {
  const clean = rawArg.trim().toUpperCase();
  if (!clean || clean === 'RESET' || clean === 'DEFAULT') {
    return { theme: DEFAULT_TERMINAL_THEME };
  }
  if (clean === '/?' || clean === 'HELP' || clean === '--HELP' || clean === 'LIST') {
    return { showHelp: true };
  }

  if (clean.length === 1) {
    const entry = COLOR_LOOKUP.get(clean);
    if (!entry) {
      return { error: `Invalid color code '${rawArg}'. Use 0-9, A-F, or 'color /?' for help.` };
    }
    if (clean === '0') {
      return { theme: DEFAULT_TERMINAL_THEME };
    }
    return {
      theme: {
        code: `0${entry.hex}`,
        name: entry.label,
        bg: '#050805',
        surface: '#090d09',
        fg: entry.fgHex,
        accent: entry.fgHex,
        prompt: entry.fgHex,
        muted: '#7a8696',
        border: `${entry.fgHex}66`,
      },
    };
  }

  if (clean.length === 2) {
    const bgEntry = COLOR_LOOKUP.get(clean[0]);
    const fgEntry = COLOR_LOOKUP.get(clean[1]);
    if (!bgEntry || !fgEntry) {
      return { error: `Invalid color pair '${rawArg}'. Use two hex digits (0-9, A-F), e.g. 'color 0A'.` };
    }
    if (bgEntry.hex === fgEntry.hex) {
      return { error: 'Background and foreground cannot be the same color code.' };
    }
    return {
      theme: {
        code: `${bgEntry.hex}${fgEntry.hex}`,
        name: `${fgEntry.label} on ${bgEntry.label}`,
        bg: bgEntry.bgHex,
        surface: bgEntry.bgHex,
        fg: fgEntry.fgHex,
        accent: fgEntry.fgHex,
        prompt: fgEntry.fgHex,
        muted: '#94a3b8',
        border: `${fgEntry.fgHex}66`,
      },
    };
  }

  return { error: `Syntax error in 'color ${rawArg}'. Try 'color 2', 'color 0A', or 'color /?'.` };
}

export function shortCwd(cwd: string): string {
  if (cwd === VIRTUAL_HOME) return '~';
  if (cwd.startsWith(`${VIRTUAL_HOME}/`)) {
    return `~/${cwd.slice(VIRTUAL_HOME.length + 1)}`;
  }
  return cwd;
}

export function formatPrompt(cwd: string, mode: ShellMode): string {
  const winRel =
    cwd === VIRTUAL_HOME
      ? ''
      : `\\${cwd.slice(VIRTUAL_HOME.length + 1).replace(/\//g, '\\')}`;
  if (mode === 'pwsh') {
    return `PS C:\\Users\\Siddhant${winRel}>`;
  }
  if (mode === 'cmd') {
    return `C:\\Users\\Siddhant${winRel}>`;
  }
  return `siddhant@cyber:${shortCwd(cwd)}$`;
}

function resolvePath(cwd: string, target: string): string {
  const cleaned = target.trim().replace(/\\/g, '/').replace(/\/+$/, '');
  if (!cleaned || cleaned === '~') return VIRTUAL_HOME;
  if (cleaned === '/') return VIRTUAL_HOME;

  const baseParts = cleaned.startsWith('~/')
    ? VIRTUAL_HOME.split('/').filter(Boolean)
    : cleaned.startsWith('/')
      ? []
      : cwd.split('/').filter(Boolean);

  const rel = cleaned.startsWith('~/') ? cleaned.slice(2) : cleaned;
  for (const seg of rel.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') {
      if (baseParts.length > 2) baseParts.pop();
      continue;
    }
    baseParts.push(seg);
  }

  const next = `/${baseParts.join('/')}`;
  return next.startsWith(VIRTUAL_HOME) ? next : VIRTUAL_HOME;
}

function buildInstallStream(manager: string, pkgName: string): {
  meta: PackageMeta;
  steps: StreamStep[];
} {
  const cleanName = pkgName.toLowerCase();
  const meta: PackageMeta = PACKAGE_CATALOG[cleanName] ?? {
    name: cleanName,
    version: '1.4.2',
    size: '4.6 MB',
    summary: 'Verified security/developer package',
  };

  const prefix =
    manager === 'npm'
      ? `added ${meta.name}@${meta.version}`
      : manager === 'pip' || manager === 'pip3'
        ? `Successfully installed ${meta.name}-${meta.version}`
        : manager === 'winget' || manager === 'choco'
          ? `Successfully installed ${meta.name} v${meta.version}`
          : `Setting up ${meta.name} (${meta.version}) ... done.`;

  const fetchMsg =
    manager === 'npm'
      ? `Resolving registry packages for ${meta.name}@${meta.version}...`
      : manager === 'pip' || manager === 'pip3'
        ? `Collecting ${meta.name}>=${meta.version} (${meta.size})`
        : manager === 'winget' || manager === 'choco'
          ? `Found ${meta.name} [${meta.name}.sec] Version ${meta.version}`
          : `Reading package lists... Done · Fetching ${meta.name} (${meta.size})`;

  const barKey = `bar-${cleanName}`;
  const steps: StreamStep[] = [
    { delayMs: 80, kind: 'muted', text: fetchMsg },
    { delayMs: 140, kind: 'accent', text: `${makeBar(12)}  Downloading ${meta.name}...`, replaceKey: barKey },
    { delayMs: 160, kind: 'accent', text: `${makeBar(34)}  Downloading ${meta.name}...`, replaceKey: barKey },
    { delayMs: 170, kind: 'accent', text: `${makeBar(58)}  Verifying SHA-256 checksum...`, replaceKey: barKey },
    { delayMs: 160, kind: 'accent', text: `${makeBar(82)}  Unpacking ${meta.name} (${meta.version})...`, replaceKey: barKey },
    { delayMs: 150, kind: 'success', text: `${makeBar(100)}  Installed ${meta.name} (${meta.size})`, replaceKey: barKey },
    { delayMs: 90, kind: 'success', text: `[OK] ${prefix}` },
    { delayMs: 50, kind: 'muted', text: `     ${meta.summary}` },
  ];

  return { meta, steps };
}

function buildMatrixFrames(): StreamStep[] {
  const key = 'matrix-burst';
  const frames: StreamStep[] = [];
  for (let f = 0; f < 10; f++) {
    const rows: string[] = [];
    for (let r = 0; r < 6; r++) {
      let line = '';
      for (let c = 0; c < 46; c++) {
        const bit = ((f * 7 + r * 13 + c * 17) % 5 === 0)
          ? ' '
          : ((f + r + c) % 2 === 0 ? '1' : '0');
        line += bit;
      }
      rows.push(line);
    }
    frames.push({
      delayMs: 110,
      kind: f % 2 === 0 ? 'success' : 'accent',
      text: rows.join('\n'),
      replaceKey: key,
    });
  }
  frames.push({
    delayMs: 90,
    kind: 'muted',
    text: '[OK] Matrix stream completed (run "matrix" again anytime).',
  });
  return frames;
}

const FILE_ARG_COMMANDS = new Set([
  'cat',
  'type',
  'head',
  'tail',
  'wc',
  'less',
  'more',
  'cd',
  'open',
]);

export function getAutocompleteSuggestion(
  input: string,
  cwd: string,
  context?: TerminalExecContext
): string | null {
  const trimmed = input.trimStart();
  if (!trimmed) return null;
  const parts = trimmed.split(/\s+/);

  if (parts.length === 1) {
    const lower = parts[0].toLowerCase();
    const match = AVAILABLE_COMMANDS.find((cmd) => cmd.startsWith(lower));
    return match ?? null;
  }

  const cmd = parts[0].toLowerCase();
  const arg = parts[parts.length - 1];
  if (FILE_ARG_COMMANDS.has(cmd)) {
    const hasDotSlash = arg.startsWith('./');
    const lookup = hasDotSlash ? arg.slice(2) : arg;
    const baseEntries = [...(BASE_DIRECTORIES[cwd] ?? [])];
    for (const filePath of Object.keys(context?.extraFiles ?? {})) {
      const segs = filePath.split('/').filter(Boolean);
      const name = segs.pop()!;
      const parent = `/${segs.join('/')}`;
      if (parent === cwd && !baseEntries.includes(name)) {
        baseEntries.push(name);
      }
    }
    for (const dirPath of context?.extraDirs ?? []) {
      const segs = dirPath.split('/').filter(Boolean);
      const name = `${segs.pop()}/`;
      const parent = `/${segs.join('/')}`;
      if (parent === cwd && !baseEntries.includes(name)) {
        baseEntries.push(name);
      }
    }
    const match = baseEntries.find((e) =>
      e.toLowerCase().startsWith(lookup.toLowerCase())
    );
    if (match) {
      return `${parts.slice(0, -1).join(' ')} ${hasDotSlash ? './' : ''}${match}`;
    }
  }
  if (cmd === 'install' || cmd === 'apt' || cmd === 'npm' || cmd === 'pip') {
    const last = parts[parts.length - 1].toLowerCase();
    const match = Object.keys(PACKAGE_CATALOG).find((p) => p.startsWith(last));
    if (match) return `${parts.slice(0, -1).join(' ')} ${match}`;
  }
  return null;
}

export function getInlineGhostSuffix(input: string, cwd: string): string {
  if (!input) return '';
  const suggestion = getAutocompleteSuggestion(input, cwd);
  if (!suggestion) return '';
  if (suggestion.toLowerCase().startsWith(input.toLowerCase())) {
    return suggestion.slice(input.length);
  }
  return '';
}

export function executeTerminalCommand(
  rawInput: string,
  cwd: string,
  history: string[],
  mode: ShellMode = 'bash',
  context?: TerminalExecContext
): TerminalExecutionResult {
  const input = rawInput.trim();
  if (!input) {
    return { lines: [], nextCwd: cwd };
  }

  const installedPackages = context?.installedPackages ?? [];
  const allFiles: Record<string, string[]> = {
    ...BASE_VIRTUAL_FILES,
    ...(context?.extraFiles ?? {}),
  };
  const allDirs: Record<string, string[]> = {};
  for (const [k, v] of Object.entries(BASE_DIRECTORIES)) {
    allDirs[k] = [...v];
  }
  for (const extraDir of context?.extraDirs ?? []) {
    if (!allDirs[extraDir]) allDirs[extraDir] = [];
    const parts = extraDir.split('/').filter(Boolean);
    const name = `${parts.pop()}/`;
    const parent = `/${parts.join('/')}`;
    if (allDirs[parent] && !allDirs[parent].includes(name)) {
      allDirs[parent].push(name);
    }
  }
  for (const filePath of Object.keys(context?.extraFiles ?? {})) {
    const parts = filePath.split('/').filter(Boolean);
    const name = parts.pop()!;
    const parent = `/${parts.join('/')}`;
    if (allDirs[parent] && !allDirs[parent].includes(name)) {
      allDirs[parent].push(name);
    }
  }

  const [cmdRaw, ...rest] = input.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = rest.join(' ');

  switch (cmd) {
    case 'help':
    case 'get-help':
    case 'man':
      return {
        nextCwd: cwd,
        lines: [
          {
            id: makeId('acc', 0),
            kind: 'accent',
            text:
              mode === 'pwsh'
                ? 'Siddhant Dadel PowerShell Help — v6.9'
                : mode === 'cmd'
                  ? 'Siddhant Dadel Windows CMD Help — v6.9'
                  : 'Siddhant Dadel Cyber Console Help — v6.9',
          },
          ...toLines(
            [
              '',
              '  [ SKILLS, EXPERIENCE & DOSSIER ]',
              '  cat skills.txt      Core skills, cloud, security & leadership tags',
              '  cat experience.txt  Roles & impact (30+ team, 20+ projects, 5k+)',
              '  cat training.txt    Corporate & student training tracks',
              '  cat projects.txt    Selected IT, cloud & automation systems',
              '  cat profile.txt     Executive profile snapshot (also: about.txt)',
              '  skills [--json]     View skills text or JSON (also: tags/keywords)',
              '  experience / training / services / projects / education / contact',
              '  whoami / neofetch / uptime / resume / download / hire',
              '',
              '  [ REAL LINUX FILE & SEARCH ]',
              '  ls [-la] / pwd / cd <dir> / tree / find [pattern]',
              '  cat / less / more <file>   Read .txt, .md, .log, .json files',
              '  grep <keyword> [file]      Search skills & experience across files',
              '  head [-n N] / tail [-n N]  Inspect top or bottom lines of a file',
              '  wc [-l] <file>             Count lines, words & characters',
              '  mkdir / touch              Create virtual folders or files',
              '',
              '  [ NETWORK & SECURITY LABS ]',
              '  ping / nmap / tracert / ipconfig / netstat / ps / systeminfo',
              '  apt install <pkg> / npm / pip / winget / packages / remove',
              '',
              '  [ THEME & SHELL ]',
              '  color [0-9|A-F] / color /? / bash / pwsh / cmd / title / clear',
            ],
            'out'
          ),
        ],
      };

    case 'color': {
      const parsed = parseCmdColorCode(arg);
      if (parsed.showHelp) {
        return {
          nextCwd: cwd,
          lines: [
            { id: makeId('col', 0), kind: 'accent', text: 'Sets the terminal foreground and background colors (CMD style).' },
            ...toLines(
              [
                'Usage: color [fg]  OR  color [bg][fg]  OR  color (reset)',
                '',
                '  0 = Black       8 = Gray',
                '  1 = Blue        9 = Light Blue',
                '  2 = Green       A = Light Green',
                '  3 = Aqua        B = Light Aqua',
                '  4 = Red         C = Light Red',
                '  5 = Purple      D = Light Purple',
                '  6 = Yellow      E = Light Yellow',
                '  7 = White       F = Bright White',
                '',
                'Examples:  color 2   ·   color 3   ·   color 0A   ·   color 1F   ·   color',
              ],
              'out'
            ),
          ],
        };
      }
      if (parsed.error || !parsed.theme) {
        return {
          nextCwd: cwd,
          lines: toLines([parsed.error ?? 'Invalid color command.'], 'error'),
        };
      }
      return {
        nextCwd: cwd,
        theme: parsed.theme,
        lines: toLines(
          [`[OK] Terminal theme set to ${parsed.theme.name} [${parsed.theme.code.toUpperCase()}].`],
          'success'
        ),
        toast: { kind: 'info', message: `Terminal theme: ${parsed.theme.name}` },
      };
    }

    case 'install':
    case 'apt':
    case 'apt-get':
    case 'npm':
    case 'pip':
    case 'pip3':
    case 'winget':
    case 'choco':
    case 'pkg':
    case 'remove':
    case 'uninstall': {
      const tokens = rest.map((t) => t.toLowerCase());
      if (
        (cmd === 'apt' || cmd === 'apt-get' || cmd === 'npm' || cmd === 'pip' || cmd === 'pip3' || cmd === 'winget') &&
        (tokens[0] === 'list' || tokens.includes('--installed'))
      ) {
        return {
          nextCwd: cwd,
          lines: installedPackages.length
            ? [
                { id: makeId('pkg', 0), kind: 'accent', text: `Installed packages (${installedPackages.length}):` },
                ...toLines(
                  installedPackages.map((p) => {
                    const meta = PACKAGE_CATALOG[p];
                    return `  ✓ ${p.padEnd(14)} ${(meta?.version ?? '1.4.2').padEnd(8)} ${meta?.summary ?? 'Installed package'}`;
                  }),
                  'out'
                ),
              ]
            : toLines(['No extra packages installed yet. Try: apt install nmap'], 'muted'),
        };
      }

      if (cmd === 'apt' && tokens[0] === 'update') {
        return {
          nextCwd: cwd,
          lines: [],
          streamSteps: [
            { delayMs: 110, kind: 'muted', text: 'Hit:1 https://repo.siddhant.sec/kali rolling InRelease' },
            { delayMs: 140, kind: 'muted', text: 'Get:2 https://repo.siddhant.sec/security main amd64 Packages [184 kB]' },
            { delayMs: 150, kind: 'accent', text: `${makeBar(60)}  Reading package lists...`, replaceKey: 'apt-upd' },
            { delayMs: 150, kind: 'success', text: `${makeBar(100)}  Done · 19 packages available`, replaceKey: 'apt-upd' },
            { delayMs: 80, kind: 'success', text: '[OK] Package index refreshed.' },
          ],
        };
      }

      const isRemove =
        cmd === 'remove' ||
        cmd === 'uninstall' ||
        tokens[0] === 'remove' ||
        tokens[0] === 'uninstall';

      const pkgName =
        cmd === 'install' || cmd === 'remove' || cmd === 'uninstall'
          ? tokens[0]
          : tokens[0] === 'install' || tokens[0] === 'i' || tokens[0] === 'add' || tokens[0] === 'remove' || tokens[0] === 'uninstall'
            ? tokens[1]
            : undefined;

      if (!pkgName) {
        return {
          nextCwd: cwd,
          lines: toLines(
            [
              `Usage: ${cmd === 'install' ? 'install <package>' : `${cmd} install <package>`}`,
              'Available presets: nmap, metasploit, wireshark, burpsuite, sqlmap, hydra, python3, git, docker, cmatrix',
            ],
            'error'
          ),
        };
      }

      if (isRemove) {
        if (!installedPackages.includes(pkgName)) {
          return {
            nextCwd: cwd,
            lines: toLines([`Package '${pkgName}' is not currently installed.`], 'error'),
          };
        }
        return {
          nextCwd: cwd,
          removePackage: pkgName,
          lines: toLines([`[OK] Removed '${pkgName}' from this session.`], 'success'),
          toast: { kind: 'info', message: `Removed package: ${pkgName}` },
        };
      }

      if (installedPackages.includes(pkgName)) {
        return {
          nextCwd: cwd,
          lines: toLines(
            [`${pkgName} is already the newest version (${PACKAGE_CATALOG[pkgName]?.version ?? '1.4.2'}).`],
            'accent'
          ),
        };
      }

      const { meta, steps } = buildInstallStream(cmd, pkgName);
      return {
        nextCwd: cwd,
        installPackage: meta.name,
        lines: [],
        streamSteps: steps,
        toast: { kind: 'success', message: `Installed ${meta.name} v${meta.version}` },
      };
    }

    case 'packages':
      return {
        nextCwd: cwd,
        lines: installedPackages.length
          ? [
              { id: makeId('pkg', 0), kind: 'accent', text: `Session packages (${installedPackages.length}):` },
              ...toLines(
                installedPackages.map((p) => {
                  const meta = PACKAGE_CATALOG[p];
                  return `  ✓ ${p.padEnd(14)} ${(meta?.version ?? '1.4.2').padEnd(8)} ${meta?.summary ?? 'Installed package'}`;
                }),
                'out'
              ),
            ]
          : toLines(
              [
                'No packages installed yet in this session.',
                'Try: apt install nmap   ·   npm install react   ·   pip install pandas',
              ],
              'muted'
            ),
      };

    case 'ping': {
      const host = arg || 'siddhant.sec';
      const rtts = [11, 14, 9, 12];
      return {
        nextCwd: cwd,
        lines: [],
        streamSteps: [
          { delayMs: 90, kind: 'accent', text: `PING ${host} (103.24.42.10) 56(84) bytes of data.` },
          ...rtts.map((ms, idx) => ({
            delayMs: 260,
            kind: 'out' as const,
            text: `64 bytes from ${host} (103.24.42.10): icmp_seq=${idx + 1} ttl=58 time=${ms} ms`,
          })),
          { delayMs: 140, kind: 'muted', text: `--- ${host} ping statistics ---` },
          { delayMs: 60, kind: 'success', text: '4 packets transmitted, 4 received, 0% packet loss, avg rtt 11.5 ms' },
        ],
      };
    }

    case 'nmap': {
      const target = arg || '127.0.0.1';
      return {
        nextCwd: cwd,
        lines: [],
        streamSteps: [
          { delayMs: 100, kind: 'accent', text: `Starting Nmap 7.95 ( https://nmap.org ) — scanning ${target}` },
          { delayMs: 220, kind: 'muted', text: `${makeBar(25)}  SYN stealth probe...`, replaceKey: 'nmap-scan' },
          { delayMs: 240, kind: 'muted', text: `${makeBar(68)}  Detecting service versions...`, replaceKey: 'nmap-scan' },
          { delayMs: 200, kind: 'success', text: `${makeBar(100)}  Scan complete (0.74s)`, replaceKey: 'nmap-scan' },
          { delayMs: 80, kind: 'out', text: 'PORT      STATE     SERVICE       VERSION' },
          { delayMs: 60, kind: 'success', text: '22/tcp    open      ssh           OpenSSH 9.6p1 (hardened)' },
          { delayMs: 60, kind: 'success', text: '80/tcp    open      http          nginx 1.26 (HSTS redirect)' },
          { delayMs: 60, kind: 'success', text: '443/tcp   open      https         TLS 1.3 · Cyber Portfolio' },
          { delayMs: 60, kind: 'muted', text: '3306/tcp  filtered  mysql         firewall-dropped' },
          { delayMs: 60, kind: 'accent', text: 'Nmap done: 1 IP address (1 host up) scanned in 0.74 seconds' },
        ],
      };
    }

    case 'tracert':
    case 'traceroute': {
      const host = arg || 'siddhant.sec';
      return {
        nextCwd: cwd,
        lines: [],
        streamSteps: [
          { delayMs: 90, kind: 'accent', text: `Tracing route to ${host} [103.24.42.10] over a maximum of 5 hops:` },
          { delayMs: 200, kind: 'out', text: '  1     2 ms     2 ms     1 ms  gateway.local [192.168.1.1]' },
          { delayMs: 220, kind: 'out', text: '  2     8 ms     9 ms     8 ms  edge-nashik.isp.in [10.40.0.1]' },
          { delayMs: 220, kind: 'out', text: '  3    11 ms    12 ms    10 ms  core-mumbai.ix.in [172.16.20.4]' },
          { delayMs: 220, kind: 'out', text: '  4    13 ms    12 ms    12 ms  fw-shield.siddhant.sec [103.24.42.1]' },
          { delayMs: 200, kind: 'success', text: `  5    11 ms    11 ms    10 ms  ${host} [103.24.42.10]` },
          { delayMs: 60, kind: 'success', text: 'Trace complete.' },
        ],
      };
    }

    case 'ipconfig':
    case 'ifconfig':
    case 'ip':
      return {
        nextCwd: cwd,
        lines: [
          { id: makeId('ip', 0), kind: 'accent', text: 'Network Configuration — siddhant-cyber' },
          ...toLines(
            [
              '',
              'Ethernet adapter cyber0:',
              '   IPv4 Address. . . . . . . . . . : 192.168.10.42',
              '   Subnet Mask . . . . . . . . . . : 255.255.255.0',
              '   Default Gateway . . . . . . . . : 192.168.10.1',
              '   DNS Servers . . . . . . . . . . : 1.1.1.1, 8.8.8.8',
              '   Status. . . . . . . . . . . . . : Connected (encrypted tunnel)',
            ],
            'out'
          ),
        ],
      };

    case 'netstat':
      return {
        nextCwd: cwd,
        lines: [
          { id: makeId('ns', 0), kind: 'accent', text: 'Active Connections (Simulated Lab Snapshot)' },
          ...toLines(
            [
              'Proto   Local Address          Foreign Address        State',
              'TCP     0.0.0.0:22             0.0.0.0:*              LISTENING (sshd)',
              'TCP     0.0.0.0:80             0.0.0.0:*              LISTENING (nginx)',
              'TCP     0.0.0.0:443            0.0.0.0:*              LISTENING (https)',
              'TCP     127.0.0.1:3000         127.0.0.1:52140        ESTABLISHED (vite)',
            ],
            'out'
          ),
        ],
      };

    case 'systeminfo':
      return {
        nextCwd: cwd,
        lines: [
          { id: makeId('si', 0), kind: 'accent', text: 'System Profile — siddhant-cyber' },
          ...toLines(
            [
              'Host Name         : SIDDHANT-CYBER',
              'OS Name           : Siddhant Cyber OS (Hardened)',
              'OS Version        : 6.9.2026 Build 2600',
              'Location          : Nashik, Maharashtra, India',
              'Organization      : TechnoKraft Services LLP',
              'Installed Pkgs    : ' + installedPackages.length,
              'Shell Mode        : ' + mode.toUpperCase(),
            ],
            'out'
          ),
        ],
      };

    case 'tasklist':
    case 'ps':
    case 'top':
    case 'htop':
      return {
        nextCwd: cwd,
        lines: [
          { id: makeId('ps', 0), kind: 'accent', text: 'PID     CPU%    MEM%    COMMAND' },
          ...toLines(
            [
              '101     0.4     1.2     /usr/sbin/sshd -D',
              '214     1.1     2.8     nginx: worker process',
              '420     3.6     4.9     node cyber-portfolio-v6.9',
              '512     0.8     1.4     matrix-rain-engine',
              '642     0.2     0.7     siddhant-console --interactive',
            ],
            'out'
          ),
        ],
      };

    case 'matrix':
    case 'cmatrix':
      return {
        nextCwd: cwd,
        lines: [],
        streamSteps: buildMatrixFrames(),
      };

    case 'ver':
      return {
        nextCwd: cwd,
        lines: toLines(['Siddhant Cyber OS [Version 6.9.2026]'], 'accent'),
      };

    case 'hostname':
      return {
        nextCwd: cwd,
        lines: toLines(['siddhant-cyber'], 'out'),
      };

    case 'title':
      if (!arg) {
        return {
          nextCwd: cwd,
          lines: toLines(['Usage: title <window title>'], 'error'),
        };
      }
      return {
        nextCwd: cwd,
        windowTitle: arg,
        lines: toLines([`[OK] Window title updated to "${arg}".`], 'success'),
      };

    case 'mkdir': {
      if (!arg) {
        return { nextCwd: cwd, lines: toLines(['mkdir: missing folder name'], 'error') };
      }
      const nextDir = resolvePath(cwd, arg);
      return {
        nextCwd: cwd,
        addDir: nextDir,
        lines: toLines([`[OK] Created directory '${arg}'.`], 'success'),
      };
    }

    case 'touch': {
      if (!arg) {
        return { nextCwd: cwd, lines: toLines(['touch: missing file name'], 'error') };
      }
      const nextFile = resolvePath(cwd, arg);
      return {
        nextCwd: cwd,
        addFile: { path: nextFile, content: [`# Created in session on ${new Date().toLocaleDateString()}`] },
        lines: toLines([`[OK] Created file '${arg}'.`], 'success'),
      };
    }

    case 'clear':
    case 'cls':
      return { lines: [], nextCwd: cwd, clear: true };

    case 'exit':
    case 'quit':
      return {
        lines: toLines(['logout'], 'muted'),
        nextCwd: cwd,
        action: 'close',
      };

    case 'pwsh':
    case 'powershell':
      return {
        nextCwd: cwd,
        action: 'switch-pwsh',
        lines: toLines(
          ['PowerShell 7.4 · Profile loaded [siddhant-cyber v6.9]'],
          'accent'
        ),
      };

    case 'cmd':
      return {
        nextCwd: cwd,
        action: 'switch-cmd',
        lines: toLines(
          ['Siddhant Cyber CMD [Version 6.9.2026] — try: color 2, color 0A, ping, dir'],
          'accent'
        ),
      };

    case 'bash':
    case 'sh':
      return {
        nextCwd: cwd,
        action: 'switch-bash',
        lines: toLines(
          ['GNU bash, version 5.2 · siddhant@cyber v6.9'],
          'accent'
        ),
      };

    case 'pwd':
      return {
        lines: toLines(
          [
            mode === 'pwsh' || mode === 'cmd'
              ? `C:\\Users\\Siddhant${
                  cwd === VIRTUAL_HOME
                    ? ''
                    : `\\${cwd.slice(VIRTUAL_HOME.length + 1).replace(/\//g, '\\')}`
                }`
              : cwd,
          ],
          'out'
        ),
        nextCwd: cwd,
      };

    case 'whoami':
      return {
        nextCwd: cwd,
        lines: [
          {
            id: makeId('acc', 0),
            kind: 'accent',
            text: 'siddhant_dadel — Ethical Hacker & Security Expert',
          },
          ...toLines(
            [
              'Director @ TechnoKraft Services LLP · Technology Trainer',
              'Nashik, Maharashtra, India · 7+ yrs · 30+ team · 5,000+ trained',
            ],
            'out'
          ),
        ],
      };

    case 'neofetch':
      return {
        nextCwd: cwd,
        lines: [
          { id: makeId('nf', 0), kind: 'accent', text: 'siddhant@cyber  ─────────────────────────────' },
          ...toLines(
            [
              '  >_   OS       : siddhant-cyber 6.9.0-sec',
              '  ##   Host     : Nashik, Maharashtra, IN',
              '  []   Role     : Ethical Hacker & Security Expert',
              '  {}   Org      : TechnoKraft Services LLP (Director)',
              '  ++   Exp      : 7+ years (June 2019 – Present)',
              '  **   Scale    : 30+ team · 20+ projects · 5,000+ trained',
              '  //   Stack    : AWS · Azure · Linux · Python · Power BI',
              '  @@   Contact  : siddhantdadel10@gmail.com',
            ],
            'out'
          ),
        ],
      };

    case 'ls':
    case 'dir': {
      const targetDir =
        arg && !arg.startsWith('-') ? resolvePath(cwd, arg) : cwd;
      const entries = allDirs[targetDir];
      if (!entries) {
        return {
          nextCwd: cwd,
          lines: toLines(
            [
              mode === 'pwsh'
                ? `dir : Cannot find path '${arg}' because it does not exist.`
                : mode === 'cmd'
                  ? `File Not Found: ${arg}`
                  : `ls: cannot access '${arg}': No such file or directory`,
            ],
            'error'
          ),
          toast: { kind: 'error', message: `Directory not found: ${arg}` },
        };
      }
      if (arg.includes('-l') || arg.includes('-a') || cmd === 'dir') {
        const stamp = new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
        });
        return {
          nextCwd: cwd,
          lines: toLines(
            [
              mode === 'pwsh' || mode === 'cmd'
                ? `Directory of C:\\Users\\Siddhant${
                    targetDir === VIRTUAL_HOME
                      ? ''
                      : `\\${targetDir.slice(VIRTUAL_HOME.length + 1).replace(/\//g, '\\')}`
                  }`
                : `total ${entries.length * 4}`,
              ...entries.map((entry) => {
                const isDir = entry.endsWith('/');
                const perms = isDir ? 'drwxr-xr-x' : '-rw-r--r--';
                const size = isDir ? '4096' : entry.endsWith('.pdf') ? '184K' : '1280';
                return `${perms}  siddhant staff  ${size.padStart(4)}  ${stamp}  ${entry}`;
              }),
            ],
            'out'
          ),
        };
      }
      return {
        nextCwd: cwd,
        lines: toLines([entries.join('   ')], 'accent'),
      };
    }

    case 'cd': {
      const dest = resolvePath(cwd, arg || '~');
      if (!allDirs[dest]) {
        return {
          nextCwd: cwd,
          lines: toLines(
            [
              mode === 'pwsh'
                ? `cd : Cannot find path '${arg}' because it does not exist.`
                : mode === 'cmd'
                  ? `The system cannot find the path specified: ${arg}`
                  : `bash: cd: ${arg}: No such directory`,
            ],
            'error'
          ),
        };
      }
      return { nextCwd: dest, lines: [] };
    }

    case 'cat':
    case 'type':
    case 'less':
    case 'more': {
      if (!arg) {
        return {
          nextCwd: cwd,
          lines: toLines(
            [`${cmd}: missing file operand (try: ${cmd} skills.txt or ${cmd} experience.txt)`],
            'error'
          ),
        };
      }
      const path = resolvePath(cwd, arg);
      if (path === `${VIRTUAL_HOME}/resume.pdf`) {
        return {
          nextCwd: cwd,
          action: 'open-resume',
          lines: toLines(
            ['[OK] Opening Siddhant_Dadel_Resume.pdf in interactive viewer...'],
            'success'
          ),
          toast: { kind: 'success', message: 'Opened Siddhant Dadel résumé viewer.' },
        };
      }
      const content = allFiles[path];
      if (!content) {
        if (allDirs[path]) {
          return {
            nextCwd: cwd,
            lines: toLines([`${cmd}: ${arg}: Is a directory`], 'error'),
          };
        }
        return {
          nextCwd: cwd,
          lines: toLines([`${cmd}: ${arg}: No such file or directory`], 'error'),
        };
      }
      return { nextCwd: cwd, lines: toLines(content, 'out') };
    }

    case 'grep': {
      const cleaned = rest.filter((tok) => tok !== '-i' && tok !== '-n' && tok !== '-r');
      const pattern = cleaned[0]?.replace(/^["']|["']$/g, '');
      const targetArg = cleaned[1];
      if (!pattern) {
        return {
          nextCwd: cwd,
          lines: toLines(['Usage: grep [-i] <keyword> [file]   (e.g. grep aws skills.txt)'], 'error'),
        };
      }
      const needle = pattern.toLowerCase();
      const targets: string[] = [];
      if (targetArg) {
        const resolved = resolvePath(cwd, targetArg);
        if (!allFiles[resolved]) {
          return {
            nextCwd: cwd,
            lines: toLines([`grep: ${targetArg}: No such file`], 'error'),
          };
        }
        targets.push(resolved);
      } else {
        targets.push(...Object.keys(allFiles));
      }

      const hits: string[] = [];
      for (const filePath of targets) {
        const fileLines = allFiles[filePath];
        const rel = filePath.startsWith(`${VIRTUAL_HOME}/`)
          ? filePath.slice(VIRTUAL_HOME.length + 1)
          : filePath;
        fileLines.forEach((line, idx) => {
          if (line.toLowerCase().includes(needle)) {
            hits.push(`${rel}:${idx + 1}: ${line.trim()}`);
          }
        });
      }

      if (!hits.length) {
        return {
          nextCwd: cwd,
          lines: toLines([`No matches found for '${pattern}'. Try: grep linux, grep aws, grep python`], 'muted'),
        };
      }
      return {
        nextCwd: cwd,
        lines: [
          { id: makeId('grp', 0), kind: 'accent', text: `[grep] ${hits.length} match${hits.length > 1 ? 'es' : ''} for "${pattern}":` },
          ...toLines(hits, 'out'),
        ],
      };
    }

    case 'head':
    case 'tail': {
      let count = 10;
      let fileArg: string | undefined;
      for (let i = 0; i < rest.length; i++) {
        const tok = rest[i];
        if (tok === '-n' && rest[i + 1]) {
          const parsed = parseInt(rest[i + 1], 10);
          if (Number.isFinite(parsed) && parsed > 0) count = Math.min(parsed, 50);
          i += 1;
        } else if (/^-\d+$/.test(tok)) {
          count = Math.min(Math.max(1, parseInt(tok.slice(1), 10)), 50);
        } else if (!fileArg) {
          fileArg = tok;
        }
      }
      if (!fileArg) {
        return {
          nextCwd: cwd,
          lines: toLines([`Usage: ${cmd} [-n N] <file>   (e.g. ${cmd} -n 5 skills.txt)`], 'error'),
        };
      }
      const path = resolvePath(cwd, fileArg);
      const content = allFiles[path];
      if (!content) {
        return {
          nextCwd: cwd,
          lines: toLines([`${cmd}: cannot open '${fileArg}': No such file`], 'error'),
        };
      }
      const slice = cmd === 'head' ? content.slice(0, count) : content.slice(-count);
      return { nextCwd: cwd, lines: toLines(slice, 'out') };
    }

    case 'wc': {
      const onlyLines = rest.includes('-l');
      const fileArg = rest.find((t) => !t.startsWith('-'));
      if (!fileArg) {
        return {
          nextCwd: cwd,
          lines: toLines(['Usage: wc [-l] <file>   (e.g. wc -l experience.txt)'], 'error'),
        };
      }
      const path = resolvePath(cwd, fileArg);
      const content = allFiles[path];
      if (!content) {
        return {
          nextCwd: cwd,
          lines: toLines([`wc: ${fileArg}: No such file`], 'error'),
        };
      }
      const joined = content.join('\n');
      const words = joined.trim() ? joined.trim().split(/\s+/).length : 0;
      const bytes = joined.length;
      return {
        nextCwd: cwd,
        lines: toLines(
          [
            onlyLines
              ? `${content.length} ${fileArg}`
              : `  ${content.length}  ${words}  ${bytes} ${fileArg}`,
          ],
          'accent'
        ),
      };
    }

    case 'find': {
      const rawPat = rest.find((t) => t !== '.' && !t.startsWith('-')) ?? '';
      const cleanPat = rawPat.replace(/\*/g, '').replace(/^["']|["']$/g, '').toLowerCase();
      const allPaths = [
        ...Object.keys(allFiles),
        `${VIRTUAL_HOME}/resume.pdf`,
      ];
      const matches = allPaths
        .map((p) => `./${p.slice(VIRTUAL_HOME.length + 1)}`)
        .filter((p) => !cleanPat || p.toLowerCase().includes(cleanPat))
        .sort();
      return {
        nextCwd: cwd,
        lines: matches.length
          ? toLines(matches, 'accent')
          : toLines([`find: no files matching '${rawPat}'`], 'muted'),
      };
    }

    case 'tree': {
      const rootEntries = allDirs[VIRTUAL_HOME] ?? [];
      const treeLines: string[] = ['.'];
      rootEntries.forEach((entry, idx) => {
        const isLast = idx === rootEntries.length - 1;
        const prefix = isLast ? '└── ' : '├── ';
        treeLines.push(`${prefix}${entry}`);
        if (entry.endsWith('/')) {
          const subDir = `${VIRTUAL_HOME}/${entry.slice(0, -1)}`;
          const subEntries = allDirs[subDir] ?? [];
          subEntries.forEach((sub, sIdx) => {
            const subLast = sIdx === subEntries.length - 1;
            const indent = isLast ? '    ' : '│   ';
            treeLines.push(`${indent}${subLast ? '└── ' : '├── '}${sub}`);
          });
        }
      });
      return { nextCwd: cwd, lines: toLines(treeLines, 'out') };
    }

    case 'skills':
      return {
        nextCwd: cwd,
        lines: toLines(
          arg.includes('--json')
            ? BASE_VIRTUAL_FILES['/home/siddhant/skills.json']
            : BASE_VIRTUAL_FILES['/home/siddhant/skills.txt'],
          'out'
        ),
      };

    case 'tags':
    case 'keywords':
      return {
        nextCwd: cwd,
        lines: [
          { id: makeId('tag', 0), kind: 'accent', text: 'CORE SKILL & EXPERIENCE TAGS' },
          ...toLines(
            [
              '[security]    #cybersecurity #hardening #networking #ethical-hacking',
              '[cloud]       #aws #azure #linux-servers #windows-servers #deployment',
              '[analytics]   #python #sql #power-bi #pandas #matplotlib #excel',
              '[automation]  #crm #attendance-sys #fee-tracking #ai-whatsapp',
              '[leadership]  #director #30-team #20-projects #5000-trained #training',
            ],
            'out'
          ),
        ],
      };

    case 'training':
      return {
        nextCwd: cwd,
        lines: toLines(BASE_VIRTUAL_FILES['/home/siddhant/training.txt'], 'out'),
      };

    case 'services':
      return {
        nextCwd: cwd,
        lines: toLines(
          [
            '01. Cybersecurity & Hardening     — Linux/Windows & network defense',
            '02. Cloud & Server Infrastructure — AWS, Azure, deployment & uptime',
            '03. Data Analytics & BI           — Power BI, SQL, Python, Pandas',
            '04. Business Operations Systems   — CRM, portals & AI WhatsApp flows',
            '05. IT Project Delivery           — 20+ end-to-end projects led',
            '06. Technical & Corp Training     — 5,000+ students upskilled',
          ],
          'out'
        ),
      };

    case 'projects':
      return {
        nextCwd: cwd,
        lines: toLines(BASE_VIRTUAL_FILES['/home/siddhant/projects.txt'], 'out'),
      };

    case 'experience':
      return {
        nextCwd: cwd,
        lines: toLines(BASE_VIRTUAL_FILES['/home/siddhant/experience.txt'], 'out'),
      };

    case 'education':
      return {
        nextCwd: cwd,
        lines: toLines(BASE_VIRTUAL_FILES['/home/siddhant/education.txt'], 'out'),
      };

    case 'contact':
    case 'social':
      return {
        nextCwd: cwd,
        lines: toLines(BASE_VIRTUAL_FILES['/home/siddhant/contact.vcf'], 'accent'),
      };

    case 'email':
      return {
        nextCwd: cwd,
        lines: toLines(['siddhantdadel10@gmail.com'], 'accent'),
      };

    case 'phone':
      return {
        nextCwd: cwd,
        lines: toLines(['+91 8459510159'], 'accent'),
      };

    case 'linkedin':
      return {
        nextCwd: cwd,
        lines: toLines(['https://www.linkedin.com/in/siddhantdadel'], 'accent'),
      };

    case 'resume':
    case 'open': {
      if (cmd === 'open' && arg && !arg.toLowerCase().includes('resume')) {
        return {
          nextCwd: cwd,
          lines: toLines([`open: unsupported target '${arg}'. Try: open resume.pdf`], 'error'),
        };
      }
      return {
        nextCwd: cwd,
        action: 'open-resume',
        lines: toLines(['[OK] Launching Cyber Résumé viewer modal...'], 'success'),
        toast: { kind: 'success', message: 'Opened Siddhant Dadel résumé viewer.' },
      };
    }

    case 'download':
      return {
        nextCwd: cwd,
        action: 'download-resume',
        lines: toLines(['[OK] Downloading Siddhant_Dadel_Resume.pdf...'], 'success'),
        toast: { kind: 'success', message: 'Downloading original PDF résumé.' },
      };

    case 'hire':
      return {
        nextCwd: cwd,
        action: 'goto-contact',
        lines: toLines(['[OK] Routing to contact brief page...'], 'success'),
      };

    case 'uptime':
      return {
        nextCwd: cwd,
        lines: toLines(
          ['up since June 2019 (7+ yrs) · 30+ team · 20+ projects · 5,000+ trained'],
          'success'
        ),
      };

    case 'version':
    case '--version':
      return {
        nextCwd: cwd,
        lines: toLines(['siddhant-shell v6.9 — Cyber Résumé Interactive CLI'], 'accent'),
      };

    case 'uname':
      return {
        nextCwd: cwd,
        lines: toLines(
          [
            arg.includes('-a')
              ? 'Linux siddhant-cyber 6.9.0-sec SMP x86_64 GNU/Linux'
              : 'Linux',
          ],
          'out'
        ),
      };

    case 'date':
      return {
        nextCwd: cwd,
        lines: toLines([new Date().toString()], 'out'),
      };

    case 'time':
      return {
        nextCwd: cwd,
        lines: toLines([new Date().toLocaleTimeString()], 'out'),
      };

    case 'history':
      return {
        nextCwd: cwd,
        lines: toLines(
          history.length
            ? history.map((h, idx) => `  ${String(idx + 1).padStart(2, ' ')}  ${h}`)
            : ['(no commands yet)'],
          'muted'
        ),
      };

    case 'echo':
      return { nextCwd: cwd, lines: toLines([arg], 'out') };

    case 'sudo': {
      // Allow realistic `sudo apt install ...` or `sudo nmap ...`!
      if (rest.length > 0) {
        const subCmd = rest[0].toLowerCase();
        if (
          subCmd === 'apt' ||
          subCmd === 'apt-get' ||
          subCmd === 'nmap' ||
          subCmd === 'pip' ||
          subCmd === 'npm' ||
          subCmd === 'install'
        ) {
          return executeTerminalCommand(rest.join(' '), cwd, history, mode, context);
        }
      }
      return {
        nextCwd: cwd,
        lines: toLines(
          [
            '[sudo] password for guest: ',
            'PERMISSION DENIED — guest is not in the sudoers file.',
            'Need root access? Reach siddhantdadel10@gmail.com',
          ],
          'error'
        ),
        toast: {
          kind: 'error',
          message: 'Permission denied — guest cannot run sudo.',
        },
      };
    }

    default:
      return {
        nextCwd: cwd,
        lines: toLines(
          [
            mode === 'pwsh'
              ? `${cmdRaw} : The term '${cmdRaw}' is not recognized — type 'help' for commands.`
              : mode === 'cmd'
                ? `'${cmdRaw}' is not recognized as an internal or external command — type 'help'.`
                : `bash: ${cmdRaw}: command not found — type 'help' for available commands.`,
          ],
          'error'
        ),
      };
  }
}
