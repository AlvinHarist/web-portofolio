export const locales = ['en', 'id', 'zh', 'ja'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeMeta: Record<Locale, { label: string; name: string; html: string; og: string }> = {
  en: { label: 'EN', name: 'English', html: 'en', og: 'en_US' },
  id: { label: 'ID', name: 'Bahasa Indonesia', html: 'id', og: 'id_ID' },
  zh: { label: '中文', name: '中文', html: 'zh-Hans', og: 'zh_CN' },
  ja: { label: '日本語', name: '日本語', html: 'ja', og: 'ja_JP' },
};

export type Text = { en: string } & Partial<Record<Exclude<Locale, 'en'>, string>>;

/** Returns the text for a language, or the English text when there is no translation. */
export const t = (text: Text, locale: Locale) => text[locale] ?? text.en;

/** The lang attribute to set when the English fallback is shown on another page. */
export const fallbackLang = (text: Text, locale: Locale) =>
  locale !== 'en' && !text[locale] ? 'en' : undefined;

export const path = (locale: Locale, rest = '') => {
  const base = locale === defaultLocale ? '/' : `/${locale}/`;
  return base + rest;
};

const en = {
  description:
    'Alvin Haristianto, AI enthusiast and Computer Science student at Diponegoro University. Projects, timeline, and contact.',
  skip: 'Skip to content',
  nav: { home: 'Home', about: 'About', timeline: 'Timeline', gallery: 'Gallery', contact: 'Contact' },
  mainNav: 'Main',
  language: 'Language',
  menu: 'Menu',
  close: 'Close',
  quote: 'Time repeats. Clues remain. Hope keeps growing.',
  tagline: 'AI Enthusiast',
  intro:
    'I build AI models and put them to work inside real apps. Computer Science student at Diponegoro University, Semarang, Indonesia.',
  seeProjects: 'See my projects',
  downloadCv: 'Download CV',
  sceneAlt:
    'A giant ticking clock with a spiral of time at its center, behind an old olive tree. A detective’s desk with books, a pocket watch, a camera, photos, and a map stands in front of a city at sunset.',
  portraitAlt: 'Alvin Haristianto speaking into a microphone, in a blue university jacket and batik shirt',
  about1:
    'I am a computer science student interested in AI engineering. I work with the tools for data analysis and AI model development, and I have taken models past the notebook and into apps.',
  about2:
    'Since I was a kid, I have dreamed of becoming a great scientist in tech. I love trying new things and being challenged.',
  themes: [
    ['Time Loop', 'Train, test, adjust, repeat. Every model gets better by going around again.'],
    ['The Olive Tree', 'Slow, steady growth. A 4.00 GPA in Computer Science since 2023.'],
    ['Detective Mystery', 'Looking for the pattern: energy use, medical images, text in a photo.'],
    ['A New Beginning', 'Fresh from a 3rd place in 2026, and ready for the next team.'],
  ],
  skills: 'Skills',
  skillGroups: ['Data', 'AI and research', 'Product and people'],
  timelineIntro: 'Five loops so far. Each one starts with a little more knowledge than the last.',
  awards: 'Awards',
  certifications: 'Certifications',
  filterLabel: 'Show',
  all: 'All',
  projects: 'Projects',
  moments: 'Moments',
  contactIntro: 'Hiring, building something with AI, or curious about a project? Write to me.',
  form: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    sent: 'Thank you. Your message is on its way.',
    opened: 'Your email app should open with the message ready to send. If it did not, write to me at the address on this page.',
    failed: 'The message could not be sent. Please write to me at the address on this page.',
    subject: 'Message from your website',
  },
  allProjects: 'All projects',
  problem: 'The problem',
  part: 'My part',
  method: 'The method',
  result: 'The result',
  role: 'Role',
  when: 'When',
  where: 'Where',
  team: 'Team',
  tools: 'Tools',
  nextProject: 'Next project',
  onlyEnglish: '',
  notFoundTitle: 'This moment does not exist',
  notFoundText: 'The page you are looking for is not in this loop. Go back to the start and try again.',
  notFoundLink: 'Back to home',
};

export type UI = typeof en;

const id: UI = {
  description:
    'Alvin Haristianto, AI enthusiast dan mahasiswa Ilmu Komputer di Universitas Diponegoro. Proyek, linimasa, dan kontak.',
  skip: 'Lewati ke isi',
  nav: { home: 'Beranda', about: 'Tentang', timeline: 'Linimasa', gallery: 'Galeri', contact: 'Kontak' },
  mainNav: 'Utama',
  language: 'Bahasa',
  menu: 'Menu',
  close: 'Tutup',
  quote: 'Waktu berulang. Petunjuk tersisa. Harapan terus tumbuh.',
  tagline: 'AI Enthusiast',
  intro:
    'Saya membangun model AI dan membuatnya bekerja di aplikasi nyata. Mahasiswa Ilmu Komputer di Universitas Diponegoro, Semarang, Indonesia.',
  seeProjects: 'Lihat proyek',
  downloadCv: 'Unduh CV',
  sceneAlt:
    'Jam raksasa yang berdetak dengan spiral waktu di tengahnya, di balik pohon zaitun tua. Meja detektif dengan buku, jam saku, kamera, foto, dan peta berdiri di depan kota saat senja.',
  portraitAlt: 'Alvin Haristianto berbicara dengan mikrofon, memakai jas almamater biru dan kemeja batik',
  about1:
    'Saya mahasiswa ilmu komputer yang tertarik pada AI engineering. Saya terbiasa dengan alat untuk analisis data dan pengembangan model AI, dan sudah membawa model keluar dari notebook ke dalam aplikasi.',
  about2:
    'Sejak kecil saya bermimpi menjadi ilmuwan hebat di bidang teknologi. Saya suka mencoba hal baru dan menghadapi tantangan.',
  themes: [
    ['Time Loop', 'Latih, uji, perbaiki, ulangi. Setiap model membaik setelah satu putaran lagi.'],
    ['The Olive Tree', 'Tumbuh pelan dan tekun. IPK 4.00 di Ilmu Komputer sejak 2023.'],
    ['Detective Mystery', 'Mencari pola: pemakaian listrik, citra medis, teks di dalam foto.'],
    ['A New Beginning', 'Baru meraih juara 3 pada 2026, dan siap untuk tim berikutnya.'],
  ],
  skills: 'Keahlian',
  skillGroups: ['Data', 'AI dan riset', 'Produk dan kerja tim'],
  timelineIntro: 'Lima putaran sejauh ini. Setiap putaran dimulai dengan sedikit lebih banyak pengetahuan.',
  awards: 'Penghargaan',
  certifications: 'Sertifikasi',
  filterLabel: 'Tampilkan',
  all: 'Semua',
  projects: 'Proyek',
  moments: 'Momen',
  contactIntro: 'Sedang merekrut, membangun sesuatu dengan AI, atau penasaran dengan sebuah proyek? Tulis pesan untuk saya.',
  form: {
    name: 'Nama',
    email: 'Email',
    message: 'Pesan',
    send: 'Kirim pesan',
    sending: 'Mengirim…',
    sent: 'Terima kasih. Pesanmu sudah terkirim.',
    opened: 'Aplikasi emailmu seharusnya terbuka dengan pesan yang siap dikirim. Kalau tidak, tulis ke alamat email di halaman ini.',
    failed: 'Pesan tidak terkirim. Silakan tulis ke alamat email di halaman ini.',
    subject: 'Pesan dari website',
  },
  allProjects: 'Semua proyek',
  problem: 'Masalah',
  part: 'Peran saya',
  method: 'Metode',
  result: 'Hasil',
  role: 'Peran',
  when: 'Waktu',
  where: 'Tempat',
  team: 'Tim',
  tools: 'Alat',
  nextProject: 'Proyek berikutnya',
  onlyEnglish: 'Sebagian isi halaman ini baru tersedia dalam bahasa Inggris.',
  notFoundTitle: 'Momen ini tidak ada',
  notFoundText: 'Halaman yang kamu cari tidak ada di putaran ini. Kembali ke awal dan coba lagi.',
  notFoundLink: 'Kembali ke beranda',
};

const zh: UI = {
  description: 'Alvin Haristianto，AI 爱好者，迪波内戈罗大学计算机科学专业学生。项目、时间线与联系方式。',
  skip: '跳到正文',
  nav: { home: '首页', about: '关于', timeline: '时间线', gallery: '作品集', contact: '联系' },
  mainNav: '主导航',
  language: '语言',
  menu: '菜单',
  close: '关闭',
  quote: '时间重复，线索仍在，希望不断生长。',
  tagline: 'AI Enthusiast',
  intro: '我构建 AI 模型，并让它们在真实应用中发挥作用。迪波内戈罗大学计算机科学专业学生，现居印度尼西亚三宝垄。',
  seeProjects: '查看项目',
  downloadCv: '下载简历',
  sceneAlt: '老橄榄树后有一座滴答作响的巨钟，钟心是时间螺旋。前方的侦探书桌上摆着书籍、怀表、相机、照片和地图，背景是日落时分的城市。',
  portraitAlt: 'Alvin Haristianto 手持麦克风讲话，身穿蓝色校服外套和蜡染衬衫',
  about1: '我是一名对 AI 工程感兴趣的计算机科学专业学生。我熟悉数据分析与 AI 模型开发工具，并已将模型从笔记本带入实际应用。',
  about2: '从小我就梦想成为一名出色的科技领域科学家。我喜欢尝试新事物，也喜欢接受挑战。',
  themes: [
    ['Time Loop', '训练、测试、调整、重复。每多循环一次，模型就更好一些。'],
    ['The Olive Tree', '缓慢而稳定地成长。自 2023 年起，计算机科学专业 GPA 4.00。'],
    ['Detective Mystery', '寻找规律：用电数据、医学图像、照片中的文字。'],
    ['A New Beginning', '2026 年刚获得第三名，准备好加入下一个团队。'],
  ],
  skills: '技能',
  skillGroups: ['数据', 'AI 与研究', '产品与协作'],
  timelineIntro: '至今五次循环。每一次开始时，都比上一次多懂一些。',
  awards: '奖项',
  certifications: '证书',
  filterLabel: '显示',
  all: '全部',
  projects: '项目',
  moments: '瞬间',
  contactIntro: '正在招聘、想用 AI 做点什么，或对某个项目感兴趣？欢迎写信给我。',
  form: {
    name: '姓名',
    email: '邮箱',
    message: '留言',
    send: '发送',
    sending: '发送中…',
    sent: '谢谢，您的留言已发送。',
    opened: '您的邮件应用应已打开并填好内容。如果没有，请直接写信到本页的邮箱地址。',
    failed: '留言未能发送，请直接写信到本页的邮箱地址。',
    subject: '来自网站的留言',
  },
  allProjects: '全部项目',
  problem: '问题',
  part: '我的工作',
  method: '方法',
  result: '成果',
  role: '角色',
  when: '时间',
  where: '地点',
  team: '团队',
  tools: '工具',
  nextProject: '下一个项目',
  onlyEnglish: '本页部分内容目前仅有英文版。',
  notFoundTitle: '这一刻并不存在',
  notFoundText: '您要找的页面不在这次循环里。请回到起点再试一次。',
  notFoundLink: '返回首页',
};

const ja: UI = {
  description: 'Alvin Haristianto。AI Enthusiast、ディポネゴロ大学コンピューターサイエンス専攻。プロジェクト、経歴、連絡先。',
  skip: '本文へ移動',
  nav: { home: 'ホーム', about: '自己紹介', timeline: 'タイムライン', gallery: 'ギャラリー', contact: '連絡先' },
  mainNav: 'メイン',
  language: '言語',
  menu: 'メニュー',
  close: '閉じる',
  quote: '時は巡り、手がかりは残り、希望は育ち続ける。',
  tagline: 'AI Enthusiast',
  intro:
    'AIモデルを作り、実際のアプリで動く形にしています。インドネシア・スマランのディポネゴロ大学でコンピューターサイエンスを専攻しています。',
  seeProjects: '作品を見る',
  downloadCv: 'CVをダウンロード',
  sceneAlt:
    '古いオリーブの木の後ろで時を刻む巨大な時計。中心には時間のらせんがある。手前の探偵の机には本、懐中時計、カメラ、写真、地図が並び、背景には夕暮れの街が広がる。',
  portraitAlt: '青い大学のジャケットとバティックのシャツを着て、マイクを持って話すAlvin Haristianto',
  about1:
    'AIエンジニアリングに関心を持つコンピューターサイエンス専攻の学生です。データ分析とAIモデル開発のツールを使い、モデルをノートブックの外、実際のアプリへと届けてきました。',
  about2: '子どもの頃から、技術の分野で優れた科学者になることを夢見てきました。新しいことや難しい課題に挑むのが好きです。',
  themes: [
    ['Time Loop', '学習、検証、調整、そしてもう一度。繰り返すたびにモデルは良くなります。'],
    ['The Olive Tree', 'ゆっくり、着実な成長。2023年からコンピューターサイエンスでGPA 4.00。'],
    ['Detective Mystery', 'パターンを探す。電力使用量、医用画像、写真の中の文字。'],
    ['A New Beginning', '2026年に3位を獲得し、次のチームへの準備ができています。'],
  ],
  skills: 'スキル',
  skillGroups: ['データ', 'AIと研究', 'プロダクトとチーム'],
  timelineIntro: 'これまでに五つのループ。どのループも、前より少し多くの知識とともに始まります。',
  awards: '受賞歴',
  certifications: '修了証',
  filterLabel: '表示',
  all: 'すべて',
  projects: 'プロジェクト',
  moments: '思い出',
  contactIntro: '採用のご相談、AIを使ったものづくり、プロジェクトへのご質問など、お気軽にご連絡ください。',
  form: {
    name: 'お名前',
    email: 'メールアドレス',
    message: 'メッセージ',
    send: '送信する',
    sending: '送信中…',
    sent: 'ありがとうございます。メッセージを送信しました。',
    opened: 'メールアプリが開き、本文が入力された状態になります。開かない場合は、このページのアドレスまでご連絡ください。',
    failed: '送信できませんでした。このページのアドレスまでご連絡ください。',
    subject: 'Webサイトからのメッセージ',
  },
  allProjects: 'すべてのプロジェクト',
  problem: '課題',
  part: '担当',
  method: '方法',
  result: '成果',
  role: '役割',
  when: '時期',
  where: '場所',
  team: 'チーム',
  tools: 'ツール',
  nextProject: '次のプロジェクト',
  onlyEnglish: 'このページの一部は英語のみです。',
  notFoundTitle: 'この瞬間は存在しません',
  notFoundText: 'お探しのページはこのループにはありません。最初に戻って、もう一度お試しください。',
  notFoundLink: 'ホームへ戻る',
};

export const ui: Record<Locale, UI> = { en, id, zh, ja };
