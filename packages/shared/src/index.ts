export type CourseMode = 'diagram' | 'english';

export interface CourseCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  accent: string;
}

export interface CourseManifest {
  id: string;
  categoryId: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  badge: string;
  accent: string;
  mode: CourseMode;
  labLabel: string;
  roadmapLabel: string;
  searchPlaceholder: string;
  unitCount: number;
  moduleCount: number;
}

export interface HudChip {
  label: string;
  value: string;
  level?: 'good' | 'warn' | 'bad' | 'neutral';
}

export interface DiagramBanner {
  type: 'wall';
  x: number;
  y1: number;
  y2: number;
  label: string;
  tone: 'red' | 'green';
}

export interface EquityChartSeries {
  label: string;
  color: string;
  dashed?: boolean;
  points: number[];
}

export interface BarChartItem {
  label: string;
  value: number;
  color: string;
}

export type DiagramChart =
  | { type: 'equity'; series: EquityChartSeries[] }
  | { type: 'bars'; items: BarChartItem[] };

export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: string;
  faded?: boolean;
  pulse?: boolean | 'bad';
  title: string;
  sub?: string;
  badge?: string;
  badgeTone?: string;
  lines?: string[];
  chart?: DiagramChart;
}

export interface DiagramWire {
  id: string;
  d: string;
  style?: 'normal' | 'ok' | 'bad' | 'warn' | 'muted';
  label?: string;
  labelX?: number;
  labelY?: number;
}

export interface DiagramPacket {
  wire: string;
  kind: 'data' | 'signal' | 'ok' | 'warn' | 'bad' | 'meta';
  count?: number;
  speed?: number;
}

export interface DiagramSpec {
  banners?: DiagramBanner[];
  nodes?: DiagramNode[];
  wires?: DiagramWire[];
  packets?: DiagramPacket[];
}

export interface DialogueLine {
  speaker: string;
  role: 'A' | 'B';
  en: string;
  ko: string;
  keyPhrase?: string;
  tip?: string;
}

export interface EnglishPattern {
  pattern: string;
  meaning: string;
  examples: { en: string; ko: string }[];
}

export interface EnglishQuiz {
  promptKo: string;
  context?: string;
  blankEn: string;
  answer: string;
  options: string[];
  explanation: string;
}

export interface EnglishStepData {
  situation: string;
  level: string;
  lines: DialogueLine[];
  patterns: EnglishPattern[];
  quiz?: EnglishQuiz;
}

export interface StepCallout {
  tone: string;
  icon: string;
  title: string;
  text: string;
}

export interface StepChange {
  type: 'add' | 'del' | 'mod';
  text: string;
}

export interface GlossaryTerm {
  term: string;
  easy: string;
  analogy?: string;
  examTip?: string;
}

export interface LessonStep {
  short: string;
  badge?: string;
  badgeTone?: string;
  title: string;
  body: string;
  callout?: StepCallout;
  glossary?: GlossaryTerm[];
  changes?: StepChange[];
  paper?: string;
  hud?: HudChip[];
  diagram?: DiagramSpec;
  english?: EnglishStepData;
}

export interface LessonTag {
  text: string;
  tone: string;
}

export interface LessonLegend {
  kind: string;
  label: string;
}

export interface Lesson {
  id: string;
  unit?: string;
  title: string;
  subtitle: string;
  tags: LessonTag[];
  goals: string[];
  legend: LessonLegend[];
  steps: LessonStep[];
}

export interface CourseModule {
  id: string;
  code: string;
  title: string;
  color: string;
  lessons: Lesson[];
}

export interface ReferenceItem {
  cat: string;
  stage: string;
  year: string;
  authors: string;
  title: string;
  venue: string;
  note: string;
  url?: string;
}

export interface UserProfile {
  id: number;
  username: string;
  displayName: string;
  createdAt: string;
}

export interface BookmarkItem {
  id: string;
  courseId: string;
  lessonId: string;
  stepIdx: number;
  title: string;
  createdAt: string;
}

export interface NoteItem {
  courseId: string;
  lessonId: string;
  content: string;
  updatedAt: string;
}

export interface LastVisited {
  courseId: string;
  lessonId: string;
  stepIdx: number;
  updatedAt: string;
}

export interface SyncState {
  completed: Record<string, string[]>;
  bookmarks: BookmarkItem[];
  notes: Record<string, NoteItem>;
  lastVisited: LastVisited | null;
}
