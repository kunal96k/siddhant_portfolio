import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Mail,
  Star,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BLOG_POSTS,
  type BlogCategory,
  type BlogPost,
  CORPORATE_TRAINING_PARTNERS,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
  REVIEWS,
  type ReviewItem,
  type ReviewTrack,
} from '../data/communityData';
import { PageHeaderBanner } from './PageHeaderBanner';
import { Reveal } from './Reveal';

const REVIEW_FILTERS: ReviewTrack[] = ['All', 'Red Hat', 'CCNA', 'AWS', 'Cyber Security'];
const BLOG_FILTERS: BlogCategory[] = [
  'All',
  'Cybersecurity',
  'Cloud & Linux',
  'Analytics',
  'Automation',
];
const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Workshops',
  'Security Labs',
  'Infrastructure',
  'Systems',
];

function RatingStars({ count }: { count: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-[#c4f82a]"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-current" />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shared Interactive Modals (Article Reader + Fullscreen Gallery Lightbox)  */
/* -------------------------------------------------------------------------- */

export function ArticleReaderModal({
  post,
  onClose,
}: {
  post: BlogPost | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!post) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#070a07] shadow-[0_32px_90px_rgba(0,0,0,0.92)]"
      >
        <div className="relative h-56 w-full shrink-0 overflow-hidden bg-[#0c100c] sm:h-64">
          <img
            src={post.image}
            alt={post.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070a07] via-[#070a07]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article"
            className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-[#c4f82a] hover:text-[#c4f82a]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-8 pt-2 sm:px-9">
          <p className="font-mono text-[12px] tracking-[0.04em] text-[#9aa4b2]">
            <span className="text-[#c4f82a]">{post.category}</span>
            <span aria-hidden="true"> · </span>
            <span>{post.date}</span>
            <span aria-hidden="true"> · </span>
            <span>{post.readTime}</span>
          </p>

          <h2 className="mt-3 font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-white sm:text-[32px]">
            {post.title}
          </h2>

          <div className="mt-6 space-y-4 font-body text-[15.5px] leading-[1.72] text-[#c5cdd6]">
            {post.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h3 className="font-display text-[15px] font-semibold text-white">
              Key Takeaways
            </h3>
            <ul className="mt-3 space-y-2 font-body text-[14.5px] leading-[1.6] text-[#9aa4b2]">
              {post.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c4f82a]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {post.snippetCode && (
            <div className="mt-7 rounded-xl border border-white/[0.08] bg-black p-4">
              {post.snippetLabel && (
                <p className="mb-2 font-mono text-[11px] text-[#8b95a5]">
                  {post.snippetLabel}
                </p>
              )}
              <pre className="overflow-x-auto font-mono text-[12.5px] leading-relaxed text-[#c4f82a]">
                <code>{post.snippetCode}</code>
              </pre>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <p className="font-body text-[13.5px] text-[#8b95a5]">
              Want to apply this with your team or cohort?
            </p>
            <a
              href="#/contact"
              onClick={onClose}
              className="inline-flex h-[42px] items-center gap-2 rounded-full bg-[#c4f82a] px-5 font-display text-[13px] font-semibold text-black transition-opacity hover:opacity-90"
            >
              <span>Discuss a Session</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

export function GalleryLightboxModal({
  items,
  activeIndex,
  onSelect,
  onClose,
}: {
  items: GalleryItem[];
  activeIndex: number | null;
  onSelect: (nextIdx: number) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, items.length, onClose, onSelect]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-[112] flex items-center justify-center bg-black/94 p-4 backdrop-blur-sm sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060806]"
      >
        <div className="relative flex max-h-[70vh] min-h-[280px] items-center justify-center bg-black">
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-full object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-[#c4f82a] hover:text-[#c4f82a]"
          >
            <X className="h-4 w-4" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelect((activeIndex - 1 + items.length) % items.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-[#c4f82a] hover:text-[#c4f82a]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelect((activeIndex + 1) % items.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-[#c4f82a] hover:text-[#c4f82a]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] px-6 py-5 sm:flex-row sm:items-end sm:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] text-[#9aa4b2]">
              <span className="text-[#c4f82a]">{item.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{item.location}</span>
              <span aria-hidden="true"> · </span>
              <span>{item.date}</span>
            </p>
            <h3 className="mt-1.5 font-display text-[20px] font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-1.5 font-body text-[14px] leading-relaxed text-[#9aa4b2]">
              {item.caption}
            </p>
          </div>
          <p className="shrink-0 font-mono text-[12px] tabular-nums text-[#6b7280]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                        Landing Page Preview Sections                       */
/* -------------------------------------------------------------------------- */

export function TestimonialReaderModal({
  review,
  onClose,
}: {
  review: ReviewItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!review) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [review, onClose]);

  if (!review) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Testimonial from ${review.name}`}
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#070a07] shadow-[0_32px_90px_rgba(0,0,0,0.92)] md:flex-row"
      >
        <div className="relative h-72 w-full shrink-0 overflow-hidden bg-[#0c100c] md:h-auto md:w-[330px]">
          <img
            src={review.image}
            alt={review.imageAlt}
            referrerPolicy="no-referrer"
            style={{ objectPosition: review.imagePosition }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070a07]/85 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#070a07]/40" />
        </div>

        <div className="relative flex flex-1 flex-col overflow-y-auto p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close testimonial"
            className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:border-[#c4f82a] hover:text-[#c4f82a]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="pr-10">
            <RatingStars count={review.rating} />
            <h3 className="mt-3 font-display text-[22px] font-semibold tracking-[-0.025em] text-white">
              {review.name}
            </h3>
            <p className="mt-1 font-body text-[14px] text-[#9aa4b2]">
              {review.role} · {review.org}
            </p>
            <p className="mt-1 font-mono text-[11.5px] text-[#00e5ff]">
              {review.trackLabel} · {review.highlight}
            </p>
          </div>

          <blockquote className="mt-6 border-t border-white/[0.08] pt-5 font-body text-[15px] leading-[1.72] text-[#d1d7de]">
            “{review.quote}”
          </blockquote>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({
  rev,
  onReadMore,
  wide = false,
}: {
  rev: ReviewItem;
  onReadMore: (item: ReviewItem) => void;
  wide?: boolean;
}) {
  return (
    <figure
      className={`flex h-full justify-between rounded-2xl border border-white/[0.08] bg-[#060806] p-7 transition-colors duration-200 hover:border-[#c4f82a]/35 ${
        wide ? 'flex-col gap-6 md:flex-row md:items-center md:gap-10' : 'flex-col'
      }`}
    >
      <div className={wide ? 'flex-1' : ''}>
        <div className="flex items-center justify-between gap-3">
          <RatingStars count={rev.rating} />
          <span className="font-mono text-[11px] text-[#8b95a5]">{rev.trackLabel}</span>
        </div>
        <blockquote
          className={`mt-5 font-body text-[14.5px] leading-[1.68] text-[#c5cdd6] ${
            wide ? 'line-clamp-4' : 'line-clamp-5'
          }`}
        >
          “{rev.quote}”
        </blockquote>
        <button
          type="button"
          onClick={() => onReadMore(rev)}
          className="mt-3 inline-flex cursor-pointer items-center gap-1.5 font-display text-[13px] font-semibold text-[#c4f82a] transition-opacity hover:opacity-80"
        >
          <span>Read full story</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <figcaption
        className={`flex items-center gap-3.5 ${
          wide
            ? 'shrink-0 border-t border-white/[0.08] pt-5 md:w-72 md:border-l md:border-t-0 md:pl-8 md:pt-0'
            : 'mt-6 border-t border-white/[0.08] pt-5'
        }`}
      >
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#101410] ring-1 ring-white/15">
          <img
            src={rev.image}
            alt={rev.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            style={{
              objectPosition: rev.imagePosition,
              transform: rev.avatarScale ? `scale(${rev.avatarScale})` : undefined,
              transformOrigin: rev.avatarScale ? rev.imagePosition : undefined,
            }}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-[15px] font-semibold text-white">
            {rev.name}
          </p>
          <p className="mt-0.5 truncate font-body text-[12.5px] text-[#8b95a5]">
            {rev.role} · {rev.org}
          </p>
          <p className="mt-0.5 truncate font-mono text-[11px] text-[#00e5ff]">
            {rev.highlight}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export function ReviewsPreviewSection() {
  const [activeReview, setActiveReview] = useState<ReviewItem | null>(null);
  const featured = REVIEWS.filter((r) => r.featured).slice(0, 3);

  return (
    <section
      id="reviews"
      className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-white/[0.06] px-6 py-20 lg:px-14 lg:py-24"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#c4f82a]">
              Alumni Testimonials &amp; Placements
            </p>
            <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[42px] [text-wrap:balance]">
              Real placed learners across Linux, networking, and cloud.
            </h2>
          </div>
          <a
            href="#/reviews"
            className="group inline-flex shrink-0 items-center gap-2 font-display text-[14px] font-semibold text-white transition-colors hover:text-[#c4f82a]"
          >
            <span>View all 7 testimonials</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((rev, idx) => (
          <Reveal
            key={rev.id}
            delay={idx * 60}
            className={idx === featured.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}
          >
            <ReviewCard
              rev={rev}
              onReadMore={setActiveReview}
              wide={false}
            />
          </Reveal>
        ))}
      </div>

      <TestimonialReaderModal
        review={activeReview}
        onClose={() => setActiveReview(null)}
      />
    </section>
  );
}

export function BlogPreviewSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const featured = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="blog"
      className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-white/[0.06] px-6 py-20 lg:px-14 lg:py-24"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#c4f82a]">
              Articles &amp; Field Notes
            </p>
            <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[42px] [text-wrap:balance]">
              Practical writing on security, cloud, and operations.
            </h2>
          </div>
          <a
            href="#/blog"
            className="group inline-flex shrink-0 items-center gap-2 font-display text-[14px] font-semibold text-white transition-colors hover:text-[#c4f82a]"
          >
            <span>Browse all articles</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((post, idx) => (
          <Reveal
            key={post.id}
            delay={idx * 60}
            className={idx === featured.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}
          >
            <button
              type="button"
              onClick={() => setActivePost(post)}
              className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060806] text-left transition-colors duration-200 hover:border-[#c4f82a]/40"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0c100c]">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[11.5px] text-[#8b95a5]">
                    <span className="text-[#c4f82a]">{post.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{post.date}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{post.readTime}</span>
                  </p>
                  <h3 className="mt-3 font-display text-[20px] font-semibold leading-snug text-white transition-colors group-hover:text-[#c4f82a]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 font-body text-[14px] leading-[1.65] text-[#8b95a5]">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 font-display text-[13px] font-semibold text-white transition-colors group-hover:text-[#c4f82a]">
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <ArticleReaderModal post={activePost} onClose={() => setActivePost(null)} />
    </section>
  );
}

export function GalleryPreviewSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const preview = GALLERY_ITEMS.slice(0, 4);

  return (
    <section
      id="gallery"
      className="mx-auto max-w-[1440px] scroll-mt-24 border-t border-white/[0.06] px-6 py-20 lg:px-14 lg:py-24"
    >
      <Reveal>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#c4f82a]">
              Workshops &amp; Media Gallery
            </p>
            <h2 className="mt-3 font-display text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[42px] [text-wrap:balance]">
              Inside labs, seminars, and live infrastructure builds.
            </h2>
          </div>
          <a
            href="#/gallery"
            className="group inline-flex shrink-0 items-center gap-2 font-display text-[14px] font-semibold text-white transition-colors hover:text-[#c4f82a]"
          >
            <span>Open full gallery</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12">
        {preview.map((item, idx) => {
          const colSpan =
            idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';

          return (
            <Reveal key={item.id} delay={idx * 60} className={colSpan}>
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative block h-[230px] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0d0a] text-left sm:h-[260px] lg:h-[300px]"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="font-mono text-[11px] text-[#c5cdd6]">
                    <span className="text-[#c4f82a]">{item.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.date}</span>
                  </p>
                  <p className="mt-1 font-display text-[18px] font-semibold text-white sm:text-[20px]">
                    {item.title}
                  </p>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      <GalleryLightboxModal
        items={preview}
        activeIndex={lightboxIdx}
        onSelect={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </section>
  );
}

export function HomeCtaSection({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 pb-20 lg:px-14 lg:pb-24">
      <Reveal variant="scale">
        <div className="rounded-2xl border border-[#c4f82a]/25 bg-[linear-gradient(155deg,rgba(196,248,42,0.09)_0%,rgba(6,8,6,0.98)_65%)] px-6 py-11 text-center sm:rounded-3xl sm:px-14 sm:py-14">
          <p className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#c4f82a]">
            Available for Engagements
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[44px] [text-wrap:balance]">
            Plan a security review, cloud rollout, or team workshop.
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-[15px] leading-[1.68] text-[#9aa4b2]">
            Based in Nashik, India and working with companies, institutions, and engineering teams worldwide.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#/contact"
              className="inline-flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-7 font-display text-[14px] font-semibold text-black csume-lime-glow transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" />
              <span>Start a Conversation</span>
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/15 bg-black/75 px-6 font-display text-[14px] font-semibold text-white transition-colors hover:border-[#c4f82a]/50 hover:text-[#c4f82a]"
            >
              <FileText className="h-4 w-4 text-[#c4f82a]" />
              <span>View PDF Résumé</span>
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                     Dedicated Full Inner Pages (3 New)                     */
/* -------------------------------------------------------------------------- */

export function ReviewsPage() {
  const [filter, setFilter] = useState<ReviewTrack>('All');
  const [activeReview, setActiveReview] = useState<ReviewItem | null>(null);
  const visible =
    filter === 'All'
      ? REVIEWS
      : REVIEWS.filter((r) => r.tracks.includes(filter));

  return (
    <>
      <PageHeaderBanner
        kicker="Student Testimonials & Placements"
        pageLabel="Reviews"
        title="Real placed alumni &"
        accentTitle="training feedback."
        subtitle="Verified learner portraits and stories from TechnoKraft Training & Solutions alumni across Red Hat Linux, Cisco CCNA, AWS, and Cyber Security tracks."
        action={
          <a
            href="#/contact"
            className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#c4f82a] px-6 font-display text-[13px] font-semibold text-black csume-lime-glow transition-opacity hover:opacity-90"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-14">
        <div className="grid grid-cols-1 gap-5 border-b border-white/[0.08] pb-12 sm:grid-cols-3">
          {[
            { value: '7', label: 'Featured alumni stories with photos' },
            { value: '5,000+', label: 'Students & professionals trained' },
            { value: '8+', label: 'Corporate & institutional training partners' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-[36px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-white">
                {stat.value}
              </p>
              <p className="mt-2 font-body text-[14px] text-[#8b95a5]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {REVIEW_FILTERS.map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setFilter(track)}
                className={`cursor-pointer whitespace-nowrap rounded-lg border px-4 py-2 font-display text-[13px] font-medium transition-colors ${
                  filter === track
                    ? 'border-[#c4f82a]/50 bg-[#c4f82a]/14 text-[#c4f82a]'
                    : 'border-white/[0.1] bg-[#060806] text-[#9aa4b2] hover:border-white/25 hover:text-white'
                }`}
              >
                {track}
              </button>
            ))}
          </div>
          <p className="font-mono text-[12px] text-[#6b7280]">
            Showing {visible.length} of {REVIEWS.length} testimonials
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((rev, idx) => {
            const isTrailingSpotlight =
              idx === visible.length - 1 && visible.length % 3 === 1;
            return (
              <Reveal
                key={rev.id}
                delay={(idx % 3) * 55}
                className={isTrailingSpotlight ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <ReviewCard
                  rev={rev}
                  onReadMore={setActiveReview}
                  wide={isTrailingSpotlight}
                />
              </Reveal>
            );
          })}
        </div>

        {/* Corporate & Institutional Training list from arvindthevar.com/testimonials */}
        <Reveal>
          <div className="mt-20 border-t border-white/[0.08] pt-14">
            <div className="max-w-2xl">
              <p className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#c4f82a]">
                Corporate &amp; Institutional Training
              </p>
              <h2 className="mt-3 font-display text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[36px]">
                Specialised programmes delivered across organisations &amp; campuses.
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CORPORATE_TRAINING_PARTNERS.map((item) => (
                <div
                  key={item.org}
                  className="rounded-xl border border-white/[0.08] bg-[#060806] p-5"
                >
                  <p className="font-display text-[15px] font-semibold leading-snug text-white">
                    {item.org}
                  </p>
                  <p className="mt-1.5 font-mono text-[11.5px] leading-relaxed text-[#00e5ff]">
                    {item.program}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <TestimonialReaderModal
        review={activeReview}
        onClose={() => setActiveReview(null)}
      />
    </>
  );
}

export function BlogPage() {
  const [filter, setFilter] = useState<BlogCategory>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const visible =
    filter === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHeaderBanner
        kicker="Articles & Field Notes"
        pageLabel="Blog"
        title="Security, cloud &"
        accentTitle="analytics guides."
        subtitle="Practical checklists, operational lessons, and workshop notes drawn from real server administration, BI reporting, and cybersecurity training engagements."
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-14">
        <div className="flex flex-wrap items-center gap-2">
          {BLOG_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-4 py-2 font-display text-[13px] font-medium transition-colors ${
                filter === cat
                  ? 'border-[#c4f82a]/50 bg-[#c4f82a]/14 text-[#c4f82a]'
                  : 'border-white/[0.1] bg-[#060806] text-[#9aa4b2] hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, idx) => (
            <Reveal key={post.id} delay={(idx % 3) * 55}>
              <button
                type="button"
                onClick={() => setActivePost(post)}
                className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#060806] text-left transition-colors duration-200 hover:border-[#c4f82a]/40"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0c100c]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11.5px] text-[#8b95a5]">
                      <span className="text-[#c4f82a]">{post.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{post.date}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{post.readTime}</span>
                    </p>
                    <h2 className="mt-3 font-display text-[20px] font-semibold leading-snug text-white transition-colors group-hover:text-[#c4f82a]">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 font-body text-[14px] leading-[1.65] text-[#8b95a5]">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-[13px] font-semibold text-white transition-colors group-hover:text-[#c4f82a]">
                    <span>Read full note</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <ArticleReaderModal post={activePost} onClose={() => setActivePost(null)} />
    </>
  );
}

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const visible =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <>
      <PageHeaderBanner
        kicker="Workshops & Media Gallery"
        pageLabel="Gallery"
        title="Visual snapshots from"
        accentTitle="labs & builds."
        subtitle="Explore training halls, security operations setups, server infrastructure corridors, and digital workflow environments. Select any image to inspect full screen."
      />

      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-14">
        <div className="flex flex-wrap items-center gap-2">
          {GALLERY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setFilter(cat);
                setLightboxIdx(null);
              }}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-4 py-2 font-display text-[13px] font-medium transition-colors ${
                filter === cat
                  ? 'border-[#c4f82a]/50 bg-[#c4f82a]/14 text-[#c4f82a]'
                  : 'border-white/[0.1] bg-[#060806] text-[#9aa4b2] hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 55}>
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0d0a] text-left"
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[11px] text-[#c5cdd6]">
                    <span className="text-[#c4f82a]">{item.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.date}</span>
                  </p>
                  <h2 className="mt-1 font-display text-[18px] font-semibold leading-snug text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1 font-body text-[13px] text-[#b4bcc7] line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <GalleryLightboxModal
        items={visible}
        activeIndex={lightboxIdx}
        onSelect={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </>
  );
}
