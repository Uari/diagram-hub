import React, { useState } from 'react';

// Standard normal CDF (Abramowitz & Stegun 7.1.26, max error < 1.5e-7)
function normalCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * y);
}

// Lanczos approximation for ln(Gamma(z))
function logGamma(z: number): number {
  const g = 7;
  const p = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6,
    1.5056327351493116e-7
  ];
  if (z < 0.5) {
    return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const zm = z - 1;
  let x = p[0];
  for (let i = 1; i < p.length; i++) {
    x += p[i] / (zm + i);
  }
  const t = zm + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zm + 0.5) * Math.log(t) - t + Math.log(x);
}

// Exact Student-t CDF via Simpson's rule integration of exact PDF
function studentTCdf(t: number, df: number): number {
  if (t === 0) return 0.5;
  const absT = Math.min(Math.abs(t), 40);
  const logConst =
    logGamma((df + 1) / 2) - logGamma(df / 2) - 0.5 * Math.log(df * Math.PI);
  const pdf = (x: number) => Math.exp(logConst - ((df + 1) / 2) * Math.log(1 + (x * x) / df));
  const steps = 160;
  const h = absT / steps;
  let sum = pdf(0) + pdf(absT);
  for (let i = 1; i < steps; i++) {
    sum += (i % 2 === 0 ? 2 : 4) * pdf(i * h);
  }
  const area = (sum * h) / 3;
  const cdf = Math.min(1, Math.max(0, 0.5 + area));
  return t > 0 ? cdf : 1 - cdf;
}

// Exact Chi-Square survival for df=1: P(chi2_1 >= x) = 2 * (1 - Phi(sqrt(x)))
function chi2Df1PValue(chi2: number): number {
  if (chi2 <= 0) return 1;
  return Math.max(0, Math.min(1, 2 * (1 - normalCdf(Math.sqrt(chi2)))));
}

// Exact F survival for df1=2 (3-group One-Way ANOVA): P(F_{2, d2} >= f) = (1 + 2f/d2)^(-d2/2)
function fDf2PValue(fStat: number, df2: number): number {
  if (fStat <= 0) return 1;
  return Math.max(0, Math.min(1, Math.pow(1 + (2 * fStat) / df2, -df2 / 2)));
}

function linearQuantile(sorted: number[], q: number): number {
  const pos = (sorted.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (sorted[base + 1] !== undefined) {
    return sorted[base] + rest * (sorted[base + 1] - sorted[base]);
  }
  return sorted[base];
}

export const BigDataLab: React.FC = () => {
  // =========================================================================
  // Lab 1: 혼동행렬(TP/FP/FN/TN) & 분류 평가지표 실시간 계산기
  // =========================================================================
  const [tp, setTp] = useState(42);
  const [fp, setFp] = useState(8);
  const [fn, setFn] = useState(6);
  const [tn, setTn] = useState(144);

  const totalN = tp + fp + fn + tn;
  const accuracy = totalN > 0 ? (tp + tn) / totalN : 0;
  const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
  const specificity = tn + fp > 0 ? tn / (tn + fp) : 0;
  const fpr = 1 - specificity;
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;

  const applyPreset = (preset: 'balanced' | 'medical' | 'imbalanced') => {
    if (preset === 'balanced') {
      setTp(42);
      setFp(8);
      setFn(6);
      setTn(144);
    } else if (preset === 'medical') {
      setTp(47);
      setFp(24);
      setFn(1);
      setTn(128);
    } else {
      // 95% negative class, dummy model predicting mostly negative
      setTp(1);
      setFp(0);
      setFn(9);
      setTn(190);
    }
  };

  // =========================================================================
  // Lab 2: IQR 이상치 탐지 & Min-Max 정규화 vs Z-Score 표준화 체험기
  // =========================================================================
  const [outlierVal, setOutlierVal] = useState(62);
  const [targetVal, setTargetVal] = useState(20);
  const baseValues = [12, 14, 15, 17, 19, 20, 22, 24, 26];
  const dataset = [...baseValues, outlierVal];
  const sorted = [...dataset].sort((a, b) => a - b);

  const q1 = linearQuantile(sorted, 0.25);
  const median = linearQuantile(sorted, 0.5);
  const q3 = linearQuantile(sorted, 0.75);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;

  const outliers = sorted.filter((v) => v < lowerFence || v > upperFence);
  const mean = dataset.reduce((a, b) => a + b, 0) / dataset.length;
  const variance =
    dataset.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (dataset.length - 1);
  const std = Math.sqrt(variance);
  const minVal = sorted[0];
  const maxVal = sorted[sorted.length - 1];

  const minMaxOfTarget = maxVal > minVal ? (targetVal - minVal) / (maxVal - minVal) : 0;
  const zScoreOfTarget = std > 0 ? (targetVal - mean) / std : 0;
  const robustOfTarget = iqr > 0 ? (targetVal - median) / iqr : 0;

  // =========================================================================
  // Lab 3: 실기 3유형 가설검정(t-검정 · 카이제곱 · ANOVA) 시뮬레이터
  // =========================================================================
  const [testType, setTestType] = useState<'ttest' | 'chi2' | 'anova'>('ttest');
  const [alpha, setAlpha] = useState<0.01 | 0.05 | 0.1>(0.05);
  const [tail, setTail] = useState<'two-sided' | 'greater' | 'less'>('two-sided');

  // t-test state (Independent 2-sample, equal n, equal var)
  const [tMeanDiff, setTMeanDiff] = useState(4.2);
  const [tStd, setTStd] = useState(9.0);
  const [tSampleN, setTSampleN] = useState(30);

  // chi2 state (2x2 contingency table)
  const [cA1, setCA1] = useState(38);
  const [cA2, setCA2] = useState(22);
  const [cB1, setCB1] = useState(20);
  const [cB2, setCB2] = useState(40);

  // ANOVA state (3 groups, equal n)
  const [aGap, setAGap] = useState(5.0);
  const [aWithinStd, setAWithinStd] = useState(8.0);
  const [aGroupN, setAGroupN] = useState(20);

  // Compute active test statistic, df, p-value, and Python code snippet
  let statName = '';
  let statVal = 0;
  let dfLabel = '';
  let pValue = 1;
  let h0Text = '';
  let h1Text = '';
  let pyCode = '';
  let extraInfo = '';

  if (testType === 'ttest') {
    const se = tStd * Math.sqrt(2 / tSampleN);
    const tStat = se > 0 ? tMeanDiff / se : 0;
    const df = 2 * tSampleN - 2;
    const cdf = studentTCdf(tStat, df);
    if (tail === 'two-sided') {
      pValue = 2 * Math.min(cdf, 1 - cdf);
    } else if (tail === 'greater') {
      pValue = 1 - cdf;
    } else {
      pValue = cdf;
    }
    statName = 't-통계량';
    statVal = tStat;
    dfLabel = `df = ${df} (2n - 2)`;
    h0Text = 'H0: 두 집단 모평균이 같다 (μ1 = μ2)';
    h1Text =
      tail === 'two-sided'
        ? 'H1: 두 집단 모평균이 다르다 (μ1 ≠ μ2)'
        : tail === 'greater'
          ? 'H1: 집단1 평균이 집단2보다 크다 (μ1 > μ2)'
          : 'H1: 집단1 평균이 집단2보다 작다 (μ1 < μ2)';
    pyCode = `from scipy import stats\nstat, pval = stats.ttest_ind(g1, g2, equal_var=True, alternative="${tail}")\nprint(round(stat, 3), round(pval, 4))`;
    extraInfo = `표준오차(SE) = ${se.toFixed(3)} · 이분산 시 equal_var=False (Welch)`;
  } else if (testType === 'chi2') {
    const row1 = cA1 + cA2;
    const row2 = cB1 + cB2;
    const col1 = cA1 + cB1;
    const col2 = cA2 + cB2;
    const grand = row1 + row2;
    const eA1 = (row1 * col1) / grand;
    const eA2 = (row1 * col2) / grand;
    const eB1 = (row2 * col1) / grand;
    const eB2 = (row2 * col2) / grand;
    const chi2 =
      Math.pow(cA1 - eA1, 2) / eA1 +
      Math.pow(cA2 - eA2, 2) / eA2 +
      Math.pow(cB1 - eB1, 2) / eB1 +
      Math.pow(cB2 - eB2, 2) / eB2;
    pValue = chi2Df1PValue(chi2);
    statName = 'χ² 통계량';
    statVal = chi2;
    dfLabel = 'df = 1 ((2-1)×(2-1))';
    h0Text = 'H0: 두 범주형 변수는 서로 독립이다 (연관 없음)';
    h1Text = 'H1: 두 범주형 변수는 독립이 아니다 (연관 있음)';
    pyCode = `import pandas as pd\nfrom scipy import stats\nct = pd.crosstab(df["var1"], df["var2"])\nstat, pval, dof, exp = stats.chi2_contingency(ct, correction=False)`;
    extraInfo = `셀 (0,0) 기대빈도 E = (${row1}×${col1})/${grand} = ${eA1.toFixed(2)}`;
  } else {
    // 3 groups with means [50 - aGap, 50, 50 + aGap] -> grand mean 50
    // SSB = n * ((-aGap)^2 + 0 + aGap^2) = 2 * n * aGap^2, df1 = 2 -> MSB = n * aGap^2
    // MSW = aWithinStd^2, df2 = 3*(n - 1)
    const msb = aGroupN * aGap * aGap;
    const msw = aWithinStd * aWithinStd;
    const fStat = msw > 0 ? msb / msw : 0;
    const df2 = 3 * (aGroupN - 1);
    pValue = fDf2PValue(fStat, df2);
    statName = 'F-통계량';
    statVal = fStat;
    dfLabel = `df1 = 2, df2 = ${df2}`;
    h0Text = 'H0: 세 집단의 모평균이 모두 같다 (μ1 = μ2 = μ3)';
    h1Text = 'H1: 적어도 한 집단의 모평균이 다르다';
    pyCode = `from scipy import stats\nf_stat, pval = stats.f_oneway(g1, g2, g3)\n# 이원 ANOVA: sm.stats.anova_lm(ols("y ~ C(a)*C(b)", df).fit())`;
    extraInfo = `MSB(집단간) = ${msb.toFixed(1)} · MSW(집단내) = ${msw.toFixed(1)} · 유의 시 Tukey HSD 사후검정`;
  }

  const rejectH0 = pValue < alpha;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE BIG DATA EXAM SIMULATORS · 3 LABS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            빅데이터분석기사 실전 실험실
          </h1>
          <p className="subtitle">
            필기 2·4과목과 실기 1·2·3유형에서 매 회차 출제되는 혼동행렬 평가지표, IQR 이상치·스케일링, 가설검정 p-value 판정을 직접 조작하며 체득하세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: Confusion Matrix & Classification Metrics Calculator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 4-1 · 실기 2유형</span>
            <h2>① 혼동행렬 &amp; 분류 평가지표 실시간 계산기</h2>
          </div>
          <p className="lab-desc">
            TP · FP(1종 오류) · FN(2종 오류) · TN 개수를 조절해 정확도·정밀도·재현율·특이도·F1-Score(조화평균)의 변화를 즉시 확인하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button type="button" className="eng-btn" onClick={() => applyPreset('balanced')}>
              균형 모델
            </button>
            <button type="button" className="eng-btn" onClick={() => applyPreset('medical')}>
              암 진단(재현율↑)
            </button>
            <button type="button" className="eng-btn" onClick={() => applyPreset('imbalanced')}>
              불균형 정확도 함정
            </button>
          </div>

          <div className="slider-row">
            <label>
              TP (실제 양성 → 예측 양성 적중) <b>{tp}건</b>
            </label>
            <input type="range" min={0} max={200} step={1} value={tp} onChange={(e) => setTp(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              FP (1종 오류 · 정상인데 양성 오탐) <b>{fp}건</b>
            </label>
            <input type="range" min={0} max={100} step={1} value={fp} onChange={(e) => setFp(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              FN (2종 오류 · 양성인데 놓침) <b>{fn}건</b>
            </label>
            <input type="range" min={0} max={100} step={1} value={fn} onChange={(e) => setFn(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              TN (실제 음성 → 예측 음성 적중) <b>{tn}건</b>
            </label>
            <input type="range" min={0} max={250} step={1} value={tn} onChange={(e) => setTn(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>정확도 (Acc)</span>
              <b>{(accuracy * 100).toFixed(1)}%</b>
            </div>
            <div className="lab-m">
              <span>정밀도 (Prec)</span>
              <b className={precision >= 0.8 ? 'good' : precision >= 0.6 ? 'warn' : 'bad'}>
                {(precision * 100).toFixed(1)}%
              </b>
            </div>
            <div className="lab-m">
              <span>재현율 (Recall)</span>
              <b className={recall >= 0.8 ? 'good' : recall >= 0.6 ? 'warn' : 'bad'}>
                {(recall * 100).toFixed(1)}%
              </b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {[
              { name: 'F1-Score (조화평균 2·P·R / (P+R))', val: f1 * 100, color: '#7c3aed' },
              { name: '특이도 (Specificity = TN / (TN+FP))', val: specificity * 100, color: '#0284c7' },
              { name: '거짓 양성률 (ROC X축 FPR = 1 - 특이도)', val: fpr * 100, color: '#ef4444' }
            ].map((row) => (
              <div className="rp-row" key={row.name}>
                <div className="rp-row__top">
                  <span>{row.name}</span>
                  <b>{row.val.toFixed(1)}%</b>
                </div>
                <div className="rp-track">
                  <span style={{ width: `${Math.max(2, row.val).toFixed(1)}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>

          <div
            className={`lab-verdict ${
              accuracy >= 0.9 && f1 < 0.4 ? 'is-bad' : f1 >= 0.8 ? 'is-good' : 'is-warn'
            }`}
          >
            {accuracy >= 0.9 && f1 < 0.4
              ? `불균형 정확도 함정 포착! 정확도는 ${(accuracy * 100).toFixed(1)}%로 높지만 실제 양성을 놓쳐 재현율 ${(recall * 100).toFixed(1)}% · F1 ${(f1 * 100).toFixed(1)}%로 폭락했습니다.`
              : recall > precision + 0.15
                ? `재현율 우선형(암 진단·사기 탐지 적합): 양성을 거의 놓치지 않지만 FP(${fp}건) 증가로 정밀도가 낮아졌습니다.`
                : f1 >= 0.8
                  ? `우수한 균형 모델! 정밀도(${(precision * 100).toFixed(1)}%)와 재현율(${(recall * 100).toFixed(1)}%)의 조화평균 F1이 ${(f1 * 100).toFixed(1)}%입니다.`
                  : `임계치 조정이나 피처 개선이 필요합니다. F1-Score(${(f1 * 100).toFixed(1)}%)와 ROC-AUC를 함께 점검하세요.`}
          </div>
        </section>

        {/* Lab 2: IQR Outlier Detection & Min-Max vs Z-Score Scaling */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 2-1 · 2-2 · 실기 1유형</span>
            <h2>② IQR 이상치 탐지 &amp; Min-Max vs Z-Score 체험기</h2>
          </div>
          <p className="lab-desc">
            정상 표본 9개([12, 14, 15, 17, 19, 20, 22, 24, 26])에 마지막 10번째 값(X)을 키워 이상치를 주입할 때, IQR 경계와 스케일링 왜곡 차이를 확인하세요.
          </p>

          <div className="slider-row">
            <label>
              10번째 관측값 X (이상치 주입 테스트) <b>{outlierVal}</b>{' '}
              {outlierVal > upperFence || outlierVal < lowerFence ? '(이상치 판정!)' : '(정상 범위)'}
            </label>
            <input
              type="range"
              min={0}
              max={150}
              step={1}
              value={outlierVal}
              onChange={(e) => setOutlierVal(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              변환 비교 대상 정상값 (선택값) <b>{targetVal}</b>
            </label>
            <input
              type="range"
              min={12}
              max={26}
              step={1}
              value={targetVal}
              onChange={(e) => setTargetVal(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>Q1 / Q3 (IQR)</span>
              <b style={{ fontSize: 13 }}>
                {q1.toFixed(1)} / {q3.toFixed(1)} ({iqr.toFixed(1)})
              </b>
            </div>
            <div className="lab-m">
              <span>IQR 정상 경계</span>
              <b style={{ fontSize: 13 }}>
                {lowerFence.toFixed(1)} ~ {upperFence.toFixed(1)}
              </b>
            </div>
            <div className="lab-m">
              <span>탐지된 이상치</span>
              <b className={outliers.length > 0 ? 'bad' : 'good'}>
                {outliers.length}개 {outliers.length > 0 ? `(${outliers.join(', ')})` : ''}
              </b>
            </div>
          </div>

          <div className="lab-subbox">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span>평균(Mean) vs 중앙값(Median)</span>
              <b>
                {mean.toFixed(2)} vs {median.toFixed(2)} (표준편차 {std.toFixed(2)})
              </b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span>값 {targetVal}의 Min-Max 정규화 [0~1]</span>
              <b className={minMaxOfTarget < 0.2 ? 'bad' : 'good'}>{minMaxOfTarget.toFixed(3)}</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span>값 {targetVal}의 Z-Score 표준화 (평균0·σ1)</span>
              <b>{zScoreOfTarget.toFixed(3)}</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span>값 {targetVal}의 RobustScaler ((x-Q2)/IQR)</span>
              <b className="good">{robustOfTarget.toFixed(3)}</b>
            </div>
          </div>

          <div className={`lab-verdict ${outliers.length > 0 ? 'is-warn' : 'is-good'}`} style={{ marginTop: 12 }}>
            {outliers.length > 0
              ? `이상치(${outliers.join(', ')})가 들어오자 Min-Max 값이 ${minMaxOfTarget.toFixed(3)}으로 급격히 찌그러지고 평균(${mean.toFixed(1)})이 끌려갔습니다! 반면 중앙값(${median.toFixed(1)})과 RobustScaler(${robustOfTarget.toFixed(2)})는 흔들리지 않습니다.`
              : `현재 데이터에 IQR 이상치가 없습니다. X 슬라이더를 40 이상으로 올려 Min-Max 쏠림 현상과 평균 vs 중앙값 차이를 관찰해 보세요!`}
          </div>
        </section>

        {/* Lab 3: Practical Type 3 Hypothesis Testing & scipy.stats Simulator */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 7-1 · 7-2 · 실기 3유형 30점</span>
            <h2>③ 실기 3유형 가설검정(t-검정 · 카이제곱 · ANOVA) p-value 판정 &amp; Python 함수 매칭기</h2>
          </div>
          <p className="lab-desc">
            실기 3유형 핵심 검정 3종을 선택해 표본 크기·차이·유의수준(α)을 조절하면서 통계량과 p-value 판정, 그리고 시험장 필수 <code>scipy.stats</code> 코드를 바로 확인하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 14 }}>
            <button
              type="button"
              className={`eng-btn${testType === 'ttest' ? ' is-active' : ''}`}
              onClick={() => setTestType('ttest')}
            >
              독립표본 t-검정 (ttest_ind)
            </button>
            <button
              type="button"
              className={`eng-btn${testType === 'chi2' ? ' is-active' : ''}`}
              onClick={() => setTestType('chi2')}
            >
              카이제곱 독립성 (chi2_contingency)
            </button>
            <button
              type="button"
              className={`eng-btn${testType === 'anova' ? ' is-active' : ''}`}
              onClick={() => setTestType('anova')}
            >
              일원 분산분석 (f_oneway ANOVA)
            </button>
            {([0.01, 0.05, 0.1] as const).map((a) => (
              <button
                key={a}
                type="button"
                className={`eng-btn${alpha === a ? ' is-active' : ''}`}
                onClick={() => setAlpha(a)}
              >
                α = {a}
              </button>
            ))}
          </div>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">① 실험 데이터 파라미터 조작</h3>
              {testType === 'ttest' && (
                <>
                  <div className="eng-modes" style={{ marginBottom: 10 }}>
                    {(['two-sided', 'greater', 'less'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`eng-btn${tail === t ? ' is-active' : ''}`}
                        onClick={() => setTail(t)}
                      >
                        alternative=&quot;{t}&quot;
                      </button>
                    ))}
                  </div>
                  <div className="slider-row">
                    <label>
                      두 집단 평균 차이 (x̄1 - x̄2) <b>{tMeanDiff.toFixed(1)}</b>
                    </label>
                    <input
                      type="range"
                      min={-12}
                      max={12}
                      step={0.3}
                      value={tMeanDiff}
                      onChange={(e) => setTMeanDiff(Number(e.target.value))}
                    />
                  </div>
                  <div className="slider-row">
                    <label>
                      공통 표본 표준편차 (s) <b>{tStd.toFixed(1)}</b>
                    </label>
                    <input
                      type="range"
                      min={2}
                      max={25}
                      step={0.5}
                      value={tStd}
                      onChange={(e) => setTStd(Number(e.target.value))}
                    />
                  </div>
                  <div className="slider-row">
                    <label>
                      집단당 표본 크기 (n1 = n2) <b>{tSampleN}명</b>
                    </label>
                    <input
                      type="range"
                      min={5}
                      max={150}
                      step={5}
                      value={tSampleN}
                      onChange={(e) => setTSampleN(Number(e.target.value))}
                    />
                  </div>
                </>
              )}

              {testType === 'chi2' && (
                <>
                  <div className="slider-row">
                    <label>
                      그룹 A · 구매 O (셀 0,0) <b>{cA1}명</b>
                    </label>
                    <input type="range" min={5} max={80} step={1} value={cA1} onChange={(e) => setCA1(Number(e.target.value))} />
                  </div>
                  <div className="slider-row">
                    <label>
                      그룹 A · 구매 X (셀 0,1) <b>{cA2}명</b>
                    </label>
                    <input type="range" min={5} max={80} step={1} value={cA2} onChange={(e) => setCA2(Number(e.target.value))} />
                  </div>
                  <div className="slider-row">
                    <label>
                      그룹 B · 구매 O (셀 1,0) <b>{cB1}명</b>
                    </label>
                    <input type="range" min={5} max={80} step={1} value={cB1} onChange={(e) => setCB1(Number(e.target.value))} />
                  </div>
                  <div className="slider-row">
                    <label>
                      그룹 B · 구매 X (셀 1,1) <b>{cB2}명</b>
                    </label>
                    <input type="range" min={5} max={80} step={1} value={cB2} onChange={(e) => setCB2(Number(e.target.value))} />
                  </div>
                </>
              )}

              {testType === 'anova' && (
                <>
                  <div className="slider-row">
                    <label>
                      3개 집단 평균 간격 (50-Δ, 50, 50+Δ) <b>Δ = {aGap.toFixed(1)}</b>
                    </label>
                    <input
                      type="range"
                      min={0}
                      max={15}
                      step={0.5}
                      value={aGap}
                      onChange={(e) => setAGap(Number(e.target.value))}
                    />
                  </div>
                  <div className="slider-row">
                    <label>
                      집단 내 표준편차 (오차 잡음) <b>{aWithinStd.toFixed(1)}</b>
                    </label>
                    <input
                      type="range"
                      min={2}
                      max={25}
                      step={0.5}
                      value={aWithinStd}
                      onChange={(e) => setAWithinStd(Number(e.target.value))}
                    />
                  </div>
                  <div className="slider-row">
                    <label>
                      집단당 표본 크기 (n) <b>{aGroupN}명 (총 {aGroupN * 3}명)</b>
                    </label>
                    <input
                      type="range"
                      min={5}
                      max={100}
                      step={5}
                      value={aGroupN}
                      onChange={(e) => setAGroupN(Number(e.target.value))}
                    />
                  </div>
                </>
              )}

              <div className="lab-subbox" style={{ marginTop: 10 }}>
                <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 4 }}>{h0Text}</div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{h1Text}</div>
              </div>
            </div>

            <div>
              <h3 className="lab-h3">② 통계량 · p-value 판정 &amp; 시험장 Python 코드</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>{statName}</span>
                  <b>{statVal.toFixed(3)}</b>
                </div>
                <div className="lab-m">
                  <span>유의확률 (p-value)</span>
                  <b className={rejectH0 ? 'good' : 'warn'}>
                    {pValue < 0.0001 ? '< 0.0001' : pValue.toFixed(4)}
                  </b>
                </div>
                <div className="lab-m">
                  <span>최종 판정 (α={alpha})</span>
                  <b className={rejectH0 ? 'good' : 'bad'}>{rejectH0 ? 'H0 기각' : 'H0 채택(유지)'}</b>
                </div>
              </div>

              <div className="lab-subbox" style={{ marginTop: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                  <span>자유도 (Degrees of Freedom)</span>
                  <b>{dfLabel}</b>
                </div>
                <div style={{ fontSize: 12, opacity: 0.9, marginBottom: 8 }}>{extraInfo}</div>
                <pre
                  style={{
                    margin: 0,
                    padding: '8px 10px',
                    borderRadius: 6,
                    fontSize: 12,
                    lineHeight: 1.5,
                    background: 'rgba(15, 23, 42, 0.06)',
                    overflowX: 'auto'
                  }}
                >
                  <code>{pyCode}</code>
                </pre>
              </div>

              <div className={`lab-verdict ${rejectH0 ? 'is-good' : 'is-warn'}`}>
                {rejectH0
                  ? `p-value(${pValue < 0.0001 ? '<0.0001' : pValue.toFixed(4)}) < 유의수준 α(${alpha})이므로 귀무가설(H0)을 기각하고 대립가설(H1)을 채택합니다 — 통계적으로 유의한 차이가 존재합니다!`
                  : `p-value(${pValue.toFixed(4)}) >= 유의수준 α(${alpha})이므로 귀무가설(H0)을 기각할 수 없습니다 — 관측된 차이는 우연 범위로 판정합니다.`}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
