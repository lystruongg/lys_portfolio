/**
 * Typography Protector: binds multi-word proper nouns, place names, scores,
 * and technical compounds with non-breaking spaces (\u00A0) so the browser
 * never splits names like "An Giang", "Ba Chúc", or "Trương Thị Kim Lý"
 * awkwardly across lines.
 */

const SKIP_KEYS = new Set([
  'id',
  'key',
  'href',
  'url',
  'liveUrl',
  'repoUrl',
  'image',
  'plateImage',
  'avatar',
  'photo',
  'personalPhoto',
  'floralPhoto',
  'videoUrl',
  'mediaType',
  'browserSlug',
  'filename',
  'snippet',
  'fileSlug',
  'code',
  'categories',
]);

// Ordered longest-first so longer multi-word names match before substrings
const UNBREAKABLE_PHRASES = [
  'Trương Thị Kim Lý',
  'TRƯƠNG THỊ KIM LÝ',
  'Truong Thi Kim Ly',
  'TRUONG THI KIM LY',
  'Trường Đại học FPT',
  'TP. Hồ Chí Minh',
  'TP. HỒ CHÍ MINH',
  'Ho Chi Minh City',
  'HO CHI MINH CITY',
  'Manila, Philippines',
  'Penang, Malaysia',
  'Honorable Student',
  'HONORABLE STUDENT',
  'User Requirements',
  'Business Analysis',
  'Business Analyst',
  'Frontend Developer',
  'UI/UX Designer',
  'UI/UX Design',
  'Software Engineering',
  'Software Engineer',
  'Software Requirement',
  'Project Management',
  'Mobile Programming',
  'Functional Specs',
  'Logical Design',
  'FPT University',
  'FPT Software',
  'Đại học FPT',
  'Hồ Chí Minh',
  'Ba Chúc',
  'Ba Chuc',
  'An Giang',
  'AN GIANG',
  'Thủ Đức',
  'THỦ ĐỨC',
  'Thu Duc',
  'THU DUC',
  'Việt Nam',
  'Sài Gòn',
  'Bảo Bình',
  'Pastel Rose',
  'PASTEL ROSE',
  'Summer 2026',
  'SUMMER 2026',
  'Spring 2025',
  'Fall 2024',
  'Hè 2024',
  'Thu 2024',
  'Ant Design',
  'Tailwind CSS',
  'Redux Toolkit',
  'React Native',
  'React Router',
  'Framer Motion',
  'SQL Server',
  'User Flows',
  'User Flow',
  'User Stories',
  'Live Demo',
  'Live Demos',
  'Pull Requests',
  'Pull Request',
  'Git Branch',
  'Design System',
  'Design Tokens',
  'Light of Life',
  'Web Pico',
  'Historical VR',
  'Bomb Game',
  'Crossword Game',
  'Web Design',
  '10.0 / 10',
  '9.3 / 10',
  '9.2 / 10',
  '8.8 / 10',
  '8.5 / 10',
  '8.3 / 10',
  '8.2 / 10',
  '8.1 / 10',
  '8.0 / 10',
  '7.9 / 10',
  '7.6 / 10',
  '7.4 / 10',
  '9.2 & 9.3',
  '8.5 & 8.3',
  '8.0 & 8.1',
  '1 trang A4',
  '1 Trang A4',
  '1-Page A4',
  '1 tháng',
  '1-month',
  '2 học kỳ',
  '3 lớp',
  '3 Trang',
  '3 Pages',
  '6 chứng chỉ',
  '9 dự án',
  '9 Dự Án',
  'QĐ 1394/QĐ-ĐHFPT',
];

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const PHRASE_PATTERN = new RegExp(
  UNBREAKABLE_PHRASES.map(escapeRegex).join('|'),
  'g'
);

export function protectText(text) {
  if (typeof text !== 'string' || !text) return text;
  return text.replace(PHRASE_PATTERN, (match) => match.replace(/ /g, '\u00A0'));
}

export function protectTypographyTree(value, keyName = '') {
  if (SKIP_KEYS.has(keyName)) return value;
  if (typeof value === 'string') return protectText(value);
  if (Array.isArray(value)) {
    return value.map((item) => protectTypographyTree(item, keyName));
  }
  if (value && typeof value === 'object') {
    const next = {};
    for (const [k, v] of Object.entries(value)) {
      next[k] = protectTypographyTree(v, k);
    }
    return next;
  }
  return value;
}
