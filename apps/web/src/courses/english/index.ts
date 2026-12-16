import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { EnglishLab } from './EnglishLab';
import { englishStage0_1 } from './stage0_1';
import { englishStage2_3 } from './stage2_3';
import { englishStage4_5 } from './stage4_5';
import { englishStage6_7 } from './stage6_7';

const modules: CourseModule[] = [
  ...englishStage0_1,
  ...englishStage2_3,
  ...englishStage4_5,
  ...englishStage6_7
];

const references: ReferenceItem[] = [
  {
    cat: 'SLA 핵심 이론',
    stage: 'Stage 0 · 2 · 7',
    year: '1982',
    authors: 'Stephen D. Krashen',
    title: 'Principles and Practice in Second Language Acquisition',
    venue: 'Pergamon Press',
    note: '이해 가능한 입력(Comprehensible Input, i+1)과 정의적 여과 가설(Affective Filter)을 정립한 제2언어습득의 고전. 불안감을 낮추고 이해 가능한 상황 대화에 반복 노출될 때 언어 습득이 일어납니다.'
  },
  {
    cat: 'SLA 핵심 이론',
    stage: 'Stage 1 · 3 · 4 · 7',
    year: '1985',
    authors: 'Merrill Swain',
    title: 'Communicative competence: Some roles of comprehensible input and comprehensible output in its development',
    venue: 'In Input in Second Language Acquisition (Newbury House)',
    note: '출력 가설(Output Hypothesis)의 원전. 듣기만으로는 충분하지 않으며, 학습자가 직접 말하고 써 보는 과정(Pushed Output)에서 자신의 빈틈을 인식(Noticing)하고 문법·표현을 내면화합니다.'
  },
  {
    cat: '커리큘럼 설계',
    stage: '전 단계 (Stage 0–7)',
    year: '2007',
    authors: 'I. S. P. Nation',
    title: 'The Four Strands',
    venue: 'Innovation in Language Learning and Teaching, 1(1), 2–13',
    note: '효과적인 언어 학습은 1) 의미 중심 입력 25% 2) 의미 중심 출력 25% 3) 언어 집중 학습(패턴·발음) 25% 4) 유창성 개발(쉬운 표현 빠른 섀도잉) 25%의 네 축을 균형 있게 배분해야 한다는 실증 프레임워크.'
  },
  {
    cat: '섀도잉 실증',
    stage: 'Stage 0 · 7 · Lab 2',
    year: '2016',
    authors: 'Yo Hamada',
    title: 'Shadowing: Who benefits and how?',
    venue: 'Language Teaching Research, 20(1), 35–52',
    note: 'EFL 학습자를 대상으로 섀도잉 훈련이 음소 지각(Bottom-up listening), 연음·강세 리듬, 말하기 유창성에 미치는 효과를 실증 검증한 대표 연구.'
  },
  {
    cat: '청크·어휘 접근',
    stage: 'Stage 0 · 2 · 6',
    year: '1993',
    authors: 'Michael Lewis',
    title: 'The Lexical Approach: The State of ELT and a Way Forward',
    venue: 'Language Teaching Publications',
    note: '단어 하나씩 문법으로 조립하는 방식 대신, 원어민이 통째로 저장해 인출하는 어휘 덩어리(Lexical Chunks · Collocations) 중심 회화 학습의 이론적 토대.'
  },
  {
    cat: '화용론·매너',
    stage: 'Stage 1 · 3 · 5 · 7',
    year: '1987',
    authors: 'Penelope Brown & Stephen C. Levinson',
    title: 'Politeness: Some Universals in Language Usage',
    venue: 'Cambridge University Press',
    note: 'Could you / Would you mind / Would it be possible to / 완곡어법(Hedging)처럼 영어권에서 상대의 부담을 줄이고 협조를 이끌어내는 공손성 이론(Politeness Theory)의 표준 문헌.'
  },
  {
    cat: '국제 표준 척도',
    stage: '전 단계 (A1 → C1)',
    year: '2020',
    authors: 'Council of Europe',
    title: 'Common European Framework of Reference for Languages (CEFR): Companion Volume',
    venue: 'Council of Europe Publishing',
    note: '본 코스의 A1(입문) → A2(기초) → B1(독립 생존·스몰톡) → B2(실무 회의·설득) → C1(완곡어법·즉흥 스피치) 8단계 성장 경로의 기준이 되는 국제 언어 능력 표준.'
  },
  {
    cat: '해외 실전 필독서',
    stage: 'Stage 0–4',
    year: '2019 (5th ed.)',
    authors: 'Raymond Murphy',
    title: 'English Grammar in Use (5th Edition)',
    venue: 'Cambridge University Press',
    note: '전 세계 중급 학습자의 영원한 바이블. 현재완료진행(have been -ing), used to, 조동사 뉘앙스, 기본 동사·구동사의 구어적 쓰임을 직관적 예문으로 정복할 수 있는 필수서.'
  },
  {
    cat: '국내 실전 필독서',
    stage: 'Stage 0–3',
    year: '개정판',
    authors: '백선엽',
    title: '《영어회화 핵심패턴 233》',
    venue: '길벗이지톡',
    note: '한국 학습자가 일상과 여행에서 가장 자주 막히는 문장 뼈대(I\'m thinking of, be supposed to, The thing is 등)를 패턴 교체 훈련으로 입에 붙여 주는 국내 대표 회화 필독서.'
  },
  {
    cat: '비즈니스·즉흥 스피치',
    stage: 'Stage 5–7',
    year: '2023',
    authors: 'Matt Abrahams',
    title: 'Think Faster, Talk Smarter: How to Speak Successfully When You\'re Put on the Spot',
    venue: 'Simon & Schuster',
    note: '스탠퍼드 경영대학원(GSB) 커뮤니케이션 강사의 즉흥 말하기 지침서. Q&A 대응, PREP, What → So What → Now What 등 실전 스피치 구조화 기법을 체계적으로 정리.'
  }
];

export const englishCourse: CoursePlugin = {
  manifest: getCourseManifest('english')!,
  modules,
  references,
  LabComponent: EnglishLab
};
