import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { externalVisits, formatVisitDate } from '../data/externalVisits';
import { useModalInteraction } from '../hooks/useModalInteraction';
import { SectionHeading } from './ui/SectionHeading';

const easing = [0.22, 1, 0.36, 1];

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.96, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.28, ease: easing },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 10,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
};

function VisitAlbumModal({ visit, initialIndex = 0, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [index, setIndex] = useState(initialIndex);
  const reduced = useReducedMotion();

  useModalInteraction(dialogRef, closeRef, onClose, Boolean(visit));

  const photos = visit?.photos ?? [];
  const total = photos.length;
  const current = photos[index] ?? photos[0];
  const dateLabel = formatVisitDate(visit?.date);

  const step = (delta) => {
    if (total <= 1) return;
    setIndex((currentIdx) => (currentIdx + delta + total) % total);
  };

  useEffect(() => {
    if (!visit || total <= 1) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setIndex((currentIdx) => (currentIdx - 1 + total) % total);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setIndex((currentIdx) => (currentIdx + 1) % total);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [visit, total]);

  if (!visit || !current) return null;

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${visit.university} ${visit.eventName} 相册`}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 p-4 backdrop-blur-2xl sm:p-8"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={onClose}
    >
      <motion.div
        variants={modalVariants}
        className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-white/15 bg-white shadow-[0_30px_120px_rgba(0,0,0,0.38)] supports-[height:100dvh]:max-h-[90dvh] sm:rounded-[36px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Brand top bar matching modals/calendar */}
        <div className="h-1.5 w-full flex-shrink-0 bg-umred" />

        {/* Header */}
        <div className="flex flex-shrink-0 items-start justify-between gap-4 border-b border-black/[0.06] px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="font-latin text-[11px] font-semibold uppercase tracking-widest2 text-umred">
              {visit.university}
            </p>
            <h3 className="mt-1 truncate text-lg font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
              {visit.eventName}
            </h3>
            {dateLabel && (
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-black/60">
                <CalendarDays className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                {dateLabel}
              </p>
            )}
          </div>
          <div className="flex flex-shrink-0 items-center gap-2">
            {total > 1 && (
              <span className="rounded-full bg-black/[0.05] px-3 py-1 font-latin text-xs font-semibold text-black/65">
                {index + 1} / {total}
              </span>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="关闭相册"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-black/[0.04] text-black/65 transition-colors hover:border-black/20 hover:bg-black/[0.08] hover:text-ink active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Photo stage — object-contain keeps portrait & landscape group shots uncropped */}
        <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-[#141414] sm:min-h-[380px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt || `${visit.university} ${visit.eventName}`}
              initial={{ opacity: 0, scale: reduced ? 1 : 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduced ? 1 : 0.985 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className="max-h-[55vh] w-full object-contain supports-[height:100dvh]:max-h-[55dvh] sm:max-h-[60vh] sm:supports-[height:100dvh]:max-h-[60dvh]"
            />
          </AnimatePresence>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="上一张照片"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-black/75 active:scale-95 sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="下一张照片"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition hover:bg-black/75 active:scale-95 sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Footer caption + thumbnail selector */}
        <div className="flex-shrink-0 border-t border-black/[0.06] bg-white px-5 py-4 sm:px-7">
          <p className="text-sm font-medium text-ink">
            {current.alt || visit.eventName}
          </p>
          {(current.caption || visit.caption) && (
            <p className="mt-1 text-sm leading-[1.7] text-black/60">
              {current.caption || visit.caption}
            </p>
          )}
          {total > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]">
              {photos.map((photo, thumbIdx) => {
                const active = thumbIdx === index;
                return (
                  <button
                    key={`${photo.src}-${thumbIdx}`}
                    type="button"
                    onClick={() => setIndex(thumbIdx)}
                    aria-label={`查看第 ${thumbIdx + 1} 张照片：${photo.alt || visit.eventName}`}
                    aria-current={active ? 'true' : undefined}
                    className={`relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-16 sm:w-16 ${
                      active
                        ? 'border-umred ring-2 ring-umred/20'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function VisitCard({ visit, index, onOpen }) {
  const reduced = useReducedMotion();
  const dateLabel = formatVisitDate(visit.date);
  const photoCount = visit.photos.length;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: reduced ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : Math.min(index * 0.08, 0.24),
        ease: easing,
      }}
      onClick={(e) => {
        // Ensure browsers like Safari record the clicked card as activeElement
        // so useModalInteraction restores focus to this exact card on close.
        e.currentTarget.focus({ preventScroll: true });
        onOpen(visit);
      }}
      aria-label={`打开相册：${visit.university} ${visit.eventName}（${photoCount} 张照片）`}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-[28px] border border-black/[0.06] bg-white text-left shadow-soft outline-none transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[6px] hover:shadow-card-hover focus-visible:ring-2 focus-visible:ring-umred focus-visible:ring-offset-2"
    >
      {/* Subtle top brand bar matching ProgramCard */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[5px] bg-umred"
      />

      {/* Cover photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-paper">
        <img
          src={visit.cover}
          alt={`${visit.university} ${visit.eventName}`}
          loading="lazy"
          decoding="async"
          style={visit.coverPosition ? { objectPosition: visit.coverPosition } : undefined}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_55%,rgba(0,0,0,0.38))]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <Images className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-latin">{photoCount}</span> 张
        </span>
      </div>

      {/* Card body */}
      <div className="relative flex flex-1 flex-col overflow-hidden p-6 sm:p-7">
        {/* Corner 回纹 motif reusing the site's nested L-bar SVG */}
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          width="44"
          height="44"
          viewBox="0 0 44 44"
          className="pointer-events-none absolute bottom-0 right-0 text-umred opacity-[0.12] transition-opacity duration-300 group-hover:opacity-[0.24]"
        >
          <rect x="0" y="41" width="44" height="3" fill="currentColor" />
          <rect x="41" y="0" width="3" height="44" fill="currentColor" />
          <rect x="0" y="32" width="35" height="3" fill="currentColor" fillOpacity="0.55" />
          <rect x="32" y="0" width="3" height="35" fill="currentColor" fillOpacity="0.55" />
          <rect x="0" y="24" width="26" height="2" fill="currentColor" fillOpacity="0.30" />
          <rect x="24" y="0" width="2" height="26" fill="currentColor" fillOpacity="0.30" />
        </svg>

        <p className="relative font-latin text-[11px] font-semibold uppercase tracking-widest2 text-umred">
          {visit.university}
        </p>
        <h3 className="relative mt-2 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink">
          {visit.eventName}
        </h3>
        {dateLabel && (
          <p className="relative mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-black/60">
            <CalendarDays className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            <span>{dateLabel}</span>
          </p>
        )}
        {visit.caption && (
          <p className="relative mt-3 text-sm leading-[1.75] text-black/60">
            {visit.caption}
          </p>
        )}

        <div className="relative mt-auto pt-5">
          <div className="h-px w-full bg-black/[0.06] transition-colors duration-300 group-hover:bg-umred/20" />
          <div className="mt-4 flex items-center gap-1.5">
            <span className="text-sm font-medium text-umred opacity-100 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:opacity-0">
              查看相册
            </span>
            <ArrowUpRight className="h-4 w-4 text-umred opacity-100 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:opacity-0" />
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export function ExternalVisitsSection() {
  const [activeVisit, setActiveVisit] = useState(null);

  if (externalVisits.length === 0) return null;

  return (
    <section
      id="external-visits"
      className="border-t border-black/5 bg-soft-radial py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="外务交流"
          title="外务有爱"
          description="记录马来亚大学华文学会走访友校、交流互动的点滴。点击任意卡片，浏览该次行程的相册。"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {externalVisits.map((visit, index) => (
            <VisitCard
              key={visit.id}
              visit={visit}
              index={index}
              onOpen={setActiveVisit}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeVisit && (
          <VisitAlbumModal
            key={activeVisit.id}
            visit={activeVisit}
            onClose={() => setActiveVisit(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
