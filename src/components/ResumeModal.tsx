import {
  Download,
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ARSENAL_GROUPS, EXPERIENCE_TIMELINE, PROFILE } from '../data/siteData';
import { buildResumeDossierText } from '../utils/csumeLogic';

export function ResumeModal({
  open,
  onClose,
  onNotify,
}: {
  open: boolean;
  onClose: () => void;
  onNotify: (kind: 'success' | 'error' | 'info', message: string) => void;
}) {
  const [tab, setTab] = useState<'formatted' | 'pdf'>('formatted');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const content = buildResumeDossierText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Siddhant_Dadel_Cyber_Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify('success', 'Downloaded Siddhant_Dadel_Cyber_Resume.txt');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Siddhant Dadel Résumé Viewer"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="csume-stdout-in flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#c4f82a]/30 bg-[#050805] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
      >
        {/* Header bar */}
        <div className="flex flex-col gap-3 border-b border-white/[0.08] bg-[#090d09] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#c4f82a]/35 bg-[#c4f82a]/10 text-[#c4f82a]">
                <FileText className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-[14.5px] font-semibold leading-tight text-white sm:text-[15px]">
                  {PROFILE.fullName} — Résumé
                </p>
                <p className="truncate csume-terminal-font text-[10px] tracking-[0.12em] text-[#8b95a5] sm:tracking-[0.14em]">
                  {PROFILE.kickerTop} · {PROFILE.kickerSub}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close résumé viewer"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 text-[#8b95a5] transition-colors hover:border-white/30 hover:text-white sm:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumePdfFilename}
              onClick={() => onNotify('success', 'Downloading original PDF résumé.')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#c4f82a] px-4 py-1.5 font-display text-[12px] font-semibold text-black csume-lime-glow transition-shadow duration-150 sm:flex-none"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[11px] text-white transition-colors hover:border-[#c4f82a]/60 hover:text-[#c4f82a]"
            >
              <span>.TXT</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close résumé viewer"
              className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 text-[#8b95a5] transition-colors hover:border-white/30 hover:text-white sm:inline-flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* View switcher tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#070a07] px-3.5 py-2 sm:px-5">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setTab('formatted')}
              className={`shrink-0 whitespace-nowrap cursor-pointer rounded-lg px-2.5 py-1.5 csume-terminal-font text-[10.5px] tracking-[0.04em] transition-colors sm:px-3.5 sm:text-[11px] sm:tracking-[0.06em] ${
                tab === 'formatted'
                  ? 'border border-[#c4f82a]/40 bg-[#c4f82a]/10 text-[#c4f82a]'
                  : 'border border-transparent text-[#8b95a5] hover:text-white'
              }`}
            >
              Formatted<span className="hidden sm:inline"> View</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('pdf')}
              className={`shrink-0 whitespace-nowrap cursor-pointer rounded-lg px-2.5 py-1.5 csume-terminal-font text-[10.5px] tracking-[0.04em] transition-colors sm:px-3.5 sm:text-[11px] sm:tracking-[0.06em] ${
                tab === 'pdf'
                  ? 'border border-[#c4f82a]/40 bg-[#c4f82a]/10 text-[#c4f82a]'
                  : 'border border-transparent text-[#8b95a5] hover:text-white'
              }`}
            >
              Original PDF
            </button>
          </div>

          <a
            href={PROFILE.resumePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1.5 py-1 csume-terminal-font text-[10.5px] text-[#8b95a5] transition-colors hover:text-[#00e5ff] sm:gap-1.5 sm:text-[11px]"
          >
            <span>Open<span className="hidden sm:inline"> PDF</span></span>
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>
        </div>

        {/* Modal body */}
        <div className="flex-1 overflow-y-auto">
          {tab === 'pdf' ? (
            <iframe
              src={PROFILE.resumePdfUrl}
              title="Siddhant Dadel Original PDF Résumé"
              className="h-full w-full bg-[#111]"
            />
          ) : (
            <div className="space-y-8 p-6 sm:p-8">
              {/* Top identity block */}
              <div className="border-b border-white/10 pb-6">
                <h3 className="font-display text-[30px] font-bold tracking-[-0.03em] text-white sm:text-[36px]">
                  SIDDHANT <span className="text-[#c4f82a]">DADEL</span>
                </h3>
                <p className="mt-1.5 csume-terminal-font text-[12px] tracking-[0.12em] text-[#c4f82a]">
                  ETHICAL HACKER · SECURITY EXPERT · DIRECTOR @ TECHNOKRAFT
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-[#9aa4b2]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#10b981]" />
                    {PROFILE.locationFull}
                  </span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex break-all items-center gap-1.5 transition-colors hover:text-[#c4f82a] sm:break-normal"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#10b981]" />
                    {PROFILE.email}
                  </a>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[#c4f82a]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#10b981]" />
                    {PROFILE.phone}
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex break-all items-center gap-1.5 transition-colors hover:text-[#00e5ff] sm:break-normal"
                  >
                    <Linkedin className="h-3.5 w-3.5 shrink-0 text-[#00e5ff]" />
                    {PROFILE.linkedinLabel}
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <p className="csume-terminal-font text-[11px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                  // PROFESSIONAL SUMMARY
                </p>
                <p className="mt-3 max-w-3xl font-body text-[14.5px] leading-[1.7] text-[#c9d1d9]">
                  IT and business management professional with 7+ years of experience
                  spanning cybersecurity, business analysis, project delivery, business
                  operations, technical training, and cloud/server infrastructure.
                  Experienced in building and managing IT services and training
                  operations, leading cross-functional teams of 30+, delivering 20+
                  projects, and training 5,000+ students across analytics, cloud
                  computing, server administration, networking, and cybersecurity.
                </p>
              </div>

              {/* Highlights strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { val: '7+', lbl: 'Years Experience', color: 'text-[#c4f82a]' },
                  { val: '30+', lbl: 'Team Members', color: 'text-white' },
                  { val: '20+', lbl: 'Projects Led', color: 'text-[#00e5ff]' },
                  { val: '5,000+', lbl: 'Students Trained', color: 'text-[#10b981]' },
                ].map((stat) => (
                  <div
                    key={stat.lbl}
                    className="rounded-xl border border-white/[0.08] bg-[#080c08] px-4 py-3.5"
                  >
                    <p className={`font-display text-[24px] font-bold ${stat.color}`}>
                      {stat.val}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#8b95a5]">{stat.lbl}</p>
                  </div>
                ))}
              </div>

              {/* Experience & Education */}
              <div>
                <p className="csume-terminal-font text-[11px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                  // EXPERIENCE &amp; EDUCATION
                </p>
                <div className="mt-4 space-y-4">
                  {EXPERIENCE_TIMELINE.map((item) => (
                    <div
                      key={`${item.role}-${item.org}`}
                      className="rounded-xl border border-white/[0.08] bg-[#080c08] p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h4 className="font-display text-[18px] font-semibold text-white">
                            {item.role}
                          </h4>
                          <p className="text-[13px] text-[#00e5ff]">
                            {item.org} · {item.location}
                          </p>
                        </div>
                        <span className="csume-terminal-font text-[11px] text-[#c4f82a]">
                          {item.period}
                        </span>
                      </div>
                      <ul className="mt-3 space-y-1.5 text-[13.5px] leading-relaxed text-[#9aa4b2]">
                        {item.highlights.map((pt) => (
                          <li key={pt} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4f82a]/70" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <p className="csume-terminal-font text-[11px] font-semibold tracking-[0.16em] text-[#c4f82a]">
                  // CORE COMPETENCIES &amp; TECHNICAL SKILLS
                </p>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {ARSENAL_GROUPS.slice(0, 3).map((grp) => (
                    <div
                      key={grp.category}
                      className="rounded-xl border border-white/[0.08] bg-[#080c08] p-4"
                    >
                      <p className="csume-terminal-font text-[10px] font-semibold tracking-[0.14em] text-[#8b95a5]">
                        {grp.category}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {grp.items.map((item) => (
                          <span
                            key={item.name}
                            className="rounded border border-white/10 bg-black/60 px-2 py-1 csume-terminal-font text-[11px] text-[#d4dae2]"
                          >
                            {item.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
