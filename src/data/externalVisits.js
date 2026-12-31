/**
 * externalVisits.js — 外务有爱 (PBCUM visits to other universities).
 *
 * Add a new object to `rawExternalVisits` to add a card to the homepage section
 * — no component edit is needed. Repeat visits to the same university should
 * each be their own entry with a unique `id`.
 *
 * Photo workflow:
 *   - Existing uploads live in public/外务有爱/<folder>/.
 *   - For future visits, place photos in public/external-visits/<visit-slug>/
 *     (one folder per visit) and run `python scripts/optimise-photos.py`
 *     before committing so web-sized copies are shipped while originals are
 *     preserved in photo-originals/.
 *
 * Entry fields:
 *   id            string   required, unique key (e.g. 'uniten-wanggui-2026')
 *   university    string   required, university name shown above the event title
 *   eventName     string   required, visit or event title
 *   date          string   optional, prefer ISO 'YYYY-MM-DD' for accurate sorting
 *                          and Chinese formatting; partial values like '2026'
 *                          display verbatim
 *   caption       string   optional, short summary shown only when supplied
 *   cover         string   optional, local path to cover image (defaults to
 *                          photos[0].src if omitted)
 *   coverPosition string   optional, CSS object-position for the card cover
 *                          (e.g. 'center 25%' to keep faces framed)
 *   photos        Array<{ src: string, alt: string, caption?: string }>
 *                          required, array order is the album display order
 */

import { parseDate } from './dates';

const rawExternalVisits = [
  {
    id: 'uniten-wanggui-2026',
    university: 'UNITEN',
    eventName: '忘归夜跑',
    // Banner shows "CULTURAL RUN 2026"; day/month are partially obscured in the
    // photos, so keep the verified year only until the exact ISO date is confirmed.
    date: '2026',
    cover: '/外务有爱/UNITEN忘归夜跑/与友会PTUM合照.jpg',
    coverPosition: 'center 35%',
    photos: [
      {
        src: '/外务有爱/UNITEN忘归夜跑/与友会PTUM合照.jpg',
        alt: '与友会 PTUM 合照',
        category: '友会交流',
        span: 'md:col-span-2 md:row-span-2',
      },
      {
        src: '/外务有爱/UNITEN忘归夜跑/忘归夜跑活动开幕仪式.jpg',
        alt: '忘归夜跑活动开幕仪式',
        category: '开幕仪式',
        span: 'md:row-span-2',
      },
      {
        src: '/外务有爱/UNITEN忘归夜跑/与活动筹委合照.jpg',
        alt: '与活动筹委合照',
        category: '筹委合影',
        span: 'md:col-span-2',
      },
      {
        src: '/外务有爱/UNITEN忘归夜跑/与活动筹委合照2.jpg',
        alt: '与活动筹委合照（二）',
        category: '筹委合影',
        span: '',
      },
    ],
  },
  {
    id: 'apu-lingqi',
    university: 'APU',
    eventName: '灵契',
    date: '',
    cover: '/外务有爱/APU灵契/外务处成员与灵契负责人合影1.jpeg',
    coverPosition: 'center 30%',
    photos: [
      {
        src: '/外务有爱/APU灵契/外务处成员与灵契负责人合影1.jpeg',
        alt: '外务处成员与灵契负责人合影',
        category: '友会合影',
        span: 'md:col-span-2 md:row-span-2',
      },
      {
        src: '/外务有爱/APU灵契/外务处成员与灵契负责人合影2.jpeg',
        alt: '外务处成员与灵契负责人合影（二）',
        category: '友会合影',
        span: 'md:row-span-2',
      },
      {
        src: '/外务有爱/APU灵契/齐聚灵契门票.jpeg',
        alt: '齐聚灵契门票',
        category: '活动记录',
        span: '',
      },
      {
        src: '/外务有爱/APU灵契/外务处成员合影1.jpeg',
        alt: '外务处成员合影',
        category: '成员合影',
        span: '',
      },
      {
        src: '/外务有爱/APU灵契/外务处成员合影2.jpeg',
        alt: '外务处成员合影（二）',
        category: '成员合影',
        span: '',
      },
    ],
  },
  {
    id: 'upsi-yiqun-hualefengzi',
    university: 'UPSI',
    eventName: '依群华乐疯子',
    date: '',
    cover: '/外务有爱/UPSI依群华乐疯子/与活动筹委合照.jpg',
    coverPosition: 'center 35%',
    photos: [
      {
        src: '/外务有爱/UPSI依群华乐疯子/与活动筹委合照.jpg',
        alt: '与活动筹委合照',
        category: '筹委合影',
        span: 'md:col-span-2 md:row-span-2',
      },
      {
        src: '/外务有爱/UPSI依群华乐疯子/与依大华文学会外务处合照.jpg',
        alt: '与依大华文学会外务处合照',
        category: '友会交流',
        span: 'md:row-span-2',
      },
      {
        src: '/外务有爱/UPSI依群华乐疯子/《依群华乐疯子》表演中.jpg',
        alt: '《依群华乐疯子》表演中',
        category: '演出记录',
        span: '',
      },
      {
        src: '/外务有爱/UPSI依群华乐疯子/全体筹委感谢参与者出席.jpg',
        alt: '全体筹委感谢参与者出席',
        category: '活动记录',
        span: '',
      },
      {
        src: '/外务有爱/UPSI依群华乐疯子/外务副主席与特委合照.jpg',
        alt: '外务副主席与特委合照',
        category: '成员合影',
        span: '',
      },
      {
        src: '/外务有爱/UPSI依群华乐疯子/华乐表演中.mp4',
        alt: '华乐表演中',
        category: '演出现场',
        span: 'md:col-span-3',
      },
    ],
  },
  {
    id: 'taiji-1000',
    university: '外务交流',
    eventName: '千人演练太极',
    date: '',
    cover: '/外务有爱/千人演练太极/嘉宾与参与者台上大合照.jpeg',
    coverPosition: 'center 35%',
    photos: [
      {
        src: '/外务有爱/千人演练太极/嘉宾与参与者台上大合照.jpeg',
        alt: '嘉宾与参与者台上大合照',
        category: '活动合影',
        span: 'md:col-span-2 md:row-span-2',
      },
      {
        src: '/外务有爱/千人演练太极/参与者自拍合照.jpeg',
        alt: '参与者自拍合照',
        category: '成员合影',
        span: 'md:row-span-2',
      },
      {
        src: '/外务有爱/千人演练太极/参与者台前合照.jpeg',
        alt: '参与者台前合照',
        category: '活动合影',
        span: '',
      },
      {
        src: '/外务有爱/千人演练太极/嘉宾与参与者台上大合照视频.mp4',
        alt: '嘉宾与参与者台上大合照视频',
        category: '活动影片',
        span: '',
      },
      {
        src: '/外务有爱/千人演练太极/参与者台前合照视频.mp4',
        alt: '参与者台前合照视频',
        category: '活动影片',
        span: '',
      },
    ],
  },
  {
    id: 'llg-foundation',
    university: '外务参访',
    eventName: '林连玉基金',
    date: '',
    cover: '/外务有爱/林连玉基金/与林连玉基金会成员合照.jpg',
    coverPosition: 'center 25%',
    photos: [
      {
        src: '/外务有爱/林连玉基金/与林连玉基金会成员合照.jpg',
        alt: '与林连玉基金会成员合照',
        category: '参访合影',
        span: 'md:col-span-2 md:row-span-2',
      },
      {
        src: '/外务有爱/林连玉基金/与林连玉基金会成员合照(1).jpg',
        alt: '与林连玉基金会成员合照（二）',
        category: '参访合影',
        span: 'md:row-span-2',
      },
    ],
  },
  {
    id: 'taylors-jinjie',
    university: "Taylor's",
    eventName: '禁界',
    date: '',
    cover: '/外务有爱/Taylors禁界/《禁界》活动结束后的Mamak Session.jpg',
    coverPosition: 'center 35%',
    photos: [
      {
        src: '/外务有爱/Taylors禁界/《禁界》活动结束后的Mamak Session.jpg',
        alt: '《禁界》活动结束后的 Mamak Session',
        category: '交流聚会',
        span: 'md:col-span-2 md:row-span-2',
      },
      {
        src: '/外务有爱/Taylors禁界/与《禁界》活动主席合照.jpg',
        alt: '与《禁界》活动主席合照',
        category: '友会交流',
        span: 'md:row-span-2',
      },
      {
        src: '/外务有爱/Taylors禁界/外务处第一次外务合照.jpg',
        alt: '外务处第一次外务合照',
        category: '成员合影',
        span: 'md:col-span-3',
      },
    ],
  },
];

/** Numeric timestamp used strictly for ordering newest dated visits first. */
function sortTimestamp(value) {
  const parsed = parseDate(value);
  if (parsed) return parsed.getTime();
  const yearMatch = typeof value === 'string' && value.trim().match(/^(\d{4})$/);
  if (yearMatch) return new Date(+yearMatch[1], 0, 1).getTime();
  return null;
}

/** Display format: ISO/DMY dates render as zh-CN; partial strings pass through. */
export function formatVisitDate(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  const parsed = parseDate(trimmed);
  if (!parsed) return trimmed;
  return parsed.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
}

function normalizeVisit(visit) {
  const photos = (visit.photos ?? []).filter((photo) => photo && photo.src);
  if (!visit.id || !visit.university || !visit.eventName || photos.length === 0) {
    return null;
  }

  return {
    ...visit,
    date: typeof visit.date === 'string' ? visit.date.trim() : '',
    caption: typeof visit.caption === 'string' ? visit.caption.trim() : '',
    cover: visit.cover || photos[0].src,
    photos,
  };
}

/**
 * Valid visits ordered newest dated first; undated visits follow in file order.
 * Empty/incomplete entries are dropped automatically.
 */
export const externalVisits = rawExternalVisits
  .map(normalizeVisit)
  .filter(Boolean)
  .map((visit, index) => ({ visit, index, ts: sortTimestamp(visit.date) }))
  .sort((a, b) => {
    if (a.ts !== null && b.ts !== null && a.ts !== b.ts) return b.ts - a.ts;
    if (a.ts !== null && b.ts === null) return -1;
    if (a.ts === null && b.ts !== null) return 1;
    return a.index - b.index;
  })
  .map(({ visit }) => visit);

export const hasExternalVisits = externalVisits.length > 0;
