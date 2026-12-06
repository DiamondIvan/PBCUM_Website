export const sectionData = {
  /* ─── 执委会 ─────────────────────────────────────────────────────────
   * `dept` points a group lead to their group's page and accent colour.
   * `advisesSpecialActivities` puts the member in 特别活动咨询委员.
   *
   * Group leads are shown in the 七小组 order, not the order written here,
   * so they always line up with the group grid higher up the page.
   *
   *   image      public path to the member's portrait
   *   instagram  member's Instagram profile URL
   * ──────────────────────────────────────────────────────────────────── */
  committee: [
    { name: '刘善勤', role: '主席', image: '/PBCUM41执委照片/刘善勤.jpg', instagram: 'https://www.instagram.com/shanken09/' },
    { name: '方骏涛', role: '外务副主席', image: '/PBCUM41执委照片/方骏涛.jpg', instagram: 'https://www.instagram.com/fong_ivan.jt/' },
    { name: '彭凯铃', role: '内务副主席', image: '/PBCUM41执委照片/彭凯铃.JPG', instagram: 'https://www.instagram.com/kayleen.kling_/' },
    { name: '苏冠霖', role: '总秘书', image: '/PBCUM41执委照片/苏冠霖.jpg', instagram: 'https://www.instagram.com/sohgl_31/' },
    { name: '陈彦德', role: '总财政', image: '/PBCUM41执委照片/陈彦德.jpg', instagram: 'https://www.instagram.com/andychan.0111/' },
    { name: '徐伟伦', role: '副总秘书', image: '/PBCUM41执委照片/徐伟伦.jpg', instagram: 'https://www.instagram.com/wl0804/' },
    { name: '温滢薪', role: '副总财政', image: '/PBCUM41执委照片/温滢薪.jpg', instagram: 'https://www.instagram.com/yingxin_oon/' },
    {
      name: '俞嘉希', role: '特别活动咨询委员', image: '/PBCUM41执委照片/俞嘉希.jpg',
      instagram: 'https://www.instagram.com/karheyyy/',
      advisesSpecialActivities: true,
      link: { section: 'activities', label: '五特活' },
    },

    { name: '林家修', role: '相声组组长', image: '/PBCUM41执委照片/林家修.jpg', instagram: 'https://www.instagram.com/limjiashiu/', dept: 'dept-01' },
    { name: '伍詠诗', role: '文化组组长', image: '/PBCUM41执委照片/伍詠诗.jpg', instagram: 'https://www.instagram.com/__its.alice/', dept: 'dept-02' },
    { name: '符凌绮', role: '辩论组组长', image: '/PBCUM41执委照片/符凌绮.jpg', instagram: 'https://www.instagram.com/tyongjing/', dept: 'dept-03' },
    { name: '刘奕君', role: '华文班班长', image: '/PBCUM41执委照片/刘奕君.jpg', instagram: 'https://www.instagram.com/lingyiiiii.1222/', dept: 'dept-04' },
    { name: '陈永进', role: '摇篮手坊长', image: '/PBCUM41执委照片/陈永进.JPG', instagram: 'https://www.instagram.com/yijun0803/', dept: 'dept-05' },
    { name: '林筱萱', role: '升讯团团长', image: '/PBCUM41执委照片/林筱萱.jpg', instagram: 'https://www.instagram.com/leiwennnn/', dept: 'dept-06' },
    { name: '陈丽文', role: '社服组组长', image: '/PBCUM41执委照片/陈丽文.jpg', instagram: 'https://www.instagram.com/xiaoooxuannn06/', dept: 'dept-07' },
  ],

  /* ─── 相册 — homepage gallery ────────────────────────────────────────
   * 「煜火华章 · 四十流芳」马大华文学会四十周年纪念晚宴
   * 2026 年 3 月 6 日 · 王岳海大礼堂 HGH Convention Centre, Sentul
   *
   * `alt` is what the tile shows and what titles the lightbox — the previous
   * entries used `title`, which GalleryLightbox never reads, so every tile
   * rendered with a blank heading.
   * `span` sets the grid footprint; the calendar is pinned to column 3,
   * rows 3-4, and these flow around it.
   * ──────────────────────────────────────────────────────────────────── */
  gallery: [
    {
      src: '/general_gallery/全体大合照.jpg',
      alt: '四十周年纪念晚宴',
      category: '晚宴',
      span: 'md:col-span-2 md:row-span-2',
      description: '「煜火华章 · 四十流芳」马大华文学会四十周年纪念晚宴，2026 年 3 月 6 日于王岳海大礼堂举行。',
    },
    {
      src: '/general_gallery/筹委会合照.jpg',
      alt: '筹委会合照',
      category: '幕后',
      span: '',
      description: '筹备这一夜的工作团队。',
    },
    {
      src: '/general_gallery/舞蹈演出.jpg',
      alt: '舞蹈演出',
      category: '演出',
      span: '',
      description: '晚宴上的舞蹈节目。',
    },
    {
      src: '/general_gallery/合唱演出.jpg',
      alt: '合唱演出',
      category: '演出',
      span: '',
      description: '大合唱环节，屏幕同步播放幕后制作过程。',
    },
    {
      src: '/general_gallery/外务合照.jpg',
      alt: '外务合照',
      category: '友会',
      span: '',
      description: '与各友会代表的合照。',
    },
    {
      src: '/general_gallery/嘉宾校友合照.jpg',
      alt: '嘉宾与校友合照',
      category: '校友',
      span: '',
      description: '历届校友与嘉宾回到同一个舞台上。',
    },
    {
      src: '/general_gallery/演出谢幕.jpg',
      alt: '演出谢幕',
      category: '演出',
      span: '',
      description: '演出者谢幕，背景是学会历年活动的照片墙。',
    },
    {
      src: '/general_gallery/谢幕烟火.jpg',
      alt: '谢幕烟火',
      category: '晚宴',
      span: 'md:col-span-2',
      description: '烟火落下，四十周年晚宴在这一刻画上句点。',
    },
  ],
  testimonials: [],
  partners: [],

  /* ─── 学会活动 — society-wide dates ──────────────────────────────────
   * The calendar builds itself from the 五特活 and 七小组 content: put a
   * `date` on any of them and it appears, with no edit here or to the
   * calendar component. See src/data/calendar.js.
   *
   * This list is the exception — dates that belong to the society as a whole
   * and have no subpage to hang off. A dinner, a handover, an internal
   * meeting. Add your own freely.
   *
   *   date     'YYYY-MM-DD'   required; anything unparseable is skipped
   *   endDate  'YYYY-MM-DD'   optional, inclusive — for a multi-day thing
   *   title    what shows on the calendar
   *   label    the small badge, e.g. '特别活动'
   *   href     optional; where clicking goes. A '/#anchor' is fine.
   *   color    optional; defaults to the PBCUM red
   * ──────────────────────────────────────────────────────────────────── */
  otherEvents: [
    { date: '2025-09-06', title: '新学年迎新礼', label: '迎新', href: '/#activities' },
    { date: '2025-12-06', title: '年末联欢晚会', label: '特别活动', href: '/#activities' },
    { date: '2026-02-14', title: '情人节文化夜话', label: '特别活动', href: '/#activities' },
    { date: '2026-03-06', title: '四十周年纪念晚宴', label: '特别活动', href: '/#gallery' },
    { date: '2026-04-04', title: '校园文化寻根行', label: '文化探索', href: '/#activities' },
    { date: '2026-06-06', title: '年度总检讨大会', label: '内部活动', href: '/#activities' },
    { date: '2026-07-11', title: '新届委员交接典礼', label: '特别活动', href: '/#committee' },
    { date: '2026-08-01', title: '2026/27 学年备战会', label: '内部活动', href: '/#activities' },
    { date: '2026-08-15', title: '独立日文化分享会', label: '文化活动', href: '/#activities' },
    // Read off the 升讯团 26/27 届招募海报: 招募截至 2026 年 10 月 18 日晚上 11:59.
    // It lives here rather than on the group's page because it is a deadline,
    // not an activity — it would read oddly as a card in 常年活动.
    { date: '2026-10-18', title: '升讯团 26/27 届团委招募截止', time: '晚上 11:59', label: '招募', href: '/departments/dept-06', color: '#1C2B4A' },

    // Calendar-only 2026 activity announcements. Dates already listed in an
    // event's tourStops belong there instead, so they are not duplicated here.
    { date: '2026-10-02', endDate: '2026-10-04', title: '新血营11.0', label: '新血营', href: '/events/event-01', color: '#4F7D57' },
    { date: '2026-10-17', title: '迎新', label: '社服组', href: '/departments/dept-07', color: '#C2477A' },
    { date: '2026-10-24', title: '迎新', label: '辩论组', href: '/departments/dept-03', color: '#1A3A9E' },
    { date: '2026-10-13', title: '相声迎新夜+例常班1', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-10-20', title: '例常班2', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-10-21', title: '进阶班1', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-10-27', title: '例常班3', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-10-15', title: '迎新', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-10-20', title: '例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-10-22', title: '例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-10-27', title: '例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-10-29', title: '例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-10-24', title: '线上迎新', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-10-08', title: '新鸟入巢（迎新会）', label: '摇篮手', href: '/departments/dept-05', color: '#6B3FA0' },
    { date: '2026-10-12', title: '与 Jasmine 张静汶合作的音乐创作坊', label: '摇篮手', href: '/departments/dept-05', color: '#6B3FA0' },
    { date: '2026-10-15', title: '街头表演', label: '摇篮手', href: '/departments/dept-05', color: '#6B3FA0' },

    { date: '2026-11-04', title: '相声日1.0', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-11-09', title: '进阶班', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-11-10', title: '例常班', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-11-24', title: '例常班', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-11-14', title: '迎新日', label: '全辩', href: '/events/event-04', color: '#1C2B4A' },
    { date: '2026-11-15', title: '迎新日', label: '大相', href: '/events/event-03', color: '#3F3A36' },
    { date: '2026-11-03', title: '书法例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-10', title: '书法例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-17', title: '书法例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-24', title: '书法例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-03', title: '篆刻例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-10', title: '篆刻例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-17', title: '篆刻例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-24', title: '篆刻例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-05', title: '水墨画例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-19', title: '水墨画例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-26', title: '水墨画例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-11-13', endDate: '2026-11-15', title: '升讯传承营', label: '升讯团', href: '/departments/dept-06', color: '#1C2B4A' },
    { date: '2026-11-05', title: '线下迎新', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-11-12', title: '例常班（hybrid）', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-11-19', title: '例常班（hybrid）', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-11-26', title: '例常班（hybrid）', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-11-08', title: '二手书漂流计划开始', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-11-07', title: '新鸟入巢', label: '摇篮手', href: '/departments/dept-05', color: '#6B3FA0' },
    { date: '2026-11-23', title: '编曲例常班', label: '摇篮手', href: '/departments/dept-05', color: '#6B3FA0' },
    { date: '2026-11-28', title: '手语工作坊', label: '社服组', href: '/departments/dept-07', color: '#C2477A' },
    { date: '2026-11-07', title: '迎新夜', label: '辩论组', href: '/departments/dept-03', color: '#1A3A9E' },

    { date: '2026-12-19', title: '马大科系探索会2.0', label: '升讯团', href: '/departments/dept-06', color: '#1C2B4A' },
    { date: '2026-12-20', title: '马大科系探索会2.0', label: '升讯团', href: '/departments/dept-06', color: '#1C2B4A' },
    { date: '2026-12-26', title: '马大科系探索会2.0', label: '升讯团', href: '/departments/dept-06', color: '#1C2B4A' },
    { date: '2026-12-27', title: '马大科系探索会2.0', label: '升讯团', href: '/departments/dept-06', color: '#1C2B4A' },
    { date: '2026-12-11', title: '冬至bonding', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-12-10', title: '例常班', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-12-17', title: '例常班', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-12-24', title: '例常班', label: '华文班', href: '/departments/dept-04', color: '#9B2335' },
    { date: '2026-12-12', endDate: '2026-12-13', title: '校内辩', label: '辩论组', href: '/departments/dept-03', color: '#1A3A9E' },
    { date: '2026-12-18', title: '辩论班（一）', label: '辩论组', href: '/departments/dept-03', color: '#1A3A9E' },
    { date: '2026-12-14', title: '街头表演', label: '摇篮手', href: '/departments/dept-05', color: '#6B3FA0' },
    { date: '2026-12-15', title: '街头表演', label: '摇篮手', href: '/departments/dept-05', color: '#6B3FA0' },
    { date: '2026-12-08', title: '例常班', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-12-15', title: '例常班', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-12-29', title: '相声日2.0', label: '相声组', href: '/departments/dept-01', color: '#1D6348' },
    { date: '2026-12-19', title: '探访流浪猫狗', label: '社服组', href: '/departments/dept-07', color: '#C2477A' },
    { date: '2026-12-08', title: '书法例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-12-15', title: '书法例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-12-08', title: '篆刻例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-12-15', title: '篆刻例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-12-10', title: '水墨画例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-12-17', title: '水墨画例常班', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
    { date: '2026-12-18', title: '流光筑韵', label: '文化组', href: '/departments/dept-02', color: '#B8301A' },
  ],
};

