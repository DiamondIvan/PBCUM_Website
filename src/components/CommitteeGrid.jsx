import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { departments } from '../pages/departments';

/**
 * CommitteeGrid — 执行委员、七小组负责人、特别活动咨询委员.
 *
 *   below md       two cards show at a time on a phone, three from sm (640px).
 *   md and up      cards keep a consistent width and scroll horizontally when
 *                  they do not fit.
 *
 * Differences from that reference, each on purpose:
 *
 *   · No autoplay. The arrows are the control, and content that moves on its
 *     own with no way to stop it fails WCAG 2.2.2.
 *   · No loop. Looping means cloning the slides — the carousel this replaced
 *     rendered all fifteen cards twice. At each end the arrow simply goes.
 *   · 44px arrows, not 11x22 chevrons, and they straddle the strip's edge
 *     rather than sitting over the photos.
 *   · Swiping comes from native scroll-snap, not script, so momentum and
 *     rubber-banding feel like the phone's own.
 *
 * One constraint shapes the cards: a strip with overflow-x: auto clips
 * vertical overflow too (overflow-y computes to auto). Cards therefore use a
 * small shadow and the strip keeps a little padding at every breakpoint.
 *
 * Data lives in siteData.js `committee`.
 */

const photo = (image) => image || null;

/* Two cards on a phone, three from sm, then a consistent desktop width across
   all committee tiers. snap-start stops each step on a card edge.
   The three-up width is written flat, 33.333% − 6.667px, rather than as
   (100% − 20px) / 3: Tailwind's class scanner cannot read nested parentheses
   in an arbitrary value and silently generates nothing for it. */
const SLIDE = 'shrink-0 snap-start basis-[calc(50%-5px)] sm:basis-[calc(33.333%-6.667px)] md:basis-[230px]';
const CARD_HEIGHT = 'min-h-[340px] sm:min-h-[410px] md:min-h-[450px]';
const STRIP_SHADOW = 'shadow-[0_6px_18px_rgba(17,24,39,0.06)]';
const STRIP =
  'flex snap-x snap-mandatory items-stretch gap-[10px] overflow-x-auto pb-4 pt-[var(--strip-pad)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

const STRIP_VARS = '[--strip-pad:8px]';

/** Portrait crop. The member's name sits beside it, so the image is decorative. */
function Portrait({ member, tint }) {
  const src = photo(member.image);
  return (
    <div
      className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px]"
      style={{ backgroundColor: tint }}
    >
      {src ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
        />
      ) : (
        <span className="flex h-full items-center justify-center text-4xl font-semibold text-black/35">
          {member.name.charAt(0)}
        </span>
      )}
    </div>
  );
}

function InstagramButton({ member }) {
  if (!member.instagram) return null;

  return (
    <a
      href={member.instagram}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`在 Instagram 查看${member.name}的个人主页`}
      className="relative z-10 mx-auto mt-2.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-black/65 shadow-sm transition-colors hover:border-umred hover:bg-umred hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-umred/50 focus-visible:ring-offset-2"
    >
      <Instagram aria-hidden="true" className="h-5 w-5" />
    </a>
  );
}

/** `relative z-10` keeps it clickable above a card's stretched link. */
function TierHeading({ id, title, note }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-black/8 pb-3">
      <h3 id={id} className="scroll-mt-[8.5rem] text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
        {title}
      </h3>
      <p className="text-sm text-black/58">{note}</p>
    </div>
  );
}

/* ─── The phone strip ─────────────────────────────────────────────────────── */

/**
 * A pointer and touch control only. It is out of the tab order and hidden from
 * screen readers, for two reasons:
 *
 *   · It added nothing for a keyboard. Tabbing onto a card already scrolls the
 *     strip to show it, and the arrows came after every card in the DOM, so a
 *     keyboard user reached them only once they had passed everyone.
 *   · It could strand focus. Pressing "next" until the end hid and disabled the
 *     very button holding focus, leaving no focus indicator anywhere on screen.
 *
 * Screen reader users lose nothing: the list is read person by person, and the
 * strip scrolls to whichever card they move to. preventDefault on mousedown
 * stops a click giving the button focus in browsers that otherwise would.
 *
 * Centered vertically on the portrait card so the arrows stay aligned as card
 * dimensions respond to screen width.
 */
function StripArrow({ direction, hidden, onClick }) {
  const Icon = direction < 0 ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      tabIndex={-1}
      aria-hidden="true"
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={hidden}
      className={`absolute top-1/2 z-20 flex h-[44px] w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-black/8 bg-white/95 text-ink shadow-[0_6px_20px_rgba(17,24,39,0.16)] backdrop-blur transition duration-200 active:scale-95 disabled:invisible ${
        direction < 0 ? '-left-[12px]' : '-right-[12px]'
      }`}
    >
      <Icon className="h-5 w-5" />
    </button>
  );
}

function Strip({ className, children }) {
  const trackRef = useRef(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    // 2px of slack: snapping and fractional card widths rarely land on an
    // exact integer, and an arrow that flickers at the end reads as broken.
    const update = () => {
      setAtStart(el.scrollLeft <= 2);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    // Resizing changes how far there is to scroll.
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, []);

  /** One person per press, as on the reference — measured, since a slide's
   *  width follows the screen. */
  const step = (direction) => {
    const el = trackRef.current;
    const slide = el?.firstElementChild;
    if (!slide) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: direction * (slide.getBoundingClientRect().width + gap),
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <div className={`relative mt-3 ${STRIP_VARS}`}>
      <ul ref={trackRef} className={className}>
        {children}
      </ul>
      <StripArrow direction={-1} hidden={atStart} onClick={() => step(-1)} />
      <StripArrow direction={1} hidden={atEnd} onClick={() => step(1)} />
    </div>
  );
}

/* ─── 执行委员 ────────────────────────────────────────────────────────────── */

/**
 * An officer with a `link` leads to a section of the homepage — 俞嘉希, the
 * 特别活动咨询委员, leads to the 五特活. It behaves exactly like the navbar's
 * link to the same section (see handleNavClick in Navbar.jsx): a smooth scroll
 * when already on the homepage, a route change to '/#section' from anywhere
 * else. The card is a stretched link, as the group-lead cards are, so the
 * Instagram button inside stays its own separate target.
 */
function OfficerCard({ member }) {
  const location = useLocation();
  const navigate = useNavigate();
  const link = member.link;

  const goToSection = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const el = document.getElementById(link.section);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', `/#${link.section}`);
      }
    } else {
      navigate(`/#${link.section}`);
    }
  };

  return (
    <li
      className={`${SLIDE} ${CARD_HEIGHT} group relative flex min-w-0 flex-col rounded-[26px] border border-black/6 bg-white p-2.5 text-center ${STRIP_SHADOW} transition duration-300 ${
        link ? 'md:hover:-translate-y-0.5 md:hover:shadow-card-hover' : ''
      }`}
    >
      <Portrait member={member} tint="#F1ECE7" />
      <h4 className="mt-3 px-1 text-base font-semibold tracking-[-0.02em] text-ink transition group-hover:text-umred sm:mt-4 sm:text-lg">
        {link ? (
          <a
            href={`/#${link.section}`}
            onClick={goToSection}
            className="after:absolute after:inset-0 after:rounded-[26px] after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-umred/40"
          >
            {member.name}
            <ArrowUpRight
              aria-hidden="true"
              className="ml-1 inline h-3.5 w-3.5 -translate-y-px text-black/60 transition group-hover:text-umred"
            />
            <span className="sr-only">，{member.role}，前往{link.label}</span>
          </a>
        ) : (
          member.name
        )}
      </h4>
      <p className="mt-1 px-1 pb-1 text-xs leading-snug text-black/58 sm:text-sm">{member.role}</p>
      <InstagramButton member={member} />
    </li>
  );
}

/* ─── 七小组负责人 ────────────────────────────────────────────────────────── */

/**
 * The whole card leads to the group's page, which is what a visitor looking at
 * a group lead most likely wants. It is a stretched link — the name's anchor
 * covers the card through ::after — not an <a> wrapped round everything,
 * because the Instagram link inside would then be a link nested in a link:
 * invalid HTML, announced unpredictably by screen readers.
 *
 * The focus ring is drawn on that same ::after, so the card lights up only when
 * the group link itself has keyboard focus. It used to hang off the card's
 * :focus-within, which also fired when focus was on the Instagram button —
 * making the whole card look selected when it was not. The ring is inset:
 * drawn outside the card, the phone strip would clip it along with the shadow.
 *
 * Name, colour and destination all come from the group's own page data, so a
 * card cannot disagree with the page it opens.
 */
function GroupLeadCard({ member, dept }) {
  const accent = dept?.accentHex ?? '#A11217';

  const name = (
    <>
      {member.name}
      {dept && (
        <>
          {/* 60%, not 35%: this arrow is the only thing on the card saying it
              is a link, and at 35% it measured 2.44:1 — under the 3:1 WCAG
              1.4.11 asks of a graphic that carries meaning. At 60% it is 5.7:1.
              60, not 58: Tailwind's opacity scale moves in fives, and a value
              off it (text-black/58) silently generates no CSS at all. */}
          <ArrowUpRight
            aria-hidden="true"
            className="ml-1 inline h-3.5 w-3.5 -translate-y-px text-black/60 transition group-hover:text-umred"
          />
          <span className="sr-only">，{member.role}，前往{dept.title}的小组页面</span>
        </>
      )}
    </>
  );

  return (
    <li
      className={`${SLIDE} ${CARD_HEIGHT} group relative flex min-w-0 flex-col rounded-[26px] border border-black/6 bg-white p-2.5 text-center ${STRIP_SHADOW} transition duration-300 ${
        dept ? 'md:hover:-translate-y-0.5 md:hover:shadow-card-hover' : ''
      }`}
    >
      <Portrait member={member} tint={`${accent}1F`} />

      <div className="mt-3 w-full min-w-0 px-1 pb-1 sm:mt-4">
        <h4 className="text-sm font-semibold tracking-[-0.02em] text-ink transition group-hover:text-umred sm:text-base">
          {dept ? (
            <Link
              to={`/departments/${dept.slug}`}
              className="after:absolute after:inset-0 after:rounded-[26px] after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-umred/40"
            >
              {name}
            </Link>
          ) : (
            name
          )}
        </h4>
        {/* Wraps rather than truncates, as the officers' roles already did.
            Truncating cut all seven roles to "摇篮手…" at 150% text, and would
            cut a full title like 摇篮手音乐创造坊坊长 even at normal size. The dot
            is inline so it stays beside the first word when the line breaks. */}
        <p className="mt-0.5 text-sm leading-snug text-black/58">
          <span
            aria-hidden="true"
            className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle"
            style={{ backgroundColor: accent }}
          />
          {member.role}
        </p>
        <InstagramButton member={member} />
      </div>
    </li>
  );
}

/* ─── CommitteeGrid ───────────────────────────────────────────────────────── */

const DEPT_BY_SLUG = new Map(departments.map((d) => [d.slug, d]));
const DEPT_ORDER = new Map(departments.map((d, i) => [d.slug, i]));

export function CommitteeGrid({ members }) {
  const officers = members.filter((m) => !m.dept && !m.advisesSpecialActivities);
  const advisers = members.filter((m) => m.advisesSpecialActivities);
  // The 七小组 order, not the order the data happens to be written in, so this
  // row reads left to right exactly like the group grid higher up the page.
  const leads = members
    .filter((m) => m.dept)
    .sort((a, b) => (DEPT_ORDER.get(a.dept) ?? 99) - (DEPT_ORDER.get(b.dept) ?? 99));

  return (
    <div className="mt-12 space-y-10 sm:mt-14 md:space-y-14">
      {officers.length > 0 && (
        <section aria-labelledby="committee-officers">
          <TierHeading id="committee-officers" title="执行委员" note={`${officers.length} 位 · 统筹学会事务`} />
          <Strip className={STRIP}>
            {officers.map((m) => (
              <OfficerCard key={m.name} member={m} />
            ))}
          </Strip>
        </section>
      )}

      {leads.length > 0 && (
        <section aria-labelledby="committee-leads">
          <TierHeading id="committee-leads" title="七小组负责人" note="点击卡片，前往小组页面" />
          <Strip className={STRIP}>
            {leads.map((m) => (
              <GroupLeadCard key={m.name} member={m} dept={DEPT_BY_SLUG.get(m.dept)} />
            ))}
          </Strip>
        </section>
      )}

      {advisers.length > 0 && (
        <section aria-labelledby="committee-activity-advisers">
          <TierHeading id="committee-activity-advisers" title="特别活动咨询委员" note="点击卡片，查看五特活" />
          <Strip className={STRIP}>
            {advisers.map((member) => (
              <OfficerCard key={member.name} member={member} />
            ))}
          </Strip>
        </section>
      )}
    </div>
  );
}
