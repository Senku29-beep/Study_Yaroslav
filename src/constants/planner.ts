import type {
  CodifierTopic,
  DriveFolderSource,
  ExamSubjectKey,
  LessonGroupKey,
  Priority,
  SubjectKey,
  UniversityTarget,
  UserProfile,
} from '../types/planner';

export const STORAGE_KEYS = {
  LESSONS: 'lessons_bio_v1',
  PROFILE: 'profile_bio_v1',
  THEME: 'theme_v1',
  WINTER: 'winter_theme_v1',
  DEMO: 'demo_shown_bio_v1',
  FOCUS: 'focus_bio_v1',
  SOUND: 'sound_v1',
  EXAMS: 'exams_bio_v1',
  MISTAKES: 'mistakes_bio_v1',
  MATERIALS: 'materials_bio_v1',
  MATERIAL_FOLDERS: 'material_folders_bio_v1',
  UNIVERSITIES: 'universities_bio_v1',
  SCHEDULE: 'schedule_bio_v1',
  CODIFIER: 'codifier_bio_v1',
  CODIFIER_LEGACY: 'codifier_v1',
  QUOTE_HIDDEN: 'quote_hidden',
  LAST_CONFETTI: 'last_confetti',
  PENDING_SHEET_OPS: 'pending_sheet_ops_bio_v1',
} as const;

export const DEFAULT_SHEETS_CSV_URL = '';

export const DEFAULT_DRIVE_FOLDERS: DriveFolderSource[] = [];

export const DEFAULT_PROFILE: UserProfile = {
  totalDone: 0,
  dailyGoal: 3,
  dailyCapacityMinutes: 180,
  focusSessions: 0,
  focusMinutes: 0,
  focusBySubject: {},
  sheetsCsvUrl: DEFAULT_SHEETS_CSV_URL,
  driveFolders: DEFAULT_DRIVE_FOLDERS,
  created: Date.now(),
};

export interface SubjectConfig {
  key: SubjectKey;
  label: string;
  short: string;
  color: string;
  bgSoft: string;
  textClass: string;
  gradient: [string, string];
}

export const SUBJECTS: SubjectConfig[] = [
  {
    key: 'biology',
    label: 'Биология',
    short: 'Био',
    color: '#059669',
    bgSoft: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    gradient: ['#34d399', '#059669'],
  },
  {
    key: 'math',
    label: 'Профильная математика',
    short: 'Мат',
    color: '#d97706',
    bgSoft: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    textClass: 'text-amber-600 dark:text-amber-400',
    gradient: ['#fbbf24', '#d97706'],
  },
  {
    key: 'russian',
    label: 'Русский язык',
    short: 'Рус',
    color: '#e11d48',
    bgSoft: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
    textClass: 'text-rose-600 dark:text-rose-400',
    gradient: ['#fb7185', '#e11d48'],
  },
];

export const PRIORITIES: { key: Priority; label: string; color: string; textClass: string }[] = [
  { key: 'high', label: 'Высокий', color: '#e11d48', textClass: 'text-rose-600 dark:text-rose-400' },
  { key: 'medium', label: 'Средний', color: '#d97706', textClass: 'text-amber-600 dark:text-amber-400' },
  { key: 'low', label: 'Низкий', color: '#4f46e5', textClass: 'text-indigo-600 dark:text-indigo-400' },
];

export const GROUP_META: Record<LessonGroupKey, { title: string; order: number }> = {
  overdue: { title: 'Просрочено', order: 0 },
  today: { title: 'Сегодня', order: 1 },
  tomorrow: { title: 'Завтра', order: 2 },
  week: { title: 'На этой неделе', order: 3 },
  later: { title: 'Позже', order: 4 },
  nodate: { title: 'Без даты', order: 5 },
  done: { title: 'Сделано', order: 6 },
};

export interface ExamSubjectConfig {
  key: ExamSubjectKey;
  label: string;
  short: string;
  color: string;
}

export const EXAM_SUBJECTS: ExamSubjectConfig[] = [
  { key: 'russian', label: 'Русский язык', short: 'Рус', color: '#e11d48' },
  { key: 'math', label: 'Профильная математика', short: 'Мат', color: '#d97706' },
  { key: 'biology', label: 'Биология', short: 'Био', color: '#059669' },
];

export const EXAM_SCHEMA: Record<
  ExamSubjectKey,
  { taskWeights: number[]; primaryToSecondary: [number, number][] }
> = {
  russian: {
    taskWeights: [1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 22],
    primaryToSecondary: [
      [0, 0], [1, 3], [2, 5], [3, 8], [4, 10], [5, 12], [6, 15], [7, 17], [8, 20], [9, 22],
      [10, 24], [11, 27], [12, 29], [13, 32], [14, 34], [15, 36], [16, 37], [17, 39], [18, 40], [19, 42],
      [20, 43], [21, 45], [22, 46], [23, 48], [24, 49], [25, 51], [26, 52], [27, 54], [28, 55], [29, 57],
      [30, 58], [31, 60], [32, 61], [33, 63], [34, 64], [35, 66], [36, 67], [37, 69], [38, 70], [39, 72],
      [40, 73], [41, 75], [42, 78], [43, 81], [44, 83], [45, 86], [46, 89], [47, 91], [48, 94], [49, 97],
      [50, 100],
    ],
  },
  math: {
    taskWeights: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 3, 2, 2, 3, 4, 4],
    primaryToSecondary: [
      [1, 6], [2, 11], [3, 17], [4, 22], [5, 27], [6, 34], [7, 40], [8, 46], [9, 52], [10, 58],
      [11, 62], [12, 66], [13, 70], [14, 72], [15, 74], [16, 76], [17, 78], [18, 80], [19, 82], [20, 84],
      [21, 86], [22, 88], [23, 90], [24, 92], [25, 94], [26, 95], [27, 96], [28, 97], [29, 98], [30, 99],
      [31, 100], [32, 100], [33, 100],
    ],
  },
  biology: {
    // ЕГЭ 2027 ФИПИ: 28 заданий; Ч1 (№1–21) = 35 б. (№21 снижен до 1 б.), Ч2 (№22–28) = 22 б. (№26 повышен до 4 б.), итого 57 б.
    taskWeights: [1, 2, 1, 1, 1, 2, 2, 2, 1, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 4, 3, 3],
    primaryToSecondary: [
      [0, 0], [1, 3], [2, 5], [3, 7], [4, 10], [5, 12], [6, 14], [7, 17], [8, 19], [9, 21],
      [10, 24], [11, 26], [12, 28], [13, 31], [14, 33], [15, 36], [16, 38], [17, 40], [18, 41], [19, 43],
      [20, 45], [21, 46], [22, 48], [23, 50], [24, 51], [25, 53], [26, 55], [27, 56], [28, 58], [29, 60],
      [30, 61], [31, 63], [32, 65], [33, 66], [34, 68], [35, 70], [36, 71], [37, 72], [38, 73], [39, 74],
      [40, 75], [41, 76], [42, 77], [43, 78], [44, 79], [45, 80], [46, 81], [47, 83], [48, 85], [49, 86],
      [50, 88], [51, 90], [52, 91], [53, 93], [54, 95], [55, 96], [56, 98], [57, 100],
    ],
  },
};

export const EXAM_DURATION_MINUTES: Record<ExamSubjectKey, number> = {
  russian: 210, // 3 ч 30 мин
  math: 235, // 3 ч 55 мин
  biology: 235, // 3 ч 55 мин
};

export function recommendedTaskMinutes(subject: ExamSubjectKey, idx: number): number {
  const num = idx + 1;
  if (subject === 'russian') {
    if (num === 27) return 115;
    if (num === 8 || num === 22 || num === 26) return 5;
    return 3;
  }
  if (subject === 'math') {
    if (num <= 12) return 4;
    if (num === 13 || num === 15 || num === 16) return 20;
    if (num === 14 || num === 17) return 25;
    return 40; // 18, 19
  }
  // biology (28 tasks, 235 min total)
  if (num <= 21) {
    const w = EXAM_SCHEMA.biology.taskWeights[idx] ?? 1;
    if (w === 1) return 3;
    if (num === 6 || num === 10 || num === 14 || num === 17 || num === 19 || num === 20) return 5;
    return 4;
  }
  if (num === 26) return 28;
  if (num >= 27) return 22;
  return 20; // 22–25
}

export function weightsTotal(k: ExamSubjectKey): number {
  const s = EXAM_SCHEMA[k];
  return s ? s.taskWeights.reduce((a, b) => a + b, 0) : 0;
}

export function primaryToSecondary(k: ExamSubjectKey, p: number): number {
  const schema = EXAM_SCHEMA[k];
  if (!schema) return 0;
  const table = schema.primaryToSecondary;
  let lo = 0;
  let hi = table.length - 1;
  let best = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (table[mid][0] <= p) {
      best = table[mid][1];
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return best;
}

export const EGE_DATES: { key: ExamSubjectKey; subject: string; shortDate: string; timestamp: number; color: string }[] = [
  { key: 'russian', subject: 'Русский язык', shortDate: '4 июня', timestamp: new Date(2027, 5, 4, 10, 0).getTime(), color: '#e11d48' },
  { key: 'math', subject: 'Профильная математика', shortDate: '7 июня', timestamp: new Date(2027, 5, 7, 10, 0).getTime(), color: '#d97706' },
  { key: 'biology', subject: 'Биология', shortDate: '14 июня', timestamp: new Date(2027, 5, 14, 10, 0).getTime(), color: '#059669' },
];

export const QUOTES = [
  { text: 'Успех — это сумма маленьких усилий, повторяемых день за днём.', author: 'Роберт Кольер' },
  { text: 'Дисциплина — это выбор между тем, что хочешь сейчас, и тем, что хочешь больше всего.', author: 'Огастес Хоуторн' },
  { text: 'Ты не обязан быть великим, чтобы начать. Но нужно начать, чтобы стать великим.', author: 'Зиг Зиглар' },
  { text: 'Учёба — это не спринт, а марафон. Важна не скорость, а постоянство.', author: 'Народная мудрость' },
  { text: 'Лучшее время посадить дерево было 20 лет назад. Следующее лучшее — сейчас.', author: 'Китайская пословица' },
  { text: 'Не бойся медленно идти, бойся стоять на месте.', author: 'Китайская пословица' },
  { text: 'Если ты устал — отдохни, но не сдавайся.', author: 'Народная мудрость' },
  { text: 'Каждый эксперт когда-то был новичком.', author: 'Народная мудрость' },
];

export const DEFAULT_UNIVERSITIES: UniversityTarget[] = [
  {
    id: 'uni_hse_biotech',
    university: 'НИУ ВШЭ',
    program: 'Клеточная и молекулярная биотехнология',
    city: 'Москва',
    subjects: ['biology', 'math', 'russian'],
    passingScore: 282,
    paidScore: 230,
    budgetPlaces: 35,
    note: 'Профильная математика + Биология + Русский',
    createdAt: 1,
  },
  {
    id: 'uni_spbu_bio',
    university: 'СПбГУ',
    program: 'Биология',
    city: 'Санкт-Петербург',
    subjects: ['biology', 'math', 'russian'],
    passingScore: 272,
    paidScore: 210,
    budgetPlaces: 75,
    createdAt: 2,
  },
  {
    id: 'uni_itmo_biotech',
    university: 'Университет ИТМО',
    program: 'Биотехнология',
    city: 'Санкт-Петербург',
    subjects: ['math', 'biology', 'russian'],
    passingScore: 268,
    paidScore: 205,
    budgetPlaces: 95,
    note: 'Учитывает ИД до +10 баллов',
    createdAt: 3,
  },
];

export interface ExamTaskSpec {
  taskNum: number;
  title: string;
  codes: string;
  level: 'Б' | 'П' | 'В';
  maxPoints: number;
}

export const EXAM_TASK_SPECS: Record<ExamSubjectKey, ExamTaskSpec[]> = {
  russian: [
    { taskNum: 1, title: 'Логико-смысловые отношения между предложениями', codes: '1.2', level: 'Б', maxPoints: 1 },
    { taskNum: 2, title: 'Лексический анализ слова в контексте', codes: '3.3.1', level: 'Б', maxPoints: 1 },
    { taskNum: 3, title: 'Стилистический анализ текста', codes: '2.1–2.5', level: 'П', maxPoints: 1 },
    { taskNum: 4, title: 'Орфоэпические нормы (ударение)', codes: '3.2.3', level: 'Б', maxPoints: 1 },
    { taskNum: 5, title: 'Лексические нормы (паронимы)', codes: '3.3.3', level: 'Б', maxPoints: 1 },
    { taskNum: 6, title: 'Лексические нормы (плеоназм, тавтология)', codes: '3.3.3', level: 'Б', maxPoints: 1 },
    { taskNum: 7, title: 'Морфологические и словообразовательные нормы', codes: '3.4.2, 3.5.2–3.5.6', level: 'Б', maxPoints: 1 },
    { taskNum: 8, title: 'Синтаксические нормы в предложениях', codes: '3.6.3–3.6.7', level: 'Б', maxPoints: 2 },
    { taskNum: 9, title: 'Правописание гласных и согласных в корне', codes: '3.7.2', level: 'Б', maxPoints: 1 },
    { taskNum: 10, title: 'Правописание приставок, Ъ и Ь, Ы–И', codes: '3.7.3–3.7.4', level: 'Б', maxPoints: 1 },
    { taskNum: 11, title: 'Правописание суффиксов разных частей речи', codes: '3.7.5', level: 'Б', maxPoints: 1 },
    { taskNum: 12, title: 'Личные окончания глаголов и суффиксы причастий', codes: '3.7.5, 3.7.8', level: 'Б', maxPoints: 1 },
    { taskNum: 13, title: 'Правописание НЕ и НИ с разными частями речи', codes: '3.7.7', level: 'Б', maxPoints: 1 },
    { taskNum: 14, title: 'Слитное, дефисное и раздельное написание слов', codes: '3.7.9', level: 'Б', maxPoints: 1 },
    { taskNum: 15, title: 'Правописание -Н- и -НН- в разных частях речи', codes: '3.7.6', level: 'Б', maxPoints: 1 },
    { taskNum: 16, title: 'Знаки препинания при однородных членах и в ССП', codes: '3.8.4, 3.8.7', level: 'Б', maxPoints: 1 },
    { taskNum: 17, title: 'Знаки препинания при обособлении', codes: '3.8.5', level: 'Б', maxPoints: 1 },
    { taskNum: 18, title: 'Знаки препинания при вводных словах и обращениях', codes: '3.8.6', level: 'Б', maxPoints: 1 },
    { taskNum: 19, title: 'Знаки препинания в сложноподчинённом предложении', codes: '3.8.7', level: 'Б', maxPoints: 1 },
    { taskNum: 20, title: 'Знаки препинания в сложном предложении с разными видами связи', codes: '3.8.8', level: 'Б', maxPoints: 1 },
    { taskNum: 21, title: 'Пунктуационный анализ текста', codes: '3.8.1', level: 'П', maxPoints: 1 },
    { taskNum: 22, title: 'Изобразительно-выразительные средства языка', codes: '3.2.2, 3.3.2, 3.6.2', level: 'П', maxPoints: 2 },
    { taskNum: 23, title: 'Смысловая и функциональная переработка текста', codes: '1.4', level: 'Б', maxPoints: 1 },
    { taskNum: 24, title: 'Функционально-смысловые типы речи', codes: '1.3', level: 'Б', maxPoints: 1 },
    { taskNum: 25, title: 'Лексический анализ (синонимы, антонимы, фразеологизмы)', codes: '3.3.1', level: 'Б', maxPoints: 1 },
    { taskNum: 26, title: 'Средства связи предложений в тексте', codes: '1.2', level: 'Б', maxPoints: 1 },
    { taskNum: 27, title: 'Сочинение по прочитанному тексту', codes: '1.4, 1.5', level: 'Б', maxPoints: 22 },
  ],
  math: [
    { taskNum: 1, title: 'Планиметрия (углы, площади, треугольники, окружности)', codes: '7.1', level: 'Б', maxPoints: 1 },
    { taskNum: 2, title: 'Векторы и скалярное произведение', codes: '7.5', level: 'Б', maxPoints: 1 },
    { taskNum: 3, title: 'Стереометрия (объёмы и площади поверхностей)', codes: '7.3, 7.4', level: 'Б', maxPoints: 1 },
    { taskNum: 4, title: 'Начала теории вероятностей', codes: '6.2', level: 'Б', maxPoints: 1 },
    { taskNum: 5, title: 'Вероятности сложных событий', codes: '6.2', level: 'П', maxPoints: 1 },
    { taskNum: 6, title: 'Простейшие уравнения', codes: '2.1–2.4', level: 'Б', maxPoints: 1 },
    { taskNum: 7, title: 'Вычисления и преобразования выражений', codes: '1.3–1.8', level: 'Б', maxPoints: 1 },
    { taskNum: 8, title: 'Производная и первообразная (графики)', codes: '4.1–4.3', level: 'Б', maxPoints: 1 },
    { taskNum: 9, title: 'Прикладные задачи с формулами', codes: '2.1–2.9', level: 'П', maxPoints: 1 },
    { taskNum: 10, title: 'Текстовые задачи (движение, работа, проценты)', codes: '2.1', level: 'П', maxPoints: 1 },
    { taskNum: 11, title: 'Графики функций', codes: '3.1–3.5', level: 'П', maxPoints: 1 },
    { taskNum: 12, title: 'Наибольшее/наименьшее значение и экстремумы функции', codes: '4.2', level: 'П', maxPoints: 1 },
    { taskNum: 13, title: 'Уравнения (смешанные/тригонометрические) с отбором корней', codes: '2.1–2.4', level: 'П', maxPoints: 2 },
    { taskNum: 14, title: 'Стереометрия: углы, расстояния, сечения', codes: '7.2–7.5', level: 'П', maxPoints: 3 },
    { taskNum: 15, title: 'Неравенства (рациональные, показательные, логарифмические)', codes: '2.5–2.9', level: 'П', maxPoints: 2 },
    { taskNum: 16, title: 'Экономическая задача (кредиты, вклады, оптимизация)', codes: '3.8', level: 'П', maxPoints: 2 },
    { taskNum: 17, title: 'Планиметрия повышенной сложности', codes: '7.1', level: 'П', maxPoints: 3 },
    { taskNum: 18, title: 'Задачи с параметром', codes: '2.10, 3.2', level: 'В', maxPoints: 4 },
    { taskNum: 19, title: 'Числа и их свойства', codes: '1.1, 1.2, 3.7', level: 'В', maxPoints: 4 },
  ],
  biology: [
    { taskNum: 1, title: 'Современная биология — комплексная наука (таблица)', codes: '1.1, 1.2, 1.3', level: 'Б', maxPoints: 1 },
    { taskNum: 2, title: 'Методы биологической науки, эксперимент (множественный выбор)', codes: '1.3', level: 'Б', maxPoints: 2 },
    { taskNum: 3, title: 'Генетическая информация, хромосомный набор, трофические цепи', codes: '2.2, 2.3, 2.5, 2.6, 7.4', level: 'Б', maxPoints: 1 },
    { taskNum: 4, title: 'Моно- и дигибридное, анализирующее скрещивание', codes: '3.3', level: 'Б', maxPoints: 1 },
    { taskNum: 5, title: 'Клетка и организм — биологические системы (задание с рисунком)', codes: '2.1–2.6, 3.1–3.7', level: 'Б', maxPoints: 1 },
    { taskNum: 6, title: 'Клетка и организм — установление соответствия (с рисунком)', codes: '2.1–2.6, 3.1–3.7', level: 'П', maxPoints: 2 },
    { taskNum: 7, title: 'Клетка, организм, селекция, биотехнология (множественный выбор)', codes: '2.1–2.6, 3.1–3.7', level: 'Б', maxPoints: 2 },
    { taskNum: 8, title: 'Клетка, организм, селекция, биотехнология (последовательность)', codes: '2.1–2.6, 3.1–3.7', level: 'П', maxPoints: 2 },
    { taskNum: 9, title: 'Многообразие организмов: грибы, растения, животные (рисунок)', codes: '4.1–4.5', level: 'Б', maxPoints: 1 },
    { taskNum: 10, title: 'Многообразие организмов: грибы, растения, животные (соответствие)', codes: '4.1–4.5', level: 'П', maxPoints: 2 },
    { taskNum: 11, title: 'Многообразие организмов: грибы, растения, животные (выбор)', codes: '4.1–4.5', level: 'Б', maxPoints: 2 },
    { taskNum: 12, title: 'Основные систематические категории и соподчинённость (последовательность)', codes: '4.1', level: 'Б', maxPoints: 2 },
    { taskNum: 13, title: 'Организм человека и его здоровье (задание с рисунком)', codes: '5.1–5.7', level: 'Б', maxPoints: 1 },
    { taskNum: 14, title: 'Организм человека и его здоровье (установление соответствия)', codes: '5.1–5.7', level: 'П', maxPoints: 2 },
    { taskNum: 15, title: 'Организм человека и его здоровье (множественный выбор)', codes: '5.1–5.7', level: 'Б', maxPoints: 2 },
    { taskNum: 16, title: 'Организм человека и его здоровье (установление последовательности)', codes: '5.1–5.7', level: 'П', maxPoints: 2 },
    { taskNum: 17, title: 'Эволюция живой природы (множественный выбор, работа с текстом)', codes: '6.1–6.5', level: 'Б', maxPoints: 2 },
    { taskNum: 18, title: 'Экосистемы и биосфера (множественный выбор)', codes: '7.1–7.6', level: 'Б', maxPoints: 2 },
    { taskNum: 19, title: 'Эволюция, происхождение человека и экосистемы (соответствие)', codes: '6.1–6.5, 7.1–7.6', level: 'П', maxPoints: 2 },
    { taskNum: 20, title: 'Общебиологические закономерности (работа с таблицей)', codes: '2.2–2.6, 3.1–3.7, 5.1–5.7, 6.1–7.6', level: 'П', maxPoints: 2 },
    { taskNum: 21, title: 'Анализ экспериментальных данных в таблице или на графике (2027: 1 б.)', codes: '1.1–1.3, 2.1–2.6, 4.2–7.6', level: 'Б', maxPoints: 1 },
    { taskNum: 22, title: 'Методология эксперимента: переменные, контроль, нулевая гипотеза', codes: '1.1–7.5', level: 'П', maxPoints: 3 },
    { taskNum: 23, title: 'Анализ экспериментальных данных: выводы и прогнозы', codes: '1.1–7.6', level: 'В', maxPoints: 3 },
    { taskNum: 24, title: 'Задание с изображением биологического объекта (развёрнутый ответ)', codes: '2.1–7.6', level: 'В', maxPoints: 3 },
    { taskNum: 25, title: 'Обобщение знаний о человеке и многообразии организмов', codes: '2.1–2.6, 4.1–4.5, 5.1–5.7', level: 'В', maxPoints: 3 },
    { taskNum: 26, title: 'Обобщение знаний по общей биологии в новой ситуации (2027: 4 б.)', codes: '2.1–2.6, 3.1–3.7, 6.1–7.6', level: 'В', maxPoints: 4 },
    { taskNum: 27, title: 'Задачи по цитологии (биосинтез, деление) и эволюции (Харди — Вайнберг)', codes: '2.2–2.6, 6.2', level: 'В', maxPoints: 3 },
    { taskNum: 28, title: 'Генетические задачи на применение знаний в новой ситуации', codes: '3.3', level: 'В', maxPoints: 3 },
  ],
};

export const DEFAULT_CODIFIER_TOPICS: CodifierTopic[] = [
  // Русский язык (Кодификатор ФИПИ ЕГЭ 2027)
  { id: 'cod_rus_27_1', subject: 'russian', section: '1. Текст и смысловой анализ', code: '1.2', title: 'Логико-смысловые отношения и средства связи предложений в тексте', egeTaskNums: '№1, 26', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_2', subject: 'russian', section: '1. Текст и смысловой анализ', code: '1.3', title: 'Функционально-смысловые типы речи (описание, повествование, рассуждение)', egeTaskNums: '№24', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_3', subject: 'russian', section: '1. Текст и смысловой анализ', code: '1.4–1.5', title: 'Смысловая переработка текста и сочинение ЕГЭ (комментарий, позиция, аргументация)', egeTaskNums: '№23, 27', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_4', subject: 'russian', section: '2. Функциональная стилистика', code: '2.1–2.5', title: 'Функциональные стили речи и стилистический анализ текста', egeTaskNums: '№3', level: 'П', status: 'not_started' },
  { id: 'cod_rus_27_5', subject: 'russian', section: '3. Нормы языка, фонетика и лексика', code: '3.2.3', title: 'Орфоэпические нормы современного русского языка (ударение)', egeTaskNums: '№4', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_6', subject: 'russian', section: '3. Нормы языка, фонетика и лексика', code: '3.3.1', title: 'Лексическое значение слова, синонимы, антонимы, фразеологизмы', egeTaskNums: '№2, 25', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_7', subject: 'russian', section: '3. Нормы языка, фонетика и лексика', code: '3.3.3', title: 'Лексические нормы: паронимы, плеоназм, тавтология, сочетаемость', egeTaskNums: '№5–6', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_8', subject: 'russian', section: '3. Нормы языка, фонетика и лексика', code: '3.2.2, 3.3.2, 3.6.2', title: 'Изобразительно-выразительные средства языка (тропы и фигуры речи)', egeTaskNums: '№22', level: 'П', status: 'not_started' },
  { id: 'cod_rus_27_9', subject: 'russian', section: '3. Морфология и синтаксис', code: '3.4.2, 3.5.2–3.5.6', title: 'Морфологические и словообразовательные нормы частей речи', egeTaskNums: '№7', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_10', subject: 'russian', section: '3. Морфология и синтаксис', code: '3.6.3–3.6.7', title: 'Синтаксические нормы (согласование, управление, однородные, причастный/деепричастный обороты)', egeTaskNums: '№8', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_11', subject: 'russian', section: '3.7. Орфография', code: '3.7.2', title: 'Правописание гласных и согласных в корне слова', egeTaskNums: '№9', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_12', subject: 'russian', section: '3.7. Орфография', code: '3.7.3–3.7.4', title: 'Правописание приставок, Ъ и Ь, Ы–И после приставок', egeTaskNums: '№10', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_13', subject: 'russian', section: '3.7. Орфография', code: '3.7.5, 3.7.8', title: 'Правописание суффиксов и личных окончаний глаголов / причастий', egeTaskNums: '№11–12', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_14', subject: 'russian', section: '3.7. Орфография', code: '3.7.7', title: 'Правописание НЕ и НИ с различными частями речи', egeTaskNums: '№13', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_15', subject: 'russian', section: '3.7. Орфография', code: '3.7.9', title: 'Слитное, дефисное и раздельное написание слов', egeTaskNums: '№14', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_16', subject: 'russian', section: '3.7. Орфография', code: '3.7.6', title: 'Правописание -Н- и -НН- в разных частях речи', egeTaskNums: '№15', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_17', subject: 'russian', section: '3.8. Пунктуация', code: '3.8.4, 3.8.7', title: 'Знаки препинания при однородных членах и в ССП', egeTaskNums: '№16', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_18', subject: 'russian', section: '3.8. Пунктуация', code: '3.8.5', title: 'Знаки препинания при обособленных членах предложения', egeTaskNums: '№17', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_19', subject: 'russian', section: '3.8. Пунктуация', code: '3.8.6', title: 'Знаки препинания при вводных словах, обращениях, междометиях', egeTaskNums: '№18', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_20', subject: 'russian', section: '3.8. Пунктуация', code: '3.8.7–3.8.8', title: 'Знаки препинания в СПП и сложных предложениях с разными видами связи', egeTaskNums: '№19–20', level: 'Б', status: 'not_started' },
  { id: 'cod_rus_27_21', subject: 'russian', section: '3.8. Пунктуация', code: '3.8.1', title: 'Пунктуационный анализ текста (тире, двоеточие, запятая)', egeTaskNums: '№21', level: 'П', status: 'not_started' },

  // Профильная математика (Кодификатор ФИПИ ЕГЭ 2027)
  { id: 'cod_math_27_1', subject: 'math', section: '1. Числа и вычисления', code: '1.1–1.2', title: 'Целые числа, делимость, остатки и теория чисел', egeTaskNums: '№19', level: 'В', status: 'not_started' },
  { id: 'cod_math_27_2', subject: 'math', section: '1. Числа и вычисления', code: '1.3–1.8', title: 'Степени, корни, логарифмы и тригонометрические преобразования', egeTaskNums: '№7', level: 'Б', status: 'not_started' },
  { id: 'cod_math_27_3', subject: 'math', section: '2. Уравнения и неравенства', code: '2.1', title: 'Текстовые задачи (движение, работа, проценты, смеси)', egeTaskNums: '№10', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_4', subject: 'math', section: '2. Уравнения и неравенства', code: '2.1–2.4', title: 'Рациональные, иррациональные, показательные, логарифмические и тригонометрические уравнения', egeTaskNums: '№6, 13', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_5', subject: 'math', section: '2. Уравнения и неравенства', code: '2.5–2.9', title: 'Неравенства: метод интервалов, метод рационализации, прикладные модели', egeTaskNums: '№9, 15', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_6', subject: 'math', section: '2. Уравнения и неравенства', code: '2.10, 3.2', title: 'Уравнения, неравенства и системы с параметром', egeTaskNums: '№18', level: 'В', status: 'not_started' },
  { id: 'cod_math_27_7', subject: 'math', section: '3. Функции, графики и финансы', code: '3.1–3.5', title: 'Исследование и чтение графиков элементарных функций', egeTaskNums: '№11', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_8', subject: 'math', section: '3. Функции, графики и финансы', code: '3.7', title: 'Числовые последовательности и прогрессии', egeTaskNums: '№19', level: 'В', status: 'not_started' },
  { id: 'cod_math_27_9', subject: 'math', section: '3. Функции, графики и финансы', code: '3.8', title: 'Экономические задачи: аннуитет, дифференцированные платежи, оптимизация', egeTaskNums: '№16', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_10', subject: 'math', section: '4. Математический анализ', code: '4.1–4.3', title: 'Производная, касательная, первообразная, экстремумы и наибольшее/наименьшее', egeTaskNums: '№8, 12', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_11', subject: 'math', section: '6. Вероятность и статистика', code: '6.1–6.3', title: 'Классическая вероятность и теоремы о вероятностях сложных событий', egeTaskNums: '№4–5', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_12', subject: 'math', section: '7. Геометрия', code: '7.1', title: 'Планиметрия: треугольники, четырёхугольники, окружности, доказательство и счёт', egeTaskNums: '№1, 17', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_13', subject: 'math', section: '7. Геометрия', code: '7.2–7.4', title: 'Стереометрия: объёмы, площади, углы, расстояния и сечения многогранников', egeTaskNums: '№3, 14', level: 'П', status: 'not_started' },
  { id: 'cod_math_27_14', subject: 'math', section: '7. Геометрия', code: '7.5', title: 'Векторы и координаты на плоскости и в пространстве', egeTaskNums: '№2, 14', level: 'Б', status: 'not_started' },

  // Биология (Кодификатор ФИПИ ЕГЭ 2027)
  { id: 'cod_bio_27_1', subject: 'biology', section: '1. Биология как наука. Живые системы', code: '1.1', title: 'Современная биология — комплексная наука, биологические дисциплины и практическое значение', egeTaskNums: '№1, 21–23', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_2', subject: 'biology', section: '1. Биология как наука. Живые системы', code: '1.2', title: 'Свойства живых систем и уровни организации живой природы', egeTaskNums: '№1, 21–23', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_3', subject: 'biology', section: '1. Биология как наука. Живые системы', code: '1.3', title: 'Методы биологии: наблюдение, измерение, эксперимент, переменные, нулевая гипотеза', egeTaskNums: '№1–2, 21–23', level: 'П', status: 'not_started' },

  { id: 'cod_bio_27_4', subject: 'biology', section: '2. Клетка как биологическая система', code: '2.1', title: 'Клеточная теория, методы цитологии (микроскопия, центрифугирование, меченые атомы)', egeTaskNums: '№5–8, 24', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_5', subject: 'biology', section: '2. Клетка как биологическая система', code: '2.2', title: 'Химический состав клетки: вода, минеральные соли, белки, углеводы, липиды, ДНК, РНК, АТФ', egeTaskNums: '№3, 5–8, 27', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_6', subject: 'biology', section: '2. Клетка как биологическая система', code: '2.3', title: 'Прокариоты и эукариоты: мембрана, транспорт веществ, органоиды, ядро, сравнение клеток', egeTaskNums: '№3, 5–8, 24–26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_7', subject: 'biology', section: '2. Клетка как биологическая система', code: '2.4', title: 'Метаболизм клетки: ферменты, фотосинтез, хемосинтез, брожение и энергетический обмен', egeTaskNums: '№5–8, 20, 26–27', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_8', subject: 'biology', section: '2. Клетка как биологическая система', code: '2.5', title: 'Реакции матричного синтеза: генетический код, транскрипция, трансляция, оперон, вирусы', egeTaskNums: '№3, 5–8, 27', level: 'В', status: 'not_started' },
  { id: 'cod_bio_27_9', subject: 'biology', section: '2. Клетка как биологическая система', code: '2.6', title: 'Клеточный цикл: интерфаза, репликация ДНК, кариотип и митоз', egeTaskNums: '№3, 5–8, 24, 27', level: 'В', status: 'not_started' },

  { id: 'cod_bio_27_10', subject: 'biology', section: '3. Организм как биологическая система', code: '3.1', title: 'Размножение и онтогенез: мейоз, гаметогенез, эмбриогенез и жизненные циклы растений', egeTaskNums: '№5–8, 24, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_11', subject: 'biology', section: '3. Организм как биологическая система', code: '3.2', title: 'Основные понятия и символика генетики, методы генетики (гибридологический, цитологический)', egeTaskNums: '№4–8', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_12', subject: 'biology', section: '3. Организм как биологическая система', code: '3.3', title: 'Законы Менделя, сцепление генов (Т. Морган), генетика пола, взаимодействие генов', egeTaskNums: '№4, 28', level: 'В', status: 'not_started' },
  { id: 'cod_bio_27_13', subject: 'biology', section: '3. Организм как биологическая система', code: '3.4', title: 'Модификационная, комбинативная и мутационная изменчивость, закон Вавилова', egeTaskNums: '№5–8, 20, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_14', subject: 'biology', section: '3. Организм как биологическая система', code: '3.5', title: 'Генетика человека: методы изучения, кариотип и наследственные болезни', egeTaskNums: '№5–8, 20', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_15', subject: 'biology', section: '3. Организм как биологическая система', code: '3.6', title: 'Селекция растений, животных и микроорганизмов: центры Вавилова, отбор, полиплоидия, гетерозис', egeTaskNums: '№7–8, 20, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_16', subject: 'biology', section: '3. Организм как биологическая система', code: '3.7', title: 'Биотехнология: микробиологический синтез, клеточная и генная инженерия, клонирование', egeTaskNums: '№7–8, 20, 26', level: 'П', status: 'not_started' },

  { id: 'cod_bio_27_17', subject: 'biology', section: '4. Система и многообразие органического мира', code: '4.1', title: 'Систематика, бактерии, археи, грибы, протисты и таксисы одноклеточных', egeTaskNums: '№9–12, 24–25', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_18', subject: 'biology', section: '4. Система и многообразие органического мира', code: '4.2', title: 'Многоклеточные растения и растительные ткани (образовательная, покровная, проводящая и др.)', egeTaskNums: '№9–11, 24–25', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_19', subject: 'biology', section: '4. Система и многообразие органического мира', code: '4.3', title: 'Вегетативные и генеративные органы растений, транспорт воды, тропизмы и настии', egeTaskNums: '№9–11, 24–25', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_20', subject: 'biology', section: '4. Система и многообразие органического мира', code: '4.4', title: 'Многоклеточные животные и ткани животных (эпителиальная, соединительная, мышечная, нервная)', egeTaskNums: '№9–11, 24–25', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_21', subject: 'biology', section: '4. Система и многообразие органического мира', code: '4.5', title: 'Органы и системы органов беспозвоночных и позвоночных животных, эволюция систем', egeTaskNums: '№9–11, 24–25', level: 'В', status: 'not_started' },

  { id: 'cod_bio_27_22', subject: 'biology', section: '5. Организм человека и его здоровье', code: '5.1', title: 'Нервная и эндокринная системы человека: рефлекторная дуга, отделы мозга, гормоны', egeTaskNums: '№13–16, 20, 25', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_23', subject: 'biology', section: '5. Организм человека и его здоровье', code: '5.2', title: 'Иммунная система человека: клеточный и гуморальный иммунитет, вакцины и сыворотки', egeTaskNums: '№13–16, 25', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_24', subject: 'biology', section: '5. Организм человека и его здоровье', code: '5.3', title: 'Кровеносная система и кровь человека: сердце, круги кровообращения, регуляция', egeTaskNums: '№13–16, 24–25', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_25', subject: 'biology', section: '5. Организм человека и его здоровье', code: '5.4', title: 'Дыхательная система человека: газообмен, регуляция дыхания и дыхательные объёмы', egeTaskNums: '№13–16, 24–25', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_26', subject: 'biology', section: '5. Организм человека и его здоровье', code: '5.5', title: 'Пищеварительная система человека: отделы ЖКТ, железы, ферменты и всасывание', egeTaskNums: '№13–16, 24–25', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_27', subject: 'biology', section: '5. Организм человека и его здоровье', code: '5.6', title: 'Кожа, терморегуляция и выделительная система: почки, нефрон и образование мочи', egeTaskNums: '№13–16, 24–25', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_28', subject: 'biology', section: '5. Организм человека и его здоровье', code: '5.7', title: 'Опорно-двигательная система человека: скелет, соединения костей и работа мышц', egeTaskNums: '№13–16, 24–25', level: 'Б', status: 'not_started' },

  { id: 'cod_bio_27_29', subject: 'biology', section: '6. Теория эволюции. Развитие жизни на Земле', code: '6.1', title: 'Дарвинизм и синтетическая теория эволюции (СТЭ)', egeTaskNums: '№17, 19–20, 26', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_30', subject: 'biology', section: '6. Теория эволюции. Развитие жизни на Земле', code: '6.2', title: 'Популяция, закон Харди — Вайнберга, движущие силы эволюции, формы отбора и видообразование', egeTaskNums: '№17, 19–20, 26–27', level: 'В', status: 'not_started' },
  { id: 'cod_bio_27_31', subject: 'biology', section: '6. Теория эволюции. Развитие жизни на Земле', code: '6.3', title: 'Макроэволюция и доказательства эволюции: переходные формы, гомологичные и аналогичные органы', egeTaskNums: '№17, 19–20, 24, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_32', subject: 'biology', section: '6. Теория эволюции. Развитие жизни на Земле', code: '6.4', title: 'Гипотезы происхождения жизни (Опарин, Миллер — Юри), геохронология, эры и ароморфозы', egeTaskNums: '№17, 19–20, 24, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_33', subject: 'biology', section: '6. Теория эволюции. Развитие жизни на Земле', code: '6.5', title: 'Антропогенез: движущие силы, стадии эволюции человека и единство человеческих рас', egeTaskNums: '№17, 19–20, 26', level: 'Б', status: 'not_started' },

  { id: 'cod_bio_27_34', subject: 'biology', section: '7. Экосистемы и присущие им закономерности', code: '7.1', title: 'Задачи и методы экологии: полевые наблюдения, эксперименты и мониторинг', egeTaskNums: '№18–21', level: 'Б', status: 'not_started' },
  { id: 'cod_bio_27_35', subject: 'biology', section: '7. Экосистемы и присущие им закономерности', code: '7.2', title: 'Экологические факторы (правило минимума Либиха), среды обитания и биотические связи', egeTaskNums: '№18–20, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_36', subject: 'biology', section: '7. Экосистемы и присущие им закономерности', code: '7.3', title: 'Популяции: динамика численности, r/K-стратегии, экологическая ниша', egeTaskNums: '№18–20, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_37', subject: 'biology', section: '7. Экосистемы и присущие им закономерности', code: '7.4', title: 'Экосистемы (Тенсли), трофические уровни, экологические пирамиды, сукцессии и агроценозы', egeTaskNums: '№3, 18–20, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_38', subject: 'biology', section: '7. Экосистемы и присущие им закономерности', code: '7.5', title: 'Биосфера (В. И. Вернадский), круговороты углерода и азота, биомы суши', egeTaskNums: '№18–20, 26', level: 'П', status: 'not_started' },
  { id: 'cod_bio_27_39', subject: 'biology', section: '7. Экосистемы и присущие им закономерности', code: '7.6', title: 'Экологические кризисы, антропогенное воздействие и охрана биоразнообразия', egeTaskNums: '№18–21, 26', level: 'Б', status: 'not_started' },
];
