import type { CourseManifest, CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { DataAnalystLab } from './DataAnalystLab';
import { daStage0_1 } from './stage0_1';
import { daStage2_3 } from './stage2_3';
import { daStage4_5 } from './stage4_5';
import { daStage6_7 } from './stage6_7';
import { daStage8_9 } from './stage8_9';

const FALLBACK_MANIFEST: CourseManifest = {
  id: 'data-analyst',
  categoryId: 'data',
  title: '데이터 분석가 마스터 코스',
  shortTitle: 'Data Analyst',
  subtitle: '초보 사고방식·SQL·Python·통계·A/B 테스트부터 인과추론·모델링·DW·스토리텔링까지 40유닛 완결 코스',
  description:
    'MECE 문제 정의, AARRR·퍼널·코호트·LTV/CAC, 분석 SQL(윈도우·세션화·비용최적화), Pandas EDA, 실무 통계·부트스트랩, Kohavi A/B 테스트(SRM·MDE·CUPED), Pearl 인과추론(DAG·PSM·DiD·RDD·IV), 이탈 ROI 모델링, Kimball 스타 스키마·dbt·시각화 스토리텔링까지 10모듈 40유닛과 3종 실시간 실험실을 담았습니다.',
  badge: '40유닛 완결',
  accent: '#0d9488',
  mode: 'diagram',
  labLabel: '데이터 분석 실험실',
  roadmapLabel: '로드맵 & 문헌',
  searchPlaceholder: 'A/B 테스트, SRM, CUPED, 심슨의 역설, 윈도우 함수, DiD, LTV/CAC, 스타 스키마…',
  moduleCount: 10,
  unitCount: 40
};

const modules: CourseModule[] = [
  ...daStage0_1,
  ...daStage2_3,
  ...daStage4_5,
  ...daStage6_7,
  ...daStage8_9
];

const references: ReferenceItem[] = [
  {
    cat: '실험 설계 바이블',
    stage: 'Stage 0 · 5',
    year: '2020',
    authors: 'Ron Kohavi, Diane Tang, Ya Xu',
    title: 'Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing',
    venue: 'Cambridge University Press',
    note: 'Microsoft·Google·LinkedIn 실험 플랫폼 총괄들이 집대성한 온라인 A/B 테스트(SRM, MDE, Peeking, 간섭, OEC) 세계 표준서.'
  },
  {
    cat: '실무 통계 필독서',
    stage: 'Stage 3 · 4',
    year: '2020',
    authors: 'Peter Bruce, Andrew Bruce, Peter Gedeck',
    title: 'Practical Statistics for Data Scientists (2nd ed.)',
    venue: "O'Reilly Media",
    note: '강건 추정치(중앙값·IQR), 표집 분포, 부트스트래핑, 가설검정, 회귀·분류 실무 통계를 Python/R 중심으로 명쾌하게 정리.'
  },
  {
    cat: '시각화 · 스토리텔링',
    stage: 'Stage 8',
    year: '2015',
    authors: 'Cole Nussbaumer Knaflic',
    title: 'Storytelling with Data: A Data Visualization Guide for Business Professionals',
    venue: 'Wiley',
    note: '차트 정크 제거, 전주의적 속성(Gray + 1 Accent), 결론형 제목, 경영진 설득 스토리텔링의 글로벌 표준 필독서.'
  },
  {
    cat: '데이터 웨어하우스',
    stage: 'Stage 8',
    year: '2013',
    authors: 'Ralph Kimball, Margy Ross',
    title: 'The Data Warehouse Toolkit: The Definitive Guide to Dimensional Modeling (3rd ed.)',
    venue: 'Wiley',
    note: '그레인 선언, Fact & Dimension 스타 스키마, SCD Type 2 이력 관리 등 현대 분석 데이터 마트 모델링의 원전.'
  },
  {
    cat: '인과추론 원전',
    stage: 'Stage 0 · 6',
    year: '2018',
    authors: 'Judea Pearl, Dana Mackenzie',
    title: 'The Book of Why: The New Science of Cause and Effect',
    venue: 'Basic Books',
    note: '인과 사다리(관찰·개입·반사실), DAG(Fork·Chain·Collider), 심슨의 역설을 대중과 분석가 눈높이로 풀어낸 튜링상 수상자 명저.'
  },
  {
    cat: '프로덕트 지표 · 그로스',
    stage: 'Stage 0 · 1',
    year: '2013',
    authors: 'Alistair Croll, Benjamin Yoskovitz',
    title: 'Lean Analytics: Use Data to Build a Better Startup Faster',
    venue: "O'Reilly Media",
    note: '허영 지표 vs 실행 가능 지표, OMTM, 코호트·퍼널·비즈니스 모델별 핵심 지표 설계의 고전.'
  },
  {
    cat: '통계적 머신러닝',
    stage: 'Stage 7',
    year: '2023',
    authors: 'Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani, Jonathan Taylor',
    title: 'An Introduction to Statistical Learning with Applications in Python (ISLP)',
    venue: 'Springer',
    note: '선형/로지스틱 회귀, VIF 다중공선성, 규제(Ridge/Lasso), 트리 앙상블, PCA·군집분석의 최고 권위 통계학습 교과서.'
  },
  {
    cat: '분석 SQL 실전서',
    stage: 'Stage 2',
    year: '2021',
    authors: 'Cathy Tanimura',
    title: 'SQL for Data Analysis: Advanced Techniques for Transforming Data into Insights',
    venue: "O'Reilly Media",
    note: 'Fan-out 방어, 윈도우 함수, 시계열 이동평균, 코호트 리텐션·퍼널·세션화 실무 분석 SQL 패턴 총정리.'
  },
  {
    cat: '핵심 논문 (CUPED)',
    stage: 'Stage 5',
    year: '2013',
    authors: 'Alex Deng, Ya Xu, Ron Kohavi, Toby Walker',
    title: 'Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data',
    venue: 'ACM WSDM 2013',
    note: '실험 전 과거 지표를 공변량으로 활용해 편향 없이 분산을 30~50% 절감하는 Microsoft CUPED 원전 논문.'
  },
  {
    cat: '핵심 논문 (SRM)',
    stage: 'Stage 5',
    year: '2019',
    authors: 'Aleksander Fabijan, Jayant Gupchup, Somit Gupta, Jeff Omhover, Wen Qin, Lukas Vermeer, Pavel Dmitriev',
    title: 'Diagnosing Sample Ratio Mismatch in Online Controlled Experiments: A Taxonomy and Rules of Thumb',
    venue: 'ACM KDD 2019',
    note: '온라인 실험에서 SRM 발생 원인 분류, 카이제곱 탐지 기준(p < 0.001), 디버깅 절차를 체계화한 실무 핵심 논문.'
  },
  {
    cat: '준실험 · 계량경제',
    stage: 'Stage 6',
    year: '2021',
    authors: 'Scott Cunningham',
    title: 'Causal Inference: The Mixtape',
    venue: 'Yale University Press',
    note: '잠재결과, DAG, PSM/IPW, 이중차분법(DiD), 합성 대조군, 회귀불연속설계(RDD), 도구변수(IV)를 코드와 함께 다룬 현대 표준서.'
  },
  {
    cat: '시계열 예측 교과서',
    stage: 'Stage 7',
    year: '2021',
    authors: 'Rob J. Hyndman, George Athanasopoulos',
    title: 'Forecasting: Principles and Practice (3rd ed., FPP3)',
    venue: 'OTexts',
    note: 'STL 시계열 분해, TimeSeriesSplit 전진 검증, ARIMA·지수평활·예측 구간 평가의 전 세계 1위 시계열 교과서.'
  },
  {
    cat: '비즈니스 ML · ROI',
    stage: 'Stage 7 · 9',
    year: '2013',
    authors: 'Foster Provost, Tom Fawcett',
    title: 'Data Science for Business: What You Need to Know about Data Mining and Data-Analytic Thinking',
    venue: "O'Reilly Media",
    note: '기대값 프레임워크, 비용-편익 행렬 기반 분류 임계치 최적화, 비즈니스 문제의 데이터 과학 번역을 다룬 명저.'
  },
  {
    cat: '핵심 성명 (p-value)',
    stage: 'Stage 4',
    year: '2016',
    authors: 'Ronald L. Wasserstein, Nicole A. Lazar',
    title: 'The ASA Statement on p-Values: Context, Process, and Purpose',
    venue: 'The American Statistician Vol. 70 No. 2',
    note: '미국통계학회(ASA)가 p-value의 6대 오해를 공식 교정하고 신뢰구간·효과 크기·실질적 유의성 병기를 권고한 성명서.'
  }
];

export const dataAnalystCourse: CoursePlugin = {
  manifest: getCourseManifest('data-analyst') ?? FALLBACK_MANIFEST,
  modules,
  references,
  LabComponent: DataAnalystLab
};
