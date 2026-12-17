import React, { useState } from 'react';

type RegMode = 'ridge' | 'lasso' | 'enet';

interface RegFeature {
  name: string;
  trueBeta: number;
  olsBeta: number;
  role: '핵심 신호' | '보조 신호' | '잡음 변수';
}

const BASE_FEATURES: RegFeature[] = [
  { name: 'X1 · 핵심 신호 (소득)', trueBeta: 4.0, olsBeta: 4.25, role: '핵심 신호' },
  { name: 'X2 · 핵심 신호 (연체이력)', trueBeta: -3.0, olsBeta: -3.22, role: '핵심 신호' },
  { name: 'X3 · 보조 신호 (근속연수)', trueBeta: 1.5, olsBeta: 1.72, role: '보조 신호' },
  { name: 'X4 · 잡음 변수 (우편번호)', trueBeta: 0.0, olsBeta: 0.88, role: '잡음 변수' },
  { name: 'X5 · 잡음 변수 (난수노이즈)', trueBeta: 0.0, olsBeta: -0.64, role: '잡음 변수' }
];

type TsScenarioKey =
  | 'ar1'
  | 'ar2'
  | 'ma1'
  | 'ma2'
  | 'arma11'
  | 'nonstationary'
  | 'sarima12'
  | 'whitenoise';

interface TsPattern {
  label: string;
  adfRaw: number;
  kpssRaw: number;
  adfDiff1: number;
  kpssDiff1: number;
  acfRaw: number[];
  pacfRaw: number[];
  acfDiff1: number[];
  pacfDiff1: number[];
  recommendedRaw: string;
  recommendedDiff1: string;
  ruleRaw: string;
  ruleDiff1: string;
  codeRaw: string;
  codeDiff1: string;
}

const TS_PATTERNS: Record<TsScenarioKey, TsPattern> = {
  ar1: {
    label: 'AR(1) · 자기회귀 1차',
    adfRaw: 0.004,
    kpssRaw: 0.1,
    adfDiff1: 0.0001,
    kpssDiff1: 0.1,
    acfRaw: [0.78, 0.61, 0.47, 0.37, 0.29, 0.22, 0.17, 0.13, 0.1, 0.08, 0.06, 0.04],
    pacfRaw: [0.78, 0.04, -0.05, 0.03, -0.02, 0.06, -0.04, 0.02, -0.03, 0.01, -0.02, 0.03],
    acfDiff1: [-0.14, -0.08, -0.05, 0.02, -0.01, 0.03, -0.02, 0.01, -0.03, 0.02, 0.01, -0.02],
    pacfDiff1: [-0.14, -0.1, -0.07, -0.02, 0.01, 0.02, -0.01, 0.02, -0.02, 0.01, 0.01, -0.01],
    recommendedRaw: 'ARIMA(1, 0, 0) = AR(1)',
    recommendedDiff1: '과차분 주의! (원본이 이미 정상 → d=0 유지)',
    ruleRaw: 'ACF가 지수적으로 서서히 감소(Tail-off)하고, PACF가 lag 1 이후 신뢰구간 안으로 뚝 절단(Cut-off) → 전형적 AR(1)!',
    ruleDiff1: '원본이 이미 정상(ADF p=0.004)인데 1차 차분하면 음(-)의 lag 1 자기상관이 생기는 과차분(Over-differencing)이 발생합니다.',
    codeRaw: 'from statsmodels.tsa.arima.model import ARIMA\nres = ARIMA(train, order=(1, 0, 0)).fit()\nprint(res.summary())',
    codeDiff1: '# 원본 ADF p < 0.05로 이미 정상 시계열입니다.\nres = ARIMA(train, order=(1, 0, 0)).fit()  # d=0 유지 권장'
  },
  ar2: {
    label: 'AR(2) · 자기회귀 2차',
    adfRaw: 0.009,
    kpssRaw: 0.1,
    adfDiff1: 0.0001,
    kpssDiff1: 0.1,
    acfRaw: [0.68, 0.18, -0.18, -0.34, -0.26, -0.08, 0.09, 0.14, 0.11, 0.04, -0.03, -0.05],
    pacfRaw: [0.68, -0.52, 0.05, -0.03, 0.04, -0.02, 0.03, -0.05, 0.02, -0.01, 0.03, -0.02],
    acfDiff1: [-0.22, -0.31, -0.08, 0.12, 0.06, -0.04, -0.02, 0.03, 0.01, -0.02, 0.01, 0.02],
    pacfDiff1: [-0.22, -0.38, -0.26, -0.06, 0.02, -0.03, 0.01, 0.02, -0.01, -0.02, 0.01, 0.01],
    recommendedRaw: 'ARIMA(2, 0, 0) = AR(2)',
    recommendedDiff1: '과차분 주의! (원본 정상 → d=0 권장)',
    ruleRaw: 'ACF가 사인파 형태로 진동 감쇠(Tail-off)하고, PACF가 lag 1, 2에서 유의한 뒤 lag 3부터 절단(Cut-off) → AR(2)!',
    ruleDiff1: '정상 시계열에 불필요한 차분을 가해 분산이 커졌습니다. 차분 d=0으로 되돌려 AR(2)를 적합하세요.',
    codeRaw: 'res = ARIMA(train, order=(2, 0, 0)).fit()\nfrom statsmodels.stats.diagnostic import acorr_ljungbox\nprint(acorr_ljungbox(res.resid, lags=[10], return_df=True))',
    codeDiff1: '# d=0 원본에서 AR(2) 적합이 최적입니다.\nres = ARIMA(train, order=(2, 0, 0)).fit()'
  },
  ma1: {
    label: 'MA(1) · 이동평균 1차',
    adfRaw: 0.001,
    kpssRaw: 0.1,
    adfDiff1: 0.0001,
    kpssDiff1: 0.1,
    acfRaw: [0.62, 0.04, -0.03, 0.05, -0.02, 0.01, -0.04, 0.02, 0.03, -0.01, 0.02, -0.03],
    pacfRaw: [0.62, -0.39, 0.25, -0.16, 0.1, -0.06, 0.04, -0.03, 0.02, -0.01, 0.01, -0.01],
    acfDiff1: [-0.28, -0.22, 0.03, -0.02, 0.01, -0.03, 0.02, -0.01, 0.02, -0.01, 0.01, -0.02],
    pacfDiff1: [-0.28, -0.32, -0.24, -0.15, -0.08, -0.04, -0.02, -0.01, 0.01, -0.01, 0.01, 0.0],
    recommendedRaw: 'ARIMA(0, 0, 1) = MA(1)',
    recommendedDiff1: '과차분 주의! (MA 모형은 항상 정상 → d=0)',
    ruleRaw: 'ACF가 lag 1에서만 유의하고 lag 2부터 0으로 뚝 절단(Cut-off), PACF는 교대 부호로 감쇠(Tail-off) → MA(1)!',
    ruleDiff1: '유한 MA(q) 과정은 항상 정상성을 만족합니다. d=0으로 돌려 ARIMA(0,0,1)을 적합하세요.',
    codeRaw: 'res = ARIMA(train, order=(0, 0, 1)).fit()\nprint("AIC:", round(res.aic, 2))',
    codeDiff1: '# MA(q)는 항상 정상입니다. d=0 유지!\nres = ARIMA(train, order=(0, 0, 1)).fit()'
  },
  ma2: {
    label: 'MA(2) · 이동평균 2차',
    adfRaw: 0.002,
    kpssRaw: 0.1,
    adfDiff1: 0.0001,
    kpssDiff1: 0.1,
    acfRaw: [0.71, 0.44, 0.03, -0.04, 0.02, -0.03, 0.04, -0.01, 0.02, -0.02, 0.01, -0.03],
    pacfRaw: [0.71, -0.24, -0.29, 0.18, 0.11, -0.12, -0.04, 0.06, 0.02, -0.03, -0.01, 0.02],
    acfDiff1: [-0.12, -0.34, 0.14, -0.02, 0.01, -0.03, 0.02, -0.01, 0.02, -0.01, 0.01, -0.01],
    pacfDiff1: [-0.12, -0.36, -0.18, -0.14, -0.09, -0.05, -0.02, -0.01, 0.01, -0.01, 0.0, 0.01],
    recommendedRaw: 'ARIMA(0, 0, 2) = MA(2)',
    recommendedDiff1: '과차분 주의! (d=0 유지)',
    ruleRaw: 'ACF가 lag 1, 2까지 밴드 밖으로 솟은 뒤 lag 3부터 절단(Cut-off), PACF는 서서히 감쇠 → MA(2)!',
    ruleDiff1: '원본이 정상(ADF p=0.002)이므로 차분 없이 d=0에서 MA(2) 적합이 정석입니다.',
    codeRaw: 'res = ARIMA(train, order=(0, 0, 2)).fit()\nres.plot_diagnostics(figsize=(10, 7))',
    codeDiff1: 'res = ARIMA(train, order=(0, 0, 2)).fit()  # d=0 유지'
  },
  arma11: {
    label: 'ARMA(1,1) · 혼합 모형',
    adfRaw: 0.008,
    kpssRaw: 0.1,
    adfDiff1: 0.0002,
    kpssDiff1: 0.1,
    acfRaw: [0.76, 0.54, 0.38, 0.27, 0.19, 0.14, 0.1, 0.07, 0.05, 0.03, 0.02, 0.01],
    pacfRaw: [0.76, -0.34, 0.21, -0.14, 0.09, -0.06, 0.04, -0.03, 0.02, -0.01, 0.01, -0.01],
    acfDiff1: [-0.21, -0.14, -0.08, -0.05, -0.02, 0.01, -0.01, 0.02, -0.01, 0.01, -0.01, 0.0],
    pacfDiff1: [-0.21, -0.19, -0.15, -0.11, -0.07, -0.04, -0.02, -0.01, 0.01, -0.01, 0.0, 0.0],
    recommendedRaw: 'ARIMA(1, 0, 1) — AIC/BIC 그리드 탐색 필수',
    recommendedDiff1: '과차분 주의! (원본 정상 → d=0)',
    ruleRaw: 'ACF와 PACF 모두 깔끔한 절단(Cut-off) 없이 서서히 감소(Tail-off) → 혼합 ARMA(p,q)! 후보 (1,0,1), (2,0,1), (1,0,2) 중 최소 AIC/BIC 선택.',
    ruleDiff1: '원본이 이미 정상이므로 d=0으로 돌려 p, q in [0,1,2] AIC 그리드 탐색을 수행하세요.',
    codeRaw: 'best = min([(ARIMA(train, order=(p,0,q)).fit().aic, (p,0,q))\n            for p in range(3) for q in range(3)])\nprint("Best AIC & order:", best)',
    codeDiff1: '# d=0에서 ARMA(p,q) AIC/BIC 탐색 권장\nres = ARIMA(train, order=(1, 0, 1)).fit()'
  },
  nonstationary: {
    label: '비정상 추세 (Random Walk + AR1)',
    adfRaw: 0.782,
    kpssRaw: 0.01,
    adfDiff1: 0.0012,
    kpssDiff1: 0.1,
    acfRaw: [0.96, 0.92, 0.88, 0.84, 0.8, 0.76, 0.72, 0.68, 0.64, 0.6, 0.56, 0.52],
    pacfRaw: [0.96, -0.04, 0.02, -0.03, 0.01, -0.02, 0.03, -0.01, 0.02, -0.02, 0.01, -0.01],
    acfDiff1: [0.64, 0.41, 0.26, 0.17, 0.11, 0.07, 0.04, 0.02, 0.01, -0.02, 0.01, -0.01],
    pacfDiff1: [0.64, 0.03, -0.04, 0.02, -0.03, 0.01, -0.02, 0.03, -0.01, 0.02, -0.01, 0.01],
    recommendedRaw: '비정상 시계열! 즉시 1차 차분(d=1) 적용 필요',
    recommendedDiff1: 'ARIMA(1, 1, 0) 확정!',
    ruleRaw: 'ACF가 lag 12까지 0.96→0.52로 매우 느리게 하락하고 ADF p=0.782(≥0.05) · KPSS p=0.01(<0.05) → 명백한 단위근 비정상! 아래 "1차 차분(d=1)"을 켜세요.',
    ruleDiff1: '1차 차분 후 ADF p=0.0012(<0.05) · KPSS p=0.10(>0.05) 정상화 완료! 차분 후 PACF lag 1 절단 · ACF 감쇠 → 최종 ARIMA(1, 1, 0)!',
    codeRaw: 'from statsmodels.tsa.stattools import adfuller\nprint("Raw ADF p:", adfuller(train)[1])  # 0.782 -> 비정상 -> diff() 필수!',
    codeDiff1: 'print("Diff1 ADF p:", adfuller(train.diff().dropna())[1])  # 0.0012 -> 정상!\nres = ARIMA(train, order=(1, 1, 0)).fit()'
  },
  sarima12: {
    label: '계절성 시계열 (월별 s=12)',
    adfRaw: 0.645,
    kpssRaw: 0.01,
    adfDiff1: 0.003,
    kpssDiff1: 0.1,
    acfRaw: [0.85, 0.72, 0.58, 0.46, 0.38, 0.32, 0.36, 0.44, 0.55, 0.68, 0.78, 0.89],
    pacfRaw: [0.85, -0.12, 0.05, -0.03, 0.04, -0.02, 0.06, 0.08, 0.12, 0.09, -0.08, 0.64],
    acfDiff1: [-0.36, 0.04, -0.03, 0.02, -0.05, 0.03, -0.02, 0.04, -0.01, 0.02, -0.04, -0.44],
    pacfDiff1: [-0.36, -0.18, -0.09, -0.04, -0.02, 0.01, -0.02, 0.03, -0.01, 0.01, -0.02, -0.38],
    recommendedRaw: '추세 + 12개월 계절 스파이크 → 차분(d=1, D=1) 필요',
    recommendedDiff1: 'SARIMA(0, 1, 1)(0, 1, 1)12 (Airline 모델)',
    ruleRaw: 'lag 12에서 ACF(0.89)가 다시 솟아오르는 뚜렷한 연간 계절성(s=12) + 비정상 추세(ADF p=0.645)! 일반 차분(d=1) + 계절 차분(D=1)이 필요합니다.',
    ruleDiff1: '차분(d=1, D=1) 후 lag 1(비계절 MA1)과 lag 12(계절 MA1)에서 유의한 음의 절단 패턴 → 실무·ADP 단골 SARIMA(0,1,1)(0,1,1)12!',
    codeRaw: '# 추세+계절성 존재: 일반차분(d=1)과 계절차분(D=1, s=12) 필요\nfrom statsmodels.tsa.seasonal import STL\nSTL(train, period=12).fit().plot()',
    codeDiff1: 'from statsmodels.tsa.statespace.sarimax import SARIMAX\nres = SARIMAX(train, order=(0,1,1), seasonal_order=(0,1,1,12)).fit()'
  },
  whitenoise: {
    label: '백색잡음 (이상적 잔차 상태)',
    adfRaw: 0.0001,
    kpssRaw: 0.1,
    adfDiff1: 0.0001,
    kpssDiff1: 0.1,
    acfRaw: [0.05, -0.08, 0.04, -0.03, 0.09, -0.05, 0.02, -0.06, 0.03, -0.04, 0.05, -0.02],
    pacfRaw: [0.05, -0.08, 0.05, -0.04, 0.08, -0.06, 0.03, -0.05, 0.02, -0.03, 0.04, -0.02],
    acfDiff1: [-0.49, 0.02, -0.04, 0.03, -0.01, 0.02, -0.03, 0.01, -0.02, 0.03, -0.01, 0.02],
    pacfDiff1: [-0.49, -0.32, -0.24, -0.18, -0.13, -0.09, -0.06, -0.04, -0.02, -0.01, -0.01, 0.0],
    recommendedRaw: '백색잡음 ARIMA(0, 0, 0) — 모델 잔차라면 합격!',
    recommendedDiff1: '과차분 경보! (lag 1 ACF = -0.50 발생!)',
    ruleRaw: '모든 시차(lag 1~12)에서 ACF·PACF가 95% 신뢰구간(±0.196) 안에 얌전히 들어와 있습니다. ARIMA 잔차라면 Ljung-Box 통과(완벽)!',
    ruleDiff1: '백색잡음을 한 번 더 차분하면 이론적으로 lag 1 ACF = -0.50의 가짜 음의 자기상관이 생깁니다 — 전형적인 과차분(Over-differencing) 징후!',
    codeRaw: 'from statsmodels.stats.diagnostic import acorr_ljungbox\n# 잔차 백색잡음 확인: lb_pvalue > 0.05 이면 합격!\nprint(acorr_ljungbox(res.resid, lags=[10], return_df=True))',
    codeDiff1: '# ACF(lag 1) ≈ -0.50 이면 차분 차수 d를 1 줄여야 합니다!'
  }
};

type VarKind = 'continuous' | 'categorical';
type GroupCount = '1' | '2' | '3+';
type PairingKind = 'independent' | 'paired';

interface StatNavResult {
  categoryBadge: string;
  testName: string;
  altNote: string;
  h0: string;
  h1: string;
  postHoc: string;
  prereqCheck: string;
  code: string;
  examWarning: string;
}

function resolveStatNav(
  varKind: VarKind,
  groups: GroupCount,
  pairing: PairingKind,
  isNormal: boolean,
  isEqualVar: boolean,
  lowExpectedCells: boolean
): StatNavResult {
  if (varKind === 'continuous') {
    if (groups === '1') {
      if (isNormal) {
        return {
          categoryBadge: '모수 검정 · 1집단',
          testName: '단일표본 t-검정 (One-Sample t-test)',
          altNote: '비정규 시 대안: 윌콕슨 부호순위 검정 (stats.wilcoxon)',
          h0: 'H0: 모집단 평균이 기준값 μ0와 같다 (μ = μ0)',
          h1: 'H1: 모집단 평균이 기준값 μ0와 다르다 (또는 > / <)',
          postHoc: '단일 집단이므로 사후검정 불필요 (95% 신뢰구간 병기 권장)',
          prereqCheck: 'stats.shapiro(x) → p ≥ 0.05 (정규성 충족 확인)',
          code: `from scipy import stats\n# 1. 정규성 확인\nprint("Shapiro p:", stats.shapiro(x).pvalue)\n# 2. 단일표본 t-검정 (alternative: "two-sided" | "greater" | "less")\nstat, pval = stats.ttest_1samp(x, popmean=mu0, alternative="two-sided")\nprint(f"t={stat:.4f}, p={pval:.4f}")`,
          examWarning: '지문에 "기존 평균보다 높아졌는가?"처럼 방향이 있으면 반드시 alternative="greater"로 단측 검정하세요.'
        };
      }
      return {
        categoryBadge: '비모수 검정 · 1집단',
        testName: '단일표본 윌콕슨 부호순위 검정 (Wilcoxon Signed-Rank)',
        altNote: '정규성 충족 시 모수 버전: 단일표본 t-검정',
        h0: 'H0: 모집단 중앙값이 기준값 m0와 같다 (Median = m0)',
        h1: 'H1: 모집단 중앙값이 기준값 m0와 다르다',
        postHoc: '단일 집단이므로 사후검정 불필요 (표본 중앙값·IQR 병기)',
        prereqCheck: 'stats.shapiro(x) → p < 0.05 (정규성 위배 → 비모수 전환)',
        code: `from scipy import stats\n# 기준값 m0를 뺀 차이 벡터를 입력!\nstat, pval = stats.wilcoxon(x - m0, alternative="two-sided")\nprint(f"W={stat:.4f}, p={pval:.4f}")`,
        examWarning: 'stats.wilcoxon(x)만 넣으면 기준값 0과 비교합니다! 기준값 m0와 비교할 때는 반드시 (x - m0)를 넣으세요.'
      };
    }

    if (groups === '2') {
      if (pairing === 'paired') {
        if (isNormal) {
          return {
            categoryBadge: '모수 검정 · 대응 2집단',
            testName: '대응표본 t-검정 (Paired t-test)',
            altNote: '차이값(d = after - before) 정규성 위배 시: stats.wilcoxon',
            h0: 'H0: 처치 전·후 모평균 차이가 0이다 (μ_diff = 0)',
            h1: 'H1: 처치 전·후 모평균 차이가 0이 아니다 (효과 존재)',
            postHoc: '2시점 비교이므로 사후검정 불필요 (평균 차이 + 95% CI 보고)',
            prereqCheck: 'stats.shapiro(after - before) → p ≥ 0.05 (차이값 정규성 확인!)',
            code: `from scipy import stats\ndiff = after - before\nprint("Diff Shapiro p:", stats.shapiro(diff).pvalue)\nstat, pval = stats.ttest_rel(after, before, alternative="two-sided")\nprint(f"t={stat:.4f}, p={pval:.4f}")`,
            examWarning: '대응표본 t-검정의 정규성 검정은 before/after 각각이 아니라 "차이값(after - before)"에 대해 수행하는 것이 정석입니다!'
          };
        }
        return {
          categoryBadge: '비모수 검정 · 대응 2집단',
          testName: '윌콕슨 부호순위 검정 (Wilcoxon Signed-Rank Test)',
          altNote: '정규성 충족 시 모수 버전: 대응표본 t-검정 (ttest_rel)',
          h0: 'H0: 처치 전·후 차이의 중앙값이 0이다',
          h1: 'H1: 처치 전·후 차이의 중앙값이 0이 아니다',
          postHoc: '2시점 비교이므로 사후검정 불필요 (전/후 중앙값 차이 병기)',
          prereqCheck: 'stats.shapiro(after - before) → p < 0.05 (비모수 전환)',
          code: `from scipy import stats\nstat, pval = stats.wilcoxon(after, before, alternative="two-sided")\nprint(f"W={stat:.4f}, p={pval:.4f}")`,
          examWarning: '독립 2집단의 "윌콕슨 순위합(Mann-Whitney U)"과 이름을 혼동하지 마세요. 대응(전/후)은 부호순위(stats.wilcoxon)입니다!'
        };
      }

      // Independent 2 groups
      if (isNormal) {
        if (isEqualVar) {
          return {
            categoryBadge: '모수 검정 · 독립 2집단 · 등분산',
            testName: '독립표본 Student t-검정 (equal_var=True)',
            altNote: '이분산 시 Welch t-검정(equal_var=False) · 비정규 시 Mann-Whitney U',
            h0: 'H0: 두 독립 집단의 모평균이 같다 (μ1 = μ2)',
            h1: 'H1: 두 독립 집단의 모평균이 다르다 (μ1 ≠ μ2)',
            postHoc: '2집단이므로 사후검정 불필요 (Cohen\'s d 효과크기 병기 추천)',
            prereqCheck: 'Shapiro(g1, g2) ≥ 0.05 AND Levene(g1, g2) ≥ 0.05',
            code: `from scipy import stats\nprint("Levene p:", stats.levene(g1, g2).pvalue)\nstat, pval = stats.ttest_ind(g1, g2, equal_var=True, alternative="two-sided")\nprint(f"t={stat:.4f}, p={pval:.4f}")`,
            examWarning: '등분산성 사전검정(Levene)을 반드시 출력한 뒤 equal_var=True 선택 근거를 1줄 남겨야 만점입니다.'
          };
        }
        return {
          categoryBadge: '모수 검정 · 독립 2집단 · 이분산',
          testName: 'Welch t-검정 (독립 2표본 이분산 t-test, equal_var=False)',
          altNote: '비정규 시 대안: 맨-휘트니 U 검정 (stats.mannwhitneyu)',
          h0: 'H0: 두 독립 집단의 모평균이 같다 (μ1 = μ2)',
          h1: 'H1: 두 독립 집단의 모평균이 다르다 (μ1 ≠ μ2)',
          postHoc: '2집단이므로 사후검정 불필요 (각 집단 평균 ± 표준편차 보고)',
          prereqCheck: 'Shapiro ≥ 0.05 (정규 O) BUT Levene p < 0.05 (등분산 위배!)',
          code: `from scipy import stats\nprint("Levene p (<0.05 이분산):", stats.levene(g1, g2).pvalue)\nstat, pval = stats.ttest_ind(g1, g2, equal_var=False, alternative="two-sided")\nprint(f"Welch t={stat:.4f}, p={pval:.4f}")`,
          examWarning: 'Levene p < 0.05인데 기본값 equal_var=True로 돌리면 감점됩니다! 이분산 시 Welch(equal_var=False)가 정석입니다.'
        };
      }
      return {
        categoryBadge: '비모수 검정 · 독립 2집단',
        testName: '맨-휘트니 U 검정 (Mann-Whitney U / 윌콕슨 순위합)',
        altNote: '정규성 충족 시 모수 버전: 독립표본 t-검정 / Welch t-검정',
        h0: 'H0: 두 독립 집단의 분포(중앙값)가 동일하다',
        h1: 'H1: 두 독립 집단의 분포(중앙값)에 차이가 있다',
        postHoc: '2집단이므로 사후검정 불필요 (각 집단 중앙값 & IQR 병기)',
        prereqCheck: 'Shapiro(g1 또는 g2) p < 0.05 (정규성 위배 → 비모수 전환)',
        code: `from scipy import stats\nstat, pval = stats.mannwhitneyu(g1, g2, alternative="two-sided")\nprint(f"U={stat:.4f}, p={pval:.4f}")`,
        examWarning: '두 집단의 표본 크기가 달라도 완벽히 작동합니다. 평균 대신 중앙값(median)을 비교 요약 표로 함께 출력하세요.'
      };
    }

    // 3+ groups continuous
    if (pairing === 'paired') {
      if (isNormal) {
        return {
          categoryBadge: '모수 검정 · 반복측정 3집단+',
          testName: '반복측정 분산분석 (Repeated Measures ANOVA)',
          altNote: '정규성/구형성 크게 위배 시: 프리드만 검정 (friedmanchisquare)',
          h0: 'H0: 모든 측정 시점(조건)의 모평균이 같다 (μ1 = μ2 = … = μk)',
          h1: 'H1: 적어도 한 시점(조건)의 모평균이 다르다',
          postHoc: '유의 시: 쌍별 대응 t-검정 + Bonferroni / Holm 다중비교 보정',
          prereqCheck: '시점별 정규성(Shapiro) 및 구형성 가정(Mauchly) 점검',
          code: `from statsmodels.stats.anova import AnovaRM\n# long-format: subject_id, time(조건), y(측정값)\nres = AnovaRM(df, depvar="y", subject="subject_id", within=["time"]).fit()\nprint(res.summary())`,
          examWarning: '동일 대상(subject)에게 3회 이상 반복 측정한 데이터에 일반 일원 ANOVA(f_oneway)를 쓰면 독립성 위배로 오답입니다!'
        };
      }
      return {
        categoryBadge: '비모수 검정 · 반복측정 3집단+',
        testName: '프리드만 검정 (Friedman Test)',
        altNote: '정규성 충족 시 모수 버전: 반복측정 ANOVA (AnovaRM)',
        h0: 'H0: 모든 반복 조건의 분포(중앙값)가 동일하다',
        h1: 'H1: 적어도 한 반복 조건의 분포가 다르다',
        postHoc: '유의 시: Nemenyi 사후검정 또는 쌍별 Wilcoxon + Bonferroni 보정',
        prereqCheck: '정규성 위배 (Shapiro p < 0.05) 또는 서열 척도(리커트 설문)',
        code: `from scipy import stats\n# 같은 행 인덱스가 동일 대상(subject)인 3개 이상 시점 배열 입력\nstat, pval = stats.friedmanchisquare(t1, t2, t3)\nprint(f"Friedman Q={stat:.4f}, p={pval:.4f}")`,
        examWarning: 't1, t2, t3 배열의 길이가 정확히 같고 같은 행이 동일 피험자(대응)인지 정렬 상태를 먼저 확인하세요!'
      };
    }

    // Independent 3+ groups continuous
    if (isNormal) {
      if (isEqualVar) {
        return {
          categoryBadge: '모수 검정 · 독립 3집단+ · 등분산',
          testName: '일원 분산분석 (One-Way ANOVA)',
          altNote: '이분산 시 Welch ANOVA · 비정규 시 Kruskal-Wallis',
          h0: 'H0: 모든 집단의 모평균이 같다 (μ1 = μ2 = … = μk)',
          h1: 'H1: 적어도 한 집단의 모평균이 다르다',
          postHoc: '유의(p<0.05) 시 필수: Tukey HSD (pairwise_tukeyhsd) 사후검정!',
          prereqCheck: '집단별 Shapiro ≥ 0.05 AND Levene ≥ 0.05',
          code: `from scipy import stats\nfrom statsmodels.stats.multicomp import pairwise_tukeyhsd\nf_stat, pval = stats.f_oneway(g1, g2, g3)\nprint(f"F={f_stat:.4f}, p={pval:.4f}")\nif pval < 0.05:\n    print(pairwise_tukeyhsd(df["y"], df["group"], alpha=0.05))`,
          examWarning: 'ANOVA에서 H0를 기각했다면 반드시 Tukey HSD 사후검정으로 "정확히 어느 집단 쌍이 다른지" 보고해야 만점입니다!'
        };
      }
      return {
        categoryBadge: '모수 검정 · 독립 3집단+ · 이분산',
        testName: 'Welch 일원 분산분석 (Welch\'s ANOVA)',
        altNote: '비정규 시: 크루스칼-왈리스 검정 (stats.kruskal)',
        h0: 'H0: 모든 집단의 모평균이 같다 (이분산 허용)',
        h1: 'H1: 적어도 한 집단의 모평균이 다르다',
        postHoc: '유의 시: Games-Howell 사후검정 (또는 쌍별 Welch t + Holm 보정)',
        prereqCheck: '집단별 Shapiro ≥ 0.05 BUT Levene p < 0.05 (등분산 위배!)',
        code: `from statsmodels.stats.oneway import anova_oneway\nres = anova_oneway(df["y"], df["group"], use_var="unequal")\nprint(f"Welch F={res.statistic:.4f}, p={res.pvalue:.4f}")`,
        examWarning: 'Levene p < 0.05일 때 일반 f_oneway() 대신 statsmodels anova_oneway(..., use_var="unequal")를 쓰면 감점 0점입니다!'
      };
    }

    return {
      categoryBadge: '비모수 검정 · 독립 3집단+',
      testName: '크루스칼-왈리스 검정 (Kruskal-Wallis H Test)',
      altNote: '정규성 충족 시 모수 버전: One-Way ANOVA / Welch ANOVA',
      h0: 'H0: 모든 독립 집단의 분포(중앙값)가 동일하다',
      h1: 'H1: 적어도 한 집단의 분포가 다르다',
      postHoc: '유의 시 필수: Dunn Test 또는 쌍별 Mann-Whitney U + Bonferroni 보정',
      prereqCheck: '집단별 Shapiro p < 0.05 (정규성 위배 → 비모수 전환)',
      code: `from scipy import stats\nfrom itertools import combinations\nh_stat, pval = stats.kruskal(g1, g2, g3)\nprint(f"H={h_stat:.4f}, p={pval:.4f}")\n# 유의 시 쌍별 Mann-Whitney U + Bonferroni 보정 (α / m)`,
      examWarning: '시험장에 scikit-posthocs(Dunn)가 없으면 위처럼 쌍별 Mann-Whitney U를 돌리고 p-value × 비교쌍수(Bonferroni)로 사후검정을 완벽 대체하세요!'
    };
  }

  // Categorical variables
  if (groups === '1') {
    return {
      categoryBadge: '범주형 · 단일 분포/비율',
      testName: '카이제곱 적합도 검정 (Goodness-of-Fit) / 단일 모비율 z-검정',
      altNote: '이진 비율(예: 불량률=5%?)이면 proportions_ztest 또는 stats.binomtest',
      h0: 'H0: 관측 빈도 분포가 이론(기대) 비율과 일치한다',
      h1: 'H1: 관측 빈도 분포가 이론 비율과 다르다',
      postHoc: '유의 시 범주별 표준화 잔차 (O - E)/√E 로 이탈 범주 특정',
      prereqCheck: '모든 범주 기대빈도 E ≥ 5 (df = 범주 수 k - 1)',
      code: `from scipy import stats\n# 관측빈도 obs, 이론 기대빈도 exp (합계 동일 필수!)\nstat, pval = stats.chisquare(f_obs=obs, f_exp=exp)\nprint(f"Chi2={stat:.4f}, p={pval:.4f}")`,
      examWarning: 'stats.chisquare()에서 f_obs의 합과 f_exp의 합이 소수점 오차로 미세하게 다르면 에러가 나므로 exp = np.array(p) * sum(obs)로 맞추세요.'
    };
  }

  if (groups === '2') {
    if (pairing === 'paired') {
      return {
        categoryBadge: '범주형 · 대응 전/후 이진',
        testName: '맥니마 검정 (McNemar Test)',
        altNote: '독립 2집단 분할표와 절대 혼동 금지! (전/후 대응 변화 검정)',
        h0: 'H0: 처치 전·후 상태 변화 비율이 대칭이다 (P(O→X) = P(X→O))',
        h1: 'H1: 처치 전·후 상태 변화 비율에 유의한 차이가 있다',
        postHoc: '2시점 이진이므로 불일치 셀(b, c) 변화 방향을 직접 해석',
        prereqCheck: '불일치 쌍 합(b + c) < 25 이면 exact=True(이항 정확검정) 사용!',
        code: `from statsmodels.stats.contingency_tables import mcnemar\n# 2x2 대응 분할표 [[전O후O, 전O후X], [전X후O, 전X후X]]\nres = mcnemar(table, exact=False, correction=True)\nprint(f"Stat={res.statistic:.4f}, p={res.pvalue:.4f}")`,
        examWarning: 'ADP 실기 단골 함정! 같은 고객의 광고 전/후 구매 여부(O/X)에 chi2_contingency를 쓰면 오답이며 반드시 McNemar가 정답입니다.'
      };
    }

    if (lowExpectedCells) {
      return {
        categoryBadge: '범주형 · 독립 2×2 소표본',
        testName: '피셔의 정확검정 (Fisher\'s Exact Test)',
        altNote: '기대빈도 5 이상 충분 시: 카이제곱 독립성 검정 (chi2_contingency)',
        h0: 'H0: 두 범주형 변수는 서로 독립이다 (오즈비 OR = 1)',
        h1: 'H1: 두 범주형 변수는 독립이 아니다 (연관 존재)',
        postHoc: '반환되는 오즈비(oddsratio)와 정확 p-value를 함께 해석',
        prereqCheck: 'chi2_contingency 기대빈도 중 E < 5인 셀이 20% 초과 확인!',
        code: `from scipy import stats\noddsratio, pval = stats.fisher_exact(table_2x2, alternative="two-sided")\nprint(f"OR={oddsratio:.4f}, Exact p={pval:.4f}")`,
        examWarning: '분할표를 만들면 먼저 chi2_contingency(ct)[3] 기대빈도 배열을 찍어 (exp < 5).mean() > 0.2 근거를 보여준 뒤 Fisher로 전환하세요!'
      };
    }

    return {
      categoryBadge: '범주형 · 독립 2집단 · 충분 표본',
      testName: '카이제곱 독립성/동질성 검정 (또는 2표본 모비율 z-검정)',
      altNote: '기대빈도 5 미만 셀 > 20% 시: 피셔 정확검정 (fisher_exact)',
      h0: 'H0: 두 범주형 변수는 독립이다 (또는 두 집단 비율이 같다)',
      h1: 'H1: 두 범주형 변수는 독립이 아니다 (연관 존재)',
      postHoc: '유의 시 행/열 비율표와 오즈비(OR)로 구체적 연관 방향 설명',
      prereqCheck: '기대빈도 5 미만 셀 비율 ≤ 20% 충족 확인',
      code: `import pandas as pd\nfrom scipy import stats\nct = pd.crosstab(df["group"], df["outcome"])\nstat, pval, dof, exp = stats.chi2_contingency(ct, correction=False)\nprint(f"Chi2={stat:.4f}, dof={dof}, p={pval:.4f}")`,
      examWarning: '2×2 분할표에서 Yates 연속성 보정(correction=True vs False) 적용 여부를 리포트에 명시하고, proportions_ztest와 교차 검산하세요.'
    };
  }

  // 3+ groups categorical
  if (pairing === 'paired') {
    return {
      categoryBadge: '범주형 · 대응 3시점+ 이진',
      testName: '코크란 Q 검정 (Cochran\'s Q Test)',
      altNote: '2시점 대응 이진(McNemar)의 3시점 이상 확장판',
      h0: 'H0: 3개 이상 반복 조건에서 성공(1) 비율이 모두 동일하다',
      h1: 'H1: 적어도 한 조건의 성공 비율이 다르다',
      postHoc: '유의 시 쌍별 맥니마(McNemar) 검정 + Bonferroni 보정',
      prereqCheck: '동일 대상(행) × 3개 이상 조건(열)의 0/1 이진 행렬 구성',
      code: `from statsmodels.stats.contingency_tables import cochrans_q\n# data: (n_subjects, k_conditions) 형태의 0/1 행렬\nres = cochrans_q(binary_matrix)\nprint(f"Q={res.statistic:.4f}, p={res.pvalue:.4f}")`,
      examWarning: '동일 평가자가 3개 이상 광고/알고리즘에 합격(1)/불합격(0) 판정을 내린 반복 이진 데이터는 프리드만이 아니라 코크란 Q가 가장 정밀합니다!'
    };
  }

  return {
    categoryBadge: '범주형 · 독립 r×c 분할표',
    testName: '카이제곱 독립성 / 동질성 검정 (r × c 분할표)',
    altNote: '기대빈도 5 미만 셀이 20% 초과하면 인접 범주 병합 또는 몬테카를로 Fisher',
    h0: 'H0: 행 범주와 열 범주는 서로 독립이다 (집단별 비율 분포 동일)',
    h1: 'H1: 행 범주와 열 범주 사이에 유의한 연관성이 존재한다',
    postHoc: '유의 시 셀별 표준화 잔차 |(O-E)/√E| > 1.96인 셀과 Cramér\'s V 보고',
    prereqCheck: '기대빈도 E < 5인 셀이 전체의 20% 이하, 최소 기대빈도 ≥ 1 (df=(r-1)(c-1))',
    code: `import pandas as pd\nfrom scipy import stats\nct = pd.crosstab(df["cat_a"], df["cat_b"])\nstat, pval, dof, exp = stats.chi2_contingency(ct)\nprint(f"Chi2={stat:.4f}, dof={dof}, p={pval:.4f}, low_exp={(exp<5).mean():.1%}")`,
    examWarning: 'r×c 카이제곱이 유의할 때 단순히 "연관 있다"로 끝내지 말고, 교차비율표(normalize="index")로 어느 집단에서 비율이 높은지 1줄 해석을 덧붙이세요.'
  };
}

export const AdpLab: React.FC = () => {
  // =========================================================================
  // Lab 1: Ridge(L2) vs Lasso(L1) vs ElasticNet Shrinkage & Bias-Variance
  // =========================================================================
  const [regMode, setRegMode] = useState<RegMode>('lasso');
  const [lambdaVal, setLambdaVal] = useState<number>(1.0);
  const [noiseScale, setNoiseScale] = useState<number>(1.0);

  const shrunkFeatures = BASE_FEATURES.map((f) => {
    const noisyOls = f.trueBeta + (f.olsBeta - f.trueBeta) * noiseScale;
    let est = noisyOls;
    if (regMode === 'ridge') {
      est = noisyOls / (1 + lambdaVal);
    } else if (regMode === 'lasso') {
      est = Math.sign(noisyOls) * Math.max(0, Math.abs(noisyOls) - lambdaVal);
    } else {
      // ElasticNet (50% L1 + 50% L2)
      est = (Math.sign(noisyOls) * Math.max(0, Math.abs(noisyOls) - 0.5 * lambdaVal)) / (1 + 0.5 * lambdaVal);
    }
    const eliminated = Math.abs(est) < 1e-6;
    return { ...f, noisyOls, est, eliminated };
  });

  const activeCount = shrunkFeatures.filter((f) => !f.eliminated).length;
  const noiseEliminated = shrunkFeatures.filter((f) => f.role === '잡음 변수' && f.eliminated).length;

  // Approximate theoretical Bias^2 and Variance components on standardized orthogonal design
  const biasSq = shrunkFeatures.reduce((acc, f) => {
    let expectedEst = f.trueBeta;
    if (regMode === 'ridge') {
      expectedEst = f.trueBeta / (1 + lambdaVal);
    } else if (regMode === 'lasso') {
      expectedEst = Math.sign(f.trueBeta) * Math.max(0, Math.abs(f.trueBeta) - lambdaVal);
    } else {
      expectedEst = (Math.sign(f.trueBeta) * Math.max(0, Math.abs(f.trueBeta) - 0.5 * lambdaVal)) / (1 + 0.5 * lambdaVal);
    }
    return acc + Math.pow(expectedEst - f.trueBeta, 2);
  }, 0);

  const baseVarPerFeature = 0.72 * noiseScale * noiseScale;
  const varianceTerm = shrunkFeatures.reduce((acc, f) => {
    if (f.eliminated) return acc;
    const shrinkFactor = regMode === 'ridge' ? 1 / Math.pow(1 + lambdaVal, 2) : regMode === 'lasso' ? Math.max(0.22, 1 - 0.14 * lambdaVal) : 1 / Math.pow(1 + 0.65 * lambdaVal, 2);
    return acc + baseVarPerFeature * shrinkFactor;
  }, 0);

  const testMse = 1.0 + biasSq + varianceTerm;

  // =========================================================================
  // Lab 2: Time Series Stationarity (ADF/KPSS) & ACF/PACF -> ARIMA Identifier
  // =========================================================================
  const [tsScenario, setTsScenario] = useState<TsScenarioKey>('nonstationary');
  const [diffOrder, setDiffOrder] = useState<0 | 1>(0);

  const pattern = TS_PATTERNS[tsScenario];
  const acfVals = diffOrder === 0 ? pattern.acfRaw : pattern.acfDiff1;
  const pacfVals = diffOrder === 0 ? pattern.pacfRaw : pattern.pacfDiff1;
  const adfP = diffOrder === 0 ? pattern.adfRaw : pattern.adfDiff1;
  const kpssP = diffOrder === 0 ? pattern.kpssRaw : pattern.kpssDiff1;
  const isStationary = adfP < 0.05 && kpssP >= 0.05;
  const tsRec = diffOrder === 0 ? pattern.recommendedRaw : pattern.recommendedDiff1;
  const tsRule = diffOrder === 0 ? pattern.ruleRaw : pattern.ruleDiff1;
  const tsCode = diffOrder === 0 ? pattern.codeRaw : pattern.codeDiff1;
  const ciBound = 0.196; // 1.96 / sqrt(100)

  // =========================================================================
  // Lab 3: ADP Statistical Test Selection Navigator
  // =========================================================================
  const [varKind, setVarKind] = useState<VarKind>('continuous');
  const [groups, setGroups] = useState<GroupCount>('3+');
  const [pairing, setPairing] = useState<PairingKind>('independent');
  const [isNormal, setIsNormal] = useState<boolean>(false);
  const [isEqualVar, setIsEqualVar] = useState<boolean>(true);
  const [lowExpectedCells, setLowExpectedCells] = useState<boolean>(false);

  const statNav = resolveStatNav(varKind, groups, pairing, isNormal, isEqualVar, lowExpectedCells);

  const renderCorrelogram = (title: string, values: number[], barColor: string) => {
    const w = 310;
    const h = 104;
    const midY = 52;
    const scaleY = 40;
    const ciYTop = midY - ciBound * scaleY;
    const ciYBot = midY + ciBound * scaleY;
    return (
      <div style={{ flex: '1 1 250px' }}>
        <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{title}</div>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          style={{
            width: '100%',
            height: 108,
            background: 'rgba(15, 23, 42, 0.03)',
            borderRadius: 6,
            border: '1px solid rgba(15, 23, 42, 0.08)'
          }}
        >
          <rect x={16} y={ciYTop} width={w - 26} height={ciYBot - ciYTop} fill="rgba(37, 99, 235, 0.09)" />
          <line x1={16} y1={ciYTop} x2={w - 10} y2={ciYTop} stroke="#2563eb" strokeWidth={1} strokeDasharray="3 3" />
          <line x1={16} y1={ciYBot} x2={w - 10} y2={ciYBot} stroke="#2563eb" strokeWidth={1} strokeDasharray="3 3" />
          <line x1={16} y1={midY} x2={w - 10} y2={midY} stroke="#64748b" strokeWidth={1} />
          {values.map((v, idx) => {
            const x = 24 + idx * 23;
            const barH = Math.abs(v) * scaleY;
            const y = v >= 0 ? midY - barH : midY;
            const sig = Math.abs(v) > ciBound;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width={12}
                  height={Math.max(1.5, barH)}
                  rx={2}
                  fill={sig ? barColor : '#94a3b8'}
                />
                <text x={x + 6} y={h - 4} textAnchor="middle" fontSize={8.5} fill="#475569">
                  {idx + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  };

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE ADP EXPERT SIMULATORS · 3 LABS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            ADP (데이터분석 전문가) 실전 실험실
          </h1>
          <p className="subtitle">
            필기 4과목과 실기 CBT 75점 돌파의 핵심 관문인 정규화 회귀(Ridge/Lasso), 시계열 ARIMA 식별(ADF·ACF/PACF), 통계 검정 자동 선택 및 Python 코드를 직접 조작하며 체득하세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: Ridge(L2) vs Lasso(L1) vs ElasticNet Simulator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 4-4 · 정규화 회귀</span>
            <h2>① Ridge(L2) vs Lasso(L1) 규제 강도 &amp; 편향-분산 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            규제 강도 λ(alpha)와 잡음 크기를 조절하며 Ridge의 부드러운 축소(Shrinkage)와 Lasso의 정확히 0으로 떨어지는 자동 변수 선택(Feature Selection)을 비교하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn ${regMode === 'ridge' ? 'is-active' : ''}`}
              onClick={() => setRegMode('ridge')}
            >
              Ridge (L2 규제)
            </button>
            <button
              type="button"
              className={`eng-btn ${regMode === 'lasso' ? 'is-active' : ''}`}
              onClick={() => setRegMode('lasso')}
            >
              Lasso (L1 규제)
            </button>
            <button
              type="button"
              className={`eng-btn ${regMode === 'enet' ? 'is-active' : ''}`}
              onClick={() => setRegMode('enet')}
            >
              ElasticNet (L1+L2)
            </button>
          </div>

          <div className="slider-row">
            <label>
              규제 강도 λ (sklearn <code>alpha</code>) <b>{lambdaVal.toFixed(2)}</b>
            </label>
            <input
              type="range"
              min={0}
              max={4.5}
              step={0.1}
              value={lambdaVal}
              onChange={(e) => setLambdaVal(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label>
              데이터 잡음·다중공선성 수준 <b>{noiseScale.toFixed(1)}×</b>
            </label>
            <input
              type="range"
              min={0.5}
              max={2.0}
              step={0.1}
              value={noiseScale}
              onChange={(e) => setNoiseScale(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>생존 변수 수</span>
              <b className={activeCount === 3 ? 'good' : activeCount < 3 ? 'bad' : 'warn'}>
                {activeCount} / 5개
              </b>
            </div>
            <div className="lab-m">
              <span>편향² / 분산</span>
              <b>
                {biasSq.toFixed(2)} / {varianceTerm.toFixed(2)}
              </b>
            </div>
            <div className="lab-m">
              <span>예상 Test MSE</span>
              <b className={testMse < 3.6 ? 'good' : testMse < 6.0 ? 'warn' : 'bad'}>
                {testMse.toFixed(2)}
              </b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {shrunkFeatures.map((f) => {
              const pct = Math.min(100, (Math.abs(f.est) / 4.6) * 100);
              const color = f.eliminated
                ? '#94a3b8'
                : f.role === '잡음 변수'
                  ? '#ef4444'
                  : f.role === '핵심 신호'
                    ? '#2563eb'
                    : '#059669';
              return (
                <div className="rp-row" key={f.name}>
                  <div className="rp-row__top">
                    <span>
                      {f.name}{' '}
                      <small style={{ opacity: 0.7 }}>
                        (OLS {f.noisyOls >= 0 ? '+' : ''}
                        {f.noisyOls.toFixed(2)})
                      </small>
                    </span>
                    <b style={{ color: f.eliminated ? '#7c3aed' : undefined }}>
                      {f.eliminated ? '0.00 [제거됨]' : `${f.est >= 0 ? '+' : ''}${f.est.toFixed(2)}`}
                    </b>
                  </div>
                  <div className="rp-track">
                    <span style={{ width: `${Math.max(f.eliminated ? 0 : 2, pct).toFixed(1)}%`, background: color }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className={`lab-verdict ${
              lambdaVal === 0
                ? 'is-warn'
                : biasSq > 5.0
                  ? 'is-bad'
                  : regMode === 'lasso' && noiseEliminated === 2 && activeCount === 3
                    ? 'is-good'
                    : testMse < 4.0
                      ? 'is-good'
                      : 'is-warn'
            }`}
          >
            {lambdaVal === 0
              ? 'λ = 0 (순수 OLS 상태): 편향은 0이지만 잡음 변수 X4·X5까지 살아남아 분산이 높습니다. λ를 0.8~1.5 구간으로 올려 변화를 확인하세요.'
              : biasSq > 5.0
                ? `과소적합 경보(Underfitting)! λ=${lambdaVal.toFixed(2)}가 너무 커서 핵심 신호 변수(X1·X2)까지 과도하게 깎여 편향²(${biasSq.toFixed(2)})이 폭발했습니다.`
                : regMode === 'ridge'
                  ? `Ridge(L2) 효과: 모든 계수가 부드럽게 축소되어 분산이 ${varianceTerm.toFixed(2)}로 낮아졌지만, 잡음 변수(X4·X5)는 정확히 0이 되지 않고 5개 모두 유지됩니다.`
                  : regMode === 'lasso' && noiseEliminated === 2 && activeCount === 3
                    ? `완벽한 희소 변수 선택 달성! Lasso(L1)가 잡음 변수 X4·X5를 정확히 0.00으로 제거하고 핵심/보조 신호 3개만 남겨 Test MSE(${testMse.toFixed(2)})를 최소화했습니다.`
                    : `${regMode === 'lasso' ? 'Lasso(L1)' : 'ElasticNet(L1+L2)'} 적용 중: 잡음 변수 ${noiseEliminated}/2개 제거됨 · 편향²(${biasSq.toFixed(2)})과 분산(${varianceTerm.toFixed(2)})의 균형점(최소 Test MSE)을 탐색하세요.`}
          </div>
        </section>

        {/* Lab 2: Time Series Stationarity & ARIMA(p,d,q) Identifier */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 5 · 시계열 ARIMA</span>
            <h2>② 시계열 정상성(ADF) · ACF/PACF 패턴 ARIMA 식별기</h2>
          </div>
          <p className="lab-desc">
            시계열 패턴을 고르고 1차 차분(d=0 vs d=1)을 토글하며 ADF/KPSS 정상성 판정과 ACF·PACF 절단(Cut-off) 규칙으로 ARIMA(p,d,q) 차수를 판독하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 10, flexWrap: 'wrap' }}>
            {(Object.keys(TS_PATTERNS) as TsScenarioKey[]).map((key) => (
              <button
                key={key}
                type="button"
                className={`eng-btn ${tsScenario === key ? 'is-active' : ''}`}
                onClick={() => {
                  setTsScenario(key);
                  setDiffOrder(0);
                }}
              >
                {TS_PATTERNS[key].label.split(' · ')[0]}
              </button>
            ))}
          </div>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn ${diffOrder === 0 ? 'is-active' : ''}`}
              onClick={() => setDiffOrder(0)}
            >
              원본 시계열 (차분 d = 0)
            </button>
            <button
              type="button"
              className={`eng-btn ${diffOrder === 1 ? 'is-active' : ''}`}
              onClick={() => setDiffOrder(1)}
            >
              1차 차분 적용 (d = 1)
            </button>
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>ADF p-value (정상 &lt;0.05)</span>
              <b className={adfP < 0.05 ? 'good' : 'bad'}>{adfP < 0.001 ? '< 0.001' : adfP.toFixed(4)}</b>
            </div>
            <div className="lab-m">
              <span>KPSS p-value (정상 ≥0.05)</span>
              <b className={kpssP >= 0.05 ? 'good' : 'bad'}>{kpssP.toFixed(2)}</b>
            </div>
            <div className="lab-m">
              <span>정상성 판정</span>
              <b className={isStationary ? 'good' : 'bad'}>{isStationary ? '정상 (Stationary)' : '비정상 (차분 필요)'}</b>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
            {renderCorrelogram('ACF (자기상관 · MA 차수 q 절단)', acfVals, '#2563eb')}
            {renderCorrelogram('PACF (편자기상관 · AR 차수 p 절단)', pacfVals, '#7c3aed')}
          </div>

          <div className="lab-subbox" style={{ marginTop: 10 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 4 }}>
              식별 추천 모형: <span style={{ color: '#0284c7' }}>{tsRec}</span>
            </div>
            <div style={{ fontSize: 12, opacity: 0.9, marginBottom: 8 }}>{tsRule}</div>
            <pre
              style={{
                margin: 0,
                padding: '8px 10px',
                borderRadius: 6,
                fontSize: 11.5,
                lineHeight: 1.5,
                background: 'rgba(15, 23, 42, 0.06)',
                overflowX: 'auto'
              }}
            >
              <code>{tsCode}</code>
            </pre>
          </div>

          <div
            className={`lab-verdict ${
              !isStationary
                ? 'is-bad'
                : diffOrder === 1 && tsScenario !== 'nonstationary' && tsScenario !== 'sarima12'
                  ? 'is-warn'
                  : 'is-good'
            }`}
          >
            {!isStationary
              ? '비정상 시계열 상태입니다! 상단 "1차 차분 적용 (d = 1)" 버튼을 눌러 단위근을 제거하고 차분 후 ACF/PACF를 다시 판독하세요.'
              : diffOrder === 1 && tsScenario !== 'nonstationary' && tsScenario !== 'sarima12'
                ? '주의: 원본(d=0)이 이미 정상이었습니다! 불필요한 과차분은 lag 1 음(-)의 자기상관과 분산 증가를 유발하므로 d=0으로 되돌리세요.'
                : `정상성 검증 통과(ADF p=${adfP < 0.001 ? '<0.001' : adfP.toFixed(4)} < 0.05 & KPSS ≥ 0.05) · 추천 모형 [${tsRec}] 적합 후 Ljung-Box p > 0.05 잔차 진단을 완료하세요.`}
          </div>
        </section>

        {/* Lab 3 (Wide): ADP Practical Statistical Test Selection Navigator */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--mint">Stage 3 · Stage 9 실기 50점 공략</span>
            <h2>③ ADP 실기 통계 검정 선택 내비게이터 (모수 vs 비모수 + Python 코드 즉시 추천)</h2>
          </div>
          <p className="lab-desc">
            실기 문제 지문의 조건(변수 유형 · 집단 수 · 독립/대응 · 정규성/등분산/기대빈도)을 토글하면 채점 기준표에 완벽 부합하는 본검정 · 사후검정 · 실행 코드를 즉시 안내합니다.
          </p>

          <div className="lab-two">
            <div>
              <h3 className="lab-h3">① 시험 지문 조건 선택</h3>

              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 5 }}>1) 종속변수(측정값) 유형</div>
                <div className="eng-modes">
                  <button
                    type="button"
                    className={`eng-btn ${varKind === 'continuous' ? 'is-active' : ''}`}
                    onClick={() => setVarKind('continuous')}
                  >
                    연속형 수치 (평균·중앙값 비교)
                  </button>
                  <button
                    type="button"
                    className={`eng-btn ${varKind === 'categorical' ? 'is-active' : ''}`}
                    onClick={() => setVarKind('categorical')}
                  >
                    범주형 빈도·비율 (분할표·성공/실패)
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 5 }}>2) 비교 집단 / 시점 수</div>
                <div className="eng-modes">
                  <button
                    type="button"
                    className={`eng-btn ${groups === '1' ? 'is-active' : ''}`}
                    onClick={() => setGroups('1')}
                  >
                    1집단 (기준값/이론비율 비교)
                  </button>
                  <button
                    type="button"
                    className={`eng-btn ${groups === '2' ? 'is-active' : ''}`}
                    onClick={() => setGroups('2')}
                  >
                    2집단 / 2시점
                  </button>
                  <button
                    type="button"
                    className={`eng-btn ${groups === '3+' ? 'is-active' : ''}`}
                    onClick={() => setGroups('3+')}
                  >
                    3집단 이상 / 3시점+
                  </button>
                </div>
              </div>

              {groups !== '1' && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 5 }}>3) 표본 구조 (독립 vs 대응/반복)</div>
                  <div className="eng-modes">
                    <button
                      type="button"
                      className={`eng-btn ${pairing === 'independent' ? 'is-active' : ''}`}
                      onClick={() => setPairing('independent')}
                    >
                      독립 표본 (서로 다른 집단)
                    </button>
                    <button
                      type="button"
                      className={`eng-btn ${pairing === 'paired' ? 'is-active' : ''}`}
                      onClick={() => setPairing('paired')}
                    >
                      대응 / 반복 측정 (동일 대상 전·후)
                    </button>
                  </div>
                </div>
              )}

              {varKind === 'continuous' && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 5 }}>4) 정규성 사전검정 (Shapiro-Wilk)</div>
                  <div className="eng-modes">
                    <button
                      type="button"
                      className={`eng-btn ${isNormal ? 'is-active' : ''}`}
                      onClick={() => setIsNormal(true)}
                    >
                      정규성 충족 (p ≥ 0.05) → 모수
                    </button>
                    <button
                      type="button"
                      className={`eng-btn ${!isNormal ? 'is-active' : ''}`}
                      onClick={() => setIsNormal(false)}
                    >
                      정규성 위배 (p &lt; 0.05 / 서열) → 비모수
                    </button>
                  </div>
                </div>
              )}

              {varKind === 'continuous' && groups !== '1' && pairing === 'independent' && isNormal && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 5 }}>5) 등분산성 사전검정 (Levene)</div>
                  <div className="eng-modes">
                    <button
                      type="button"
                      className={`eng-btn ${isEqualVar ? 'is-active' : ''}`}
                      onClick={() => setIsEqualVar(true)}
                    >
                      등분산 충족 (p ≥ 0.05)
                    </button>
                    <button
                      type="button"
                      className={`eng-btn ${!isEqualVar ? 'is-active' : ''}`}
                      onClick={() => setIsEqualVar(false)}
                    >
                      이분산 (p &lt; 0.05) → Welch 보정
                    </button>
                  </div>
                </div>
              )}

              {varKind === 'categorical' && groups === '2' && pairing === 'independent' && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 5 }}>4) 분할표 기대빈도 5 미만 셀 비율</div>
                  <div className="eng-modes">
                    <button
                      type="button"
                      className={`eng-btn ${!lowExpectedCells ? 'is-active' : ''}`}
                      onClick={() => setLowExpectedCells(false)}
                    >
                      20% 이하 (기대빈도 충분)
                    </button>
                    <button
                      type="button"
                      className={`eng-btn ${lowExpectedCells ? 'is-active' : ''}`}
                      onClick={() => setLowExpectedCells(true)}
                    >
                      20% 초과 (소표본 → 정확검정)
                    </button>
                  </div>
                </div>
              )}

              <div className="lab-subbox" style={{ marginTop: 10 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#0284c7', marginBottom: 4 }}>
                  사전 가정 체크: {statNav.prereqCheck}
                </div>
                <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 3 }}>{statNav.h0}</div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{statNav.h1}</div>
              </div>
            </div>

            <div>
              <h3 className="lab-h3">② 최적 통계 검정 &amp; 실기 Python 실행 템플릿</h3>

              <div className="lab-metrics">
                <div className="lab-m" style={{ flex: '1 1 100%' }}>
                  <span>{statNav.categoryBadge}</span>
                  <b className="good" style={{ fontSize: 15 }}>
                    {statNav.testName}
                  </b>
                </div>
              </div>

              <div className="lab-subbox" style={{ marginTop: 10 }}>
                <div style={{ fontSize: 12, marginBottom: 4 }}>
                  <b>사후검정 / 추가 보고:</b> {statNav.postHoc}
                </div>
                <div style={{ fontSize: 11.5, opacity: 0.8, marginBottom: 8 }}>{statNav.altNote}</div>
                <pre
                  style={{
                    margin: 0,
                    padding: '10px 12px',
                    borderRadius: 6,
                    fontSize: 12,
                    lineHeight: 1.55,
                    background: 'rgba(15, 23, 42, 0.06)',
                    overflowX: 'auto'
                  }}
                >
                  <code>{statNav.code}</code>
                </pre>
              </div>

              <div className="lab-verdict is-warn" style={{ marginTop: 10 }}>
                ADP 실기 감점 주의: {statNav.examWarning}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
