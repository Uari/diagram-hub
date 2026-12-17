import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { AdpLab } from './AdpLab';
import { adpStage0_1 } from './stage0_1';
import { adpStage2_3 } from './stage2_3';
import { adpStage4_5 } from './stage4_5';
import { adpStage6_7 } from './stage6_7';
import { adpStage8_9 } from './stage8_9';

const modules: CourseModule[] = [
  ...adpStage0_1,
  ...adpStage2_3,
  ...adpStage4_5,
  ...adpStage6_7,
  ...adpStage8_9
];

const references: ReferenceItem[] = [
  {
    cat: '공식 수험서',
    stage: '전 과정 (1~5과목)',
    year: '2024',
    authors: '한국데이터산업진흥원 (K-DATA)',
    title: '국가공인 데이터 분석 전문가(ADP) 가이드 & 공식 출제기준',
    venue: '한국데이터산업진흥원 (K-DATA)',
    note: 'ADP 필기 5과목(데이터 이해·처리기술·분석기획·데이터분석·시각화, 70점 합격) 및 CBT 실기(75점 합격) 공식 기준 원전.'
  },
  {
    cat: '핵심 교과서',
    stage: 'Stage 2 · 3 · 4 · 6 · 8',
    year: '2023',
    authors: 'Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani & Jonathan Taylor',
    title: 'An Introduction to Statistical Learning with Applications in Python (ISLP)',
    venue: 'Springer',
    note: '회귀 진단·다중공선성·Ridge/Lasso·판별분석(LDA/QDA)·의사결정나무·앙상블·PCA·군집분석을 Python 코드와 함께 정립한 표준 교과서.'
  },
  {
    cat: '심화 교과서',
    stage: 'Stage 4 · 6 · 8',
    year: '2009',
    authors: 'Trevor Hastie, Robert Tibshirani & Jerome Friedman',
    title: 'The Elements of Statistical Learning: Data Mining, Inference, and Prediction (2nd ed.)',
    venue: 'Springer',
    note: '편향-분산 분해, 정규화(L1/L2/ElasticNet), 부스팅, 스태킹, 커널 방법론의 수리적 토대를 정립한 머신러닝 고전.'
  },
  {
    cat: '실무 통계서',
    stage: 'Stage 2 · 3 · 7 · 9',
    year: '2020',
    authors: 'Peter Bruce, Andrew Bruce & Peter Gedeck',
    title: 'Practical Statistics for Data Scientists: 50+ Essential Concepts Using R and Python (2nd ed.)',
    venue: "O'Reilly Media",
    note: '표본추출·부트스트랩·신뢰구간·ANOVA·비모수 검정·회귀 진단·불균형 처리를 실기 관점으로 풀어낸 필독서.'
  },
  {
    cat: '시계열 표준서',
    stage: 'Stage 5 · 9',
    year: '2021',
    authors: 'Rob J. Hyndman & George Athanasopoulos',
    title: 'Forecasting: Principles and Practice (3rd ed., FPP3)',
    venue: 'OTexts',
    note: '시계열 분해(STL), 지수평활(Holt-Winters), 정상성(ADF/KPSS), ACF/PACF, ARIMA/SARIMA 및 TimeSeriesSplit 평가의 세계 표준 교과서.'
  },
  {
    cat: '시계열 원전',
    stage: 'Stage 5',
    year: '2015',
    authors: 'George E. P. Box, Gwilym M. Jenkins, Gregory C. Reinsel & Greta M. Ljung',
    title: 'Time Series Analysis: Forecasting and Control (5th ed.)',
    venue: 'Wiley',
    note: 'Box-Jenkins 4단계(식별·추정·진단·예측), ARMA/ARIMA 수리 구조 및 Ljung-Box 백색잡음 잔차 검정의 원전.'
  },
  {
    cat: '핵심 논문',
    stage: 'Stage 6 · 8',
    year: '2016',
    authors: 'Tianqi Chen & Carlos Guestrin (XGBoost) / Guolin Ke et al. (LightGBM, 2017)',
    title: 'XGBoost: A Scalable Tree Boosting System & LightGBM: A Highly Efficient GBDT',
    venue: 'ACM SIGKDD 2016 / NeurIPS 2017',
    note: 'ADP 실기 정형 데이터 예측의 양대 주력 앙상블(Level-wise 규제 vs Leaf-wise 히스토그램 고속 학습) 핵심 논문.'
  },
  {
    cat: 'XAI 원전',
    stage: 'Stage 8',
    year: '2017',
    authors: 'Scott M. Lundberg & Su-In Lee',
    title: 'A Unified Approach to Interpreting Model Predictions (SHAP)',
    venue: 'NeurIPS 2017',
    note: '게임이론 섀플리 값 기반 가법 특성 기여도 분해(TreeExplainer · Beeswarm · Waterfall)로 블랙박스 앙상블 해석의 표준을 세운 논문.'
  },
  {
    cat: '품질·생존 통계',
    stage: 'Stage 3 · 9',
    year: '2019',
    authors: 'Douglas C. Montgomery / E. L. Kaplan & P. Meier (1958) / D. R. Cox (1972)',
    title: 'Introduction to Statistical Quality Control (8th ed.) & Survival Analysis Foundations',
    venue: 'Wiley / JASA / JRSS-B',
    note: 'ADP 실기 특수 통계로 출제되는 공정능력지수(Cp/Cpk)·관리도(SPC) 및 중도절단·Kaplan-Meier·Log-Rank·Cox 비례위험모형 원전.'
  },
  {
    cat: '시각화·공식문서',
    stage: 'Stage 1 · 7 · 8 · 9',
    year: '2025',
    authors: 'Cole Nussbaumer Knaflic (2015) / Scikit-learn · SciPy · Statsmodels Team',
    title: 'Storytelling with Data & Python Statistical/ML Official Documentation',
    venue: 'Wiley · scikit-learn.org · docs.scipy.org · statsmodels.org',
    note: 'ADP 5과목 시각화 원칙과 실기 오픈북 CBT 필수 API(ColumnTransformer · ImbPipeline · scipy.stats · SARIMAX · anova_lm) 공식 명세.'
  }
];

export const adpCourse: CoursePlugin = {
  manifest: getCourseManifest('adp')!,
  modules,
  references,
  LabComponent: AdpLab
};
