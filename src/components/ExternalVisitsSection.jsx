import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Expand,
  Play,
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

const isVideo = (src) => typeof src === 'string' && /\.(mp4|webm|mov)$/i.test(src);

function VisitMediaModal({ visit, initialIndex = 0, onClose }) {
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
        <div className="h-1.5 w-full flex-shrink-0 bg-umred" />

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

        <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-[#141414] sm:min-h-[380px]">
          <AnimatePresence mode="wait" initial={false}>
            {isVideo(current.src) ? (
              <motion.video
                key={current.src}
                src={current.src}
                controls
                autoPlay
                playsInline
                initial={{ opacity: 0, scale: reduced ? 1 : 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduced ? 1 : 0.985 }}
                transition={{ duration: reduced ? 0 : 0.2 }}
                className="max-h-[55vh] w-full object-contain supports-[height:100dvh]:max-h-[55dvh] sm:max-h-[60vh] sm:supports-[height:100dvh]:max-h-[60dvh]"
              />
            ) : (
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
            )}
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

        <div className="flex-shrink-0 border-t border-black/[0.06] bg-white px-5 py-4 sm:px-7">
          <p className="text-sm font-medium text-ink">
            {current.alt || visit.eventName}
          </p>
          {(current.caption || visit.caption) && (
            <p className="mt-1 text-sm leading-[1.7] text-black/60">
              {current.caption || visit.caption}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function VisitSection({ visit, onOpenPhoto }) {
  const dateLabel = formatVisitDate(visit.date);

  return (
    <section className="mt-14 first:mt-12">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <div>
          <p className="font-latin text-[11px] font-semibold uppercase tracking-widest3 text-umred/70">
            {visit.university}
          </p>
          <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-3xl">
            {visit.eventName}
          </h3>
        </div>
        {dateLabel && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-black/65 shadow-sm">
            <CalendarDays className="h-3.5 w-3.5 opacity-65" aria-hidden="true" />
            {dateLabel}
          </span>
        )}
      </div>

      {visit.caption && (
        <p className="mt-3 max-w-3xl text-base leading-[1.8] text-black/65">
          {visit.caption}
        </p>
      )}

      {/* Organized 3-column bento grid matching 七小组 / GalleryLightbox */}
      <div className="mt-6 grid auto-rows-[190px] gap-4 md:grid-flow-row-dense md:grid-cols-3 md:auto-rows-[230px]">
        {visit.photos.map((photo, index) => {
          const video = isVideo(photo.src);
          return (
            <motion.button
              key={`${photo.src}-${index}`}
              type="button"
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              onClick={(e) => {
                e.currentTarget.focus({ preventScroll: true });
                onOpenPhoto(visit, index);
              }}
              className={`group relative overflow-hidden rounded-[28px] sm:rounded-[32px] ${photo.span ?? ''} border border-black/[0.06] bg-black text-left shadow-soft focus-visible:ring-2 focus-visible:ring-umred focus-visible:ring-offset-2`}
            >
              {video ? (
                <video
                  src={photo.src}
                  muted
                  playsInline
                  preload="metadata"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <img
                  src={photo.src}
                  alt={photo.alt || `${visit.university} ${visit.eventName}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              )}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.52))]" />
              <div className="relative flex h-full flex-col justify-between p-5 text-white sm:p-6">
                <div className="flex items-center justify-between text-sm text-white/75">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                    {photo.category || visit.university}
                  </span>
                  {video ? (
                    <Play className="h-4 w-4 opacity-80 transition duration-300 group-hover:opacity-100" />
                  ) : (
                    <Expand className="h-4 w-4 opacity-70 transition duration-300 group-hover:opacity-100" />
                  )}
                </div>
                <div>
                  <p className="font-latin text-[10px] uppercase tracking-widest3 text-white/60">
                    {visit.university}
                  </p>
                  <h4 className="mt-1.5 text-lg font-semibold tracking-[-0.03em] sm:mt-2 sm:text-2xl">
                    {photo.alt || visit.eventName}
                  </h4>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

export function ExternalVisitsSection() {
  const [modalState, setModalState] = useState(null);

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
          description="记录马来亚大学华文学会走访友校、交流互动的点滴。按活动分类浏览，点击任意照片可查看大图。"
        />

        {externalVisits.map((visit) => (
          <VisitSection
            key={visit.id}
            visit={visit}
            onOpenPhoto={(v, index) => setModalState({ visit: v, index })}
          />
        ))}
      </div>

      <AnimatePresence>
        {modalState && (
          <VisitMediaModal
            key={`${modalState.visit.id}-${modalState.index}`}
            visit={modalState.visit}
            initialIndex={modalState.index}
            onClose={() => setModalState(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
