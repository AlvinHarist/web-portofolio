import type { ImageMetadata } from 'astro';
import type { Text } from '../i18n/ui';
import campus from '../assets/photos/campus.webp';
import arkavidia from '../assets/photos/arkavidia.webp';
import anforcom from '../assets/photos/anforcom.webp';
import icecinno from '../assets/photos/icecinno.webp';
import igate from '../assets/photos/igate.webp';
import foodiaTalk from '../assets/photos/foodia-talk.webp';
import classmates from '../assets/photos/classmates.webp';

export const profile = {
  email: 'alvinharist57@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alvinharistianto',
  github: 'https://github.com/AlvinHarist',
  cv: '/alvin-haristianto-cv.pdf',
};

export type Drawing = 'flow' | 'pillbox' | 'waves' | 'website' | 'regions';

export const skills = [
  ['Data Analysis', 'Data Visualization', 'SQL', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  ['AI Engineering', 'Retrieval Augmented Generation', 'TensorFlow', 'PyTorch', 'Research and Development'],
  ['Web Development', 'Flask', 'Project Management', 'Teamwork'],
];

type Stop = {
  title: Text;
  meta: Text;
  text: Text;
  photo?: ImageMetadata;
  position?: string;
  alt?: Text;
  drawing?: Drawing;
};

export const timeline: Stop[] = [
  {
    title: { en: 'Diponegoro University', id: 'Universitas Diponegoro', zh: '迪波内戈罗大学', ja: 'ディポネゴロ大学' },
    meta: { en: '2023 to now', id: '2023 sampai sekarang', zh: '2023 年至今', ja: '2023年〜現在' },
    text: {
      en: 'Bachelor of Computer Science, GPA 4.00.',
      id: 'Sarjana Ilmu Komputer, IPK 4.00.',
      zh: '计算机科学学士，GPA 4.00。',
      ja: 'コンピューターサイエンス学士課程、GPA 4.00。',
    },
    photo: campus,
    position: '50% 30%',
    alt: {
      en: 'Alvin holding documents in a large campus hall',
      id: 'Alvin memegang dokumen di aula kampus',
      zh: 'Alvin 在校园礼堂手持文件',
      ja: '大学のホールで書類を持つAlvin',
    },
  },
  {
    title: { en: 'Arkavidia 9.0 Academya' },
    meta: {
      en: 'Lead Data Scientist, Apr to May 2025',
      id: 'Lead Data Scientist, April–Mei 2025',
      zh: 'Lead Data Scientist，2025 年 4 月至 5 月',
      ja: 'Lead Data Scientist、2025年4月〜5月',
    },
    text: {
      en: 'Built an AI mobile app with a Scrum team in Bandung.',
      id: 'Membangun aplikasi mobile AI bersama tim Scrum di Bandung.',
      zh: '在万隆与 Scrum 团队开发 AI 移动应用。',
      ja: 'バンドンのスクラムチームでAIモバイルアプリを開発。',
    },
    photo: arkavidia,
    position: '50% 32%',
    alt: {
      en: 'Alvin and another man hold a board reading Best Performing Individual',
      id: 'Alvin dan seorang pria memegang papan bertuliskan Best Performing Individual',
      zh: 'Alvin 与另一位男士手持写有 Best Performing Individual 的牌子',
      ja: 'Best Performing Individualと書かれたボードを持つAlvinともう一人の男性',
    },
  },
  {
    title: { en: 'Ericsson Hackathon' },
    meta: { en: 'AI Engineer, 2025', zh: 'AI Engineer，2025 年', id: 'AI Engineer, 2025', ja: 'AI Engineer、2025年' },
    text: {
      en: 'Developed and deployed the MediBox model in Jakarta.',
      id: 'Mengembangkan dan memasang model MediBox di Jakarta.',
      zh: '在雅加达开发并部署 MediBox 模型。',
      ja: 'ジャカルタでMediBoxのモデルを開発し、導入。',
    },
    drawing: 'pillbox',
  },
  {
    title: { en: 'Refactory Hackathon' },
    meta: { en: 'AI Engineer, 2026', zh: 'AI Engineer，2026 年', id: 'AI Engineer, 2026', ja: 'AI Engineer、2026年' },
    text: {
      en: 'Shipped SpecFlow in 24 hours with a team in Bandung.',
      id: 'Menyelesaikan SpecFlow dalam 24 jam bersama tim di Bandung.',
      zh: '与团队在万隆用 24 小时完成 SpecFlow。',
      ja: 'バンドンのチームで24時間でSpecFlowを完成。',
    },
    drawing: 'flow',
  },
  {
    title: { en: 'Community service, Jragung', id: 'KKN Desa Jragung', zh: 'Jragung 村社区服务', ja: 'ジュラグン村での地域貢献' },
    meta: {
      en: 'WordPress Web Developer, 2026',
      id: 'WordPress Web Developer, 2026',
      zh: 'WordPress Web Developer，2026 年',
      ja: 'WordPress Web Developer、2026年',
    },
    text: {
      en: 'Worked with local government to put a village online.',
      id: 'Bekerja dengan pemerintah setempat untuk membuat website desa.',
      zh: '与当地政府合作，让一个村庄走上网络。',
      ja: '地元行政と協力し、村のWebサイトを公開。',
    },
    drawing: 'website',
  },
];

export const awards: Text[] = [
  { en: '3rd place, Refactory Hackathon x Telkom University', id: 'Juara 3, Refactory Hackathon x Telkom University', zh: 'Refactory Hackathon x Telkom University 第三名', ja: 'Refactory Hackathon x Telkom University 3位' },
  { en: 'Best Performing Individual, Data Science Academya, Arkavidia 9.0 2025' },
  { en: 'Presenter, 4th ICDXA 2025', id: 'Presenter, ICDXA ke-4 2025', zh: '第四届 ICDXA 2025 报告人', ja: '第4回 ICDXA 2025 発表者' },
  { en: 'Top 30 finalist, Ericsson Hackathon 2025', id: 'Top 30 finalis, Ericsson Hackathon 2025', zh: 'Ericsson Hackathon 2025 前 30 强', ja: 'Ericsson Hackathon 2025 トップ30' },
  { en: 'Semifinalist, Business Plan Competition IDEANATION 2025', id: 'Semifinalis, Business Plan Competition IDEANATION 2025', zh: 'Business Plan Competition IDEANATION 2025 半决赛入围', ja: 'Business Plan Competition IDEANATION 2025 準決勝進出' },
  { en: 'Semifinalist, Call for Paper Decarbonizing Indonesia 2025', id: 'Semifinalis, Call for Paper Decarbonizing Indonesia 2025', zh: 'Call for Paper Decarbonizing Indonesia 2025 半决赛入围', ja: 'Call for Paper Decarbonizing Indonesia 2025 準決勝進出' },
];

export const certifications = [
  'Python for Data Science and Machine Learning Bootcamp, Udemy',
  'Database Programming with SQL, Oracle Academy',
  'Oracle Database Design Course, Oracle Academy',
  'Networking Basics, Cisco Networking Academy',
  'Basic Project Management, Dicoding Indonesia',
  'Basic Structured Query Language (SQL), Dicoding Indonesia',
  'Basic Programming for Software Developer, Dicoding Indonesia',
  'Advanced Python, Skilvul',
];

export const moments: { photo: ImageMetadata; caption: Text; alt: Text }[] = [
  { photo: anforcom, caption: { en: 'Anforcom 2024' }, alt: { en: 'Four students in campus jackets hold a prize together', id: 'Empat mahasiswa berjas almamater memegang hadiah bersama', zh: '四名身穿校服外套的学生一起拿着奖品', ja: '大学のジャケットを着た4人の学生が一緒に賞品を持つ' } },
  { photo: arkavidia, caption: { en: 'Arkavidia 9.0, 2025' }, alt: { en: 'Alvin and another man hold a Best Performing Individual board', id: 'Alvin dan seorang pria memegang papan Best Performing Individual', zh: 'Alvin 与另一位男士手持 Best Performing Individual 牌子', ja: 'Best Performing Individualのボードを持つAlvinともう一人の男性' } },
  { photo: icecinno, caption: { en: 'Icecinno 2024' }, alt: { en: 'Six people wearing medals', id: 'Enam orang memakai medali', zh: '六人佩戴奖牌合影', ja: 'メダルをかけた6人' } },
  { photo: igate, caption: { en: 'i-Gate' }, alt: { en: 'A group of students under an i-Gate sign', id: 'Sekelompok mahasiswa di bawah papan i-Gate', zh: '一群学生在 i-Gate 标牌下合影', ja: 'i-Gateの看板の前に集まる学生たち' } },
  { photo: foodiaTalk, caption: { en: 'Presenting Foodia', id: 'Presentasi Foodia', zh: '展示 Foodia', ja: 'Foodiaの発表' }, alt: { en: 'A student presents slides with his team behind him', id: 'Seorang mahasiswa presentasi dengan tim di belakangnya', zh: '一名学生演示幻灯片，团队站在身后', ja: 'スライドを発表する学生と後ろのチーム' } },
  { photo: classmates, caption: { en: 'With classmates', id: 'Bersama teman kuliah', zh: '与同学们', ja: 'クラスメートと' }, alt: { en: 'Three students peek over open laptops', id: 'Tiga mahasiswa mengintip dari balik laptop', zh: '三名学生从打开的笔记本电脑后探头', ja: '開いたノートパソコンの向こうからのぞく3人の学生' } },
];
