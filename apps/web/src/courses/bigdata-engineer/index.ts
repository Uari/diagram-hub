import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { BigDataLab } from './BigDataLab';
import { bigdataStage0_1 } from './stage0_1';
import { bigdataStage2_3 } from './stage2_3';
import { bigdataStage4_5 } from './stage4_5';
import { bigdataStage6_7 } from './stage6_7';

const modules: CourseModule[] = [
  ...bigdataStage0_1,
  ...bigdataStage2_3,
  ...bigdataStage4_5,
  ...bigdataStage6_7
];

const references: ReferenceItem[] = [
  {
    cat: '공식 출제기준',
    stage: '전 과정',
    year: '2024',
    authors: '한국데이터산업진흥원 (K-DATA)',
    title: '국가기술자격 빅데이터분석기사 필기(4과목) · 실기(작업형 1·2·3유형) 공식 출제기준',
    venue: 'K-DATA 데이터자격검정',
    note: '빅데이터 분석 기획 · 탐색 · 모델링 · 결과 해석 4대 필기 과목과 Python/R CBT 실기 작업형 평가 기준 원전.'
  },
  {
    cat: '공공 가이드라인',
    stage: 'Stage 0 · 1',
    year: '2024',
    authors: '개인정보보호위원회 · 한국인터넷진흥원(KISA)',
    title: '가명정보 처리 가이드라인 (개정판)',
    venue: '개인정보보호위원회',
    note: '가명·익명정보 법적 구분, 5대 비식별 조치 기법, k-익명성·l-다양성·t-근접성 실무 적용 표준 지침.'
  },
  {
    cat: '핵심 교과서',
    stage: 'Stage 2 · 4 · 7',
    year: '2020',
    authors: 'Peter Bruce, Andrew Bruce & Peter Gedeck',
    title: 'Practical Statistics for Data Scientists (2nd ed.)',
    venue: "O'Reilly Media",
    note: '탐색적 데이터 분석(EDA), 표본분포, 가설검정(t·χ²·ANOVA), 회귀·분류 진단을 Python 코드와 직관으로 풀어낸 실무 필독서.'
  },
  {
    cat: '핵심 교과서',
    stage: 'Stage 2 · 3 · 4',
    year: '2023',
    authors: 'Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani & Jonathan Taylor',
    title: 'An Introduction to Statistical Learning with Applications in Python (ISLP)',
    venue: 'Springer',
    note: '편향-분산 트레이드오프, 교차검증, Ridge/Lasso, 의사결정나무·배깅·부스팅, SVM, PCA, 군집분석의 세계 표준 통계학습 교과서.'
  },
  {
    cat: '표준 방법론',
    stage: 'Stage 1',
    year: '2000',
    authors: 'Pete Chapman, Julian Clinton, Randy Kerber et al.',
    title: 'CRISP-DM 1.0: Step-by-Step Data Mining Guide',
    venue: 'CRISP-DM Consortium',
    note: '업무 이해 → 데이터 이해 → 데이터 준비 → 모델링 → 평가 → 전개 6단계 순환 구조와 4레벨 계층을 정립한 산업 표준.'
  },
  {
    cat: '핵심 논문',
    stage: 'Stage 2',
    year: '2002',
    authors: 'Nitesh V. Chawla, Kevin W. Bowyer, Lawrence O. Hall & W. Philip Kegelmeyer',
    title: 'SMOTE: Synthetic Minority Over-sampling Technique',
    venue: 'Journal of Artificial Intelligence Research (JAIR) Vol. 16',
    note: '불균형 분류에서 소수 클래스의 k-최근접 이웃 선분 위에 합성 표본을 생성해 과적합을 줄이는 표준 오버샘플링 원전.'
  },
  {
    cat: '핵심 논문',
    stage: 'Stage 3 · 6',
    year: '2001',
    authors: 'Leo Breiman',
    title: 'Random Forests',
    venue: 'Machine Learning Vol. 45, No. 1',
    note: '부트스트랩 배깅과 노드별 무작위 피처 선택, OOB 검증을 결합해 실기 2유형 만능 베이스라인의 이론을 세운 논문.'
  },
  {
    cat: '핵심 논문',
    stage: 'Stage 3 · 6',
    year: '2016',
    authors: 'Tianqi Chen & Carlos Guestrin',
    title: 'XGBoost: A Scalable Tree Boosting System (및 Ke et al., 2017 LightGBM)',
    venue: 'ACM SIGKDD 2016 / NeurIPS 2017',
    note: '정형 데이터 경진대회와 실기 2유형을 지배하는 규제 기반 그레디언트 부스팅(Level-wise vs Leaf-wise) 핵심 원전.'
  },
  {
    cat: '공식 문서',
    stage: 'Stage 5',
    year: '2025',
    authors: 'The Pandas Development Team',
    title: 'Pandas Official User Guide (Indexing, GroupBy, Time Series, Missing Data)',
    venue: 'pandas.pydata.org',
    note: '실기 1유형 30점 공략의 모든 문법(loc/iloc, quantile, fillna, groupby/transform, to_datetime, .str) 공식 레퍼런스.'
  },
  {
    cat: '공식 문서',
    stage: 'Stage 6 · 7',
    year: '2025',
    authors: 'Scikit-learn · SciPy · Statsmodels Contributors',
    title: 'Scikit-learn, SciPy.stats & Statsmodels Formula API Official Documentation',
    venue: 'scikit-learn.org · docs.scipy.org · statsmodels.org',
    note: '실기 2유형 ML 파이프라인(predict_proba · roc_auc_score · f1_score)과 3유형 통계 검정(ttest · chi2_contingency · ols · logit) 공식 명세.'
  }
];

export const bigdataCourse: CoursePlugin = {
  manifest: getCourseManifest('bigdata-engineer')!,
  modules,
  references,
  LabComponent: BigDataLab
};
