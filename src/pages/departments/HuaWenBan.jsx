/**
 * HuaWenBan.jsx — 华文班 (dept-04)
 *
 * Everything this page says lives in CONTENT below. Edit it freely — it affects
 * no other group. The layout is shared (DeptPageLayout) so all seven pages keep
 * an identical structure; edit that file only when you want every group to
 * change together.
 *
 * Any field you leave out simply is not rendered, so there is no need to keep
 * empty sections around while the content is still being gathered.
 */

import { DeptPageLayout } from '../../components/shared/DeptPageLayout';

export const CONTENT = {
  /* ── Homepage card ─────────────────────────────────────────────────
     What the card on the homepage grid shows, and what its modal says.
     Kept here so a group is described in exactly one place — the card and
     the page cannot disagree, because they are the same object. */
  id: 'qxz-04',
  slug: 'dept-04',
  teaser: '为马大非华裔生提供轻松友好的学习华语平台。',
  detail:
    '华文班为零华语基础的马大非华裔生提供系统的华语课程，' +
    '从日常上课、大课到场景模拟，把语言学习带进真实情境。\n' +
    '对热心教育的马大生来说，这里也是一个把标准华文教出去的实践机会。',
  cta: '了解小组',

  /* ── Hero ──────────────────────────────────────────────────────────── */
  title: '华文班',
  eyebrow: '七小组',
  logo: '/xiaozu_logos/huawenban.png',
  accentHex: '#9B2335', // Cranberry Red — the red seal stamp in the logo
  accent: 'from-[#9B2335] to-[#601621]',

  // Condensed from the 简介 below; the document gives no separate tagline.
  mission: '推广华文教育，为马大非华裔生提供轻松友好的学习华语平台。',
  // founded: '',   // the source document gives no founding year — see the notes

  /* ── § 2 简介 ──────────────────────────────────────────────────────── */
  description:
    '马大华文学会华文班是马大华文学会旗下的七小组之一。' +
    '此活动旨在推广华文教育，为马大非华裔生提供轻松友好的学习华语平台，' +
    '也给热心教育的马大生一个实践机会。',

  /* ── § 3 组史 ──────────────────────────────────────────────────────────
     TODO — 华文班简史. Fill these three in and the section appears by itself;
     while they are empty nothing renders, so a visitor never sees the gap.

       founded  '1998/1999 学年'   -> shows as a chip in the hero
       history  the founding story -> the 组史 card
       founders ['名字', '名字']    -> name chips under it              */
  history: '',
  founders: [],

  /* ── § 4 宗旨与目标 ────────────────────────────────────────────────────
     The 口号 carries the pull quote; the document's three 宗旨 sit beneath it
     as the objectives. Deliberately not repeated as the hero line above — that
     stays descriptive, so the motto is read once and lands. */
  purpose: '以语为桥，以文载道',
  objectives: [
    '推广华语，提倡使用正确华语',
    '促进与友族之间的交流',
    '培养教员的教育心态',
  ],

  /* ── § 5 适合谁参与 ────────────────────────────────────────────────────
     华文班 recruits two different kinds of people, which no other group here
     does. Both are named explicitly rather than blurred into one description. */
  fitQuote: '',
  fitTags: [
    '学员：零华语基础的马大非华裔生',
    '教员／筹委：热心教育、欲推广标准华文的马大生',
  ],

  /* ── § 6 常年活动 ──────────────────────────────────────────────────── */
  activities: [
    { name: '日常上课', description: '系统的华语教学。' },
    { name: '大课', description: '学习特定华语知识或文化。' },
    { name: '场景模拟', description: '将语言学习融入实际场景。' },
    { name: '社交媒体知识分享', description: '通过平台分享趣味华语。' },
    { name: '结业礼' },
  ],

  /* ── § 6b 精彩相册 ──────────────────────────────────────────────────── */
  gallery: [
    { src: '/huawenban/gallery/上课.jpg',  alt: '日常上课', category: '上课', span: 'md:col-span-2 md:row-span-2' },
    { src: '/huawenban/gallery/上课.jpeg', alt: '课堂一景', category: '上课', span: '' },
    { src: '/huawenban/gallery/大课.jpg',  alt: '大课',    category: '大课', span: '' },
  ],

  /* ── § 6c 精彩时刻 ──────────────────────────────────────────────────────
     No dates on these, so the heading is overridden — the default 历年精彩时刻
     is for a chronological archive like 相声组's. */
  momentsEyebrow: '精彩时刻',
  momentsTitle: '课堂之外的样子。',
  moments: [
    { image: '/huawenban/highlights/场景模拟.jpg', label: '场景模拟' },
    { image: '/huawenban/highlights/结业礼.jpg',   label: '结业礼' },
    { image: '/huawenban/highlights/班委照.jpg',   label: '班委合照' },
  ],

  /* ── § 6d 分组相册：12月月度回顾 ───────────────────────────────────────── */
  photoSections: [
    {
      eyebrow: '12月月度回顾',
      title: '第一次线下大课 · 冬至',
      description:
        '华文班例常班第一次线下大课以冬至为主题。由于活动临近冬至，因此课程内容围绕冬至文化与传统习俗展开，并特别准备了汤圆供学员品尝，让学员在学习华文的同时，也能进一步认识和体验中华传统节日文化。',
      photos: [ // 3 cells / 1 row
        { src: '/huawenban/12月月度回顾/班委合照.jpg', alt: '班委合照', category: '冬至大课', span: '' },
        { src: '/huawenban/12月月度回顾/上课.jpg',     alt: '冬至主题课堂', category: '冬至大课', span: '' },
        { src: '/huawenban/12月月度回顾/手工环节.jpg', alt: '手工环节', category: '冬至大课', span: '' },
      ],
    },
  ],

  /* A date here puts the group itself on the calendar; a `date` on any
     entry in activities[] above puts that one activity there instead.
     ISO 'YYYY-MM-DD', optional endDate, both omitted while unknown. */
  // date: '',
  // endDate: '',

  /* ── § 7 小组负责人 ────────────────────────────────────────────────────
     Phone numbers from the document are deliberately not published — contact
     routes through the form and the group's social accounts instead. */
  leadership: [
    { name: '刘奕君', role: '华文班班长', photo: '/PBCUM41执委照片/刘奕君.jpg' },
    { name: '黄依玲', role: '华文班副班长' },
  ],

  /* ── § 8 加入我们 ──────────────────────────────────────────────────────
     The linked form is the 班委报名表 — it recruits committee members, not
     students. The wording says so rather than implying it enrols learners. */
  joinText:
    '下方表格为班委报名表，欢迎热心教育、想推广标准华文的马大生申请。' +
    '想以学员身份上课的同学，请透过我们的社交媒体私讯查询。',
  ctaLabel: '报名成为班委',
  ctaHref: 'https://docs.google.com/forms/d/1yY46B4uw_ryyRo3pBR75XMgHmMS14ZP4cvTVRwSN1mE/viewform',
  social: {
    facebook: 'https://www.facebook.com/share/1B2XtwZUTm/',
    instagram: 'https://www.instagram.com/pbcum_chinese_class',
    instagramHandle: '@pbcum_chinese_class',
  },
};

export function HuaWenBan() {
  return <DeptPageLayout content={CONTENT} />;
}
