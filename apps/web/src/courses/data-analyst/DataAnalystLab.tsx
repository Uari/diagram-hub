import React, { useState } from 'react';

// Standard normal CDF approximation (Abramowitz & Stegun 7.1.26)
function normalCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-x * x);
  return z >= 0 ? 0.5 * (1 + erf) : 0.5 * (1 - erf);
}

function twoSidedPValue(z: number): number {
  return Math.max(0, Math.min(1, 2 * (1 - normalCdf(Math.abs(z)))));
}

export const DataAnalystLab: React.FC = () => {
  // Lab 1: Online A/B Test Sample Size (MDE, Power 80%, Baseline CVR) & Live 2-Proportion Z-Test Calculator
  const [abMode, setAbMode] = useState<'planner' | 'ztest'>('planner');
  // Planner states
  const [baseCvrPct, setBaseCvrPct] = useState(5.0);
  const [mdeRelPct, setMdeRelPct] = useState(10);
  const [dailyVisitors, setDailyVisitors] = useState(10000);
  const [powerPreset, setPowerPreset] = useState<80 | 90>(80);

  const p1 = baseCvrPct / 100;
  const deltaAbs = p1 * (mdeRelPct / 100);
  const p2 = Math.min(0.99, p1 + deltaAbs);
  const pBar = (p1 + p2) / 2;
  const zAlpha = 1.959964; // two-sided alpha = 0.05
  const zBeta = powerPreset === 80 ? 0.841621 : 1.281552;
  const nPerGroup =
    deltaAbs > 0
      ? Math.ceil(
          Math.pow(
            zAlpha * Math.sqrt(2 * pBar * (1 - pBar)) +
              zBeta * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2)),
            2
          ) /
            (deltaAbs * deltaAbs)
        )
      : 0;
  const totalSampleNeeded = nPerGroup * 2;
  const rawDaysNeeded = dailyVisitors > 0 ? Math.ceil(totalSampleNeeded / dailyVisitors) : 0;
  const recommendedDays = Math.max(7, Math.ceil(rawDaysNeeded / 7) * 7);

  // Live Z-test states
  const [nA, setNA] = useState(15000);
  const [nB, setNB] = useState(15000);
  const [cvrAPct, setCvrAPct] = useState(5.0);
  const [cvrBPct, setCvrBPct] = useState(5.6);

  const rateA = cvrAPct / 100;
  const rateB = cvrBPct / 100;
  const convA = Math.round(nA * rateA);
  const convB = Math.round(nB * rateB);
  const pPool = (convA + convB) / Math.max(1, nA + nB);
  const sePool = Math.sqrt(pPool * (1 - pPool) * (1 / Math.max(1, nA) + 1 / Math.max(1, nB)));
  const zStat = sePool > 0 ? (rateB - rateA) / sePool : 0;
  const pVal = twoSidedPValue(zStat);
  const seUnpooled = Math.sqrt(
    (rateA * (1 - rateA)) / Math.max(1, nA) + (rateB * (1 - rateB)) / Math.max(1, nB)
  );
  const diffPctPt = (rateB - rateA) * 100;
  const ciLowPctPt = (rateB - rateA - zAlpha * seUnpooled) * 100;
  const ciHighPctPt = (rateB - rateA + zAlpha * seUnpooled) * 100;
  const relLiftPct = rateA > 0 ? ((rateB - rateA) / rateA) * 100 : 0;
  // SRM quick chi-square check (expected 50:50)
  const nTotalZ = nA + nB;
  const srmChi2 = nTotalZ > 0 ? (Math.pow(nA - nTotalZ / 2, 2) + Math.pow(nB - nTotalZ / 2, 2)) / (nTotalZ / 2) : 0;
  const srmFail = srmChi2 > 10.828; // p < 0.001

  // Lab 2: E-commerce / SaaS Funnel Conversion & LTV/CAC Unit Economics Simulator
  const [monthlyVisits, setMonthlyVisits] = useState(50000);
  const [step1Pct, setStep1Pct] = useState(40); // Visit -> Product / Signup
  const [step2Pct, setStep2Pct] = useState(20); // Product -> Cart / Trial
  const [step3Pct, setStep3Pct] = useState(50); // Cart -> Paid
  const [monthlyArpuK, setMonthlyArpuK] = useState(35); // 천원
  const [grossMarginPct, setGrossMarginPct] = useState(65);
  const [monthlyChurnPct, setMonthlyChurnPct] = useState(5.0);
  const [cacK, setCacK] = useState(120); // 천원

  const step1Users = Math.round((monthlyVisits * step1Pct) / 100);
  const step2Users = Math.round((step1Users * step2Pct) / 100);
  const paidCustomers = Math.round((step2Users * step3Pct) / 100);
  const endToEndCvr = monthlyVisits > 0 ? (paidCustomers / monthlyVisits) * 100 : 0;
  const monthlyContribK = (monthlyArpuK * grossMarginPct) / 100;
  const expectedMonths = monthlyChurnPct > 0 ? 100 / monthlyChurnPct : 100;
  const ltvK = monthlyContribK * expectedMonths;
  const ltvCacRatio = cacK > 0 ? ltvK / cacK : 0;
  const paybackMonths = monthlyContribK > 0 ? cacK / monthlyContribK : 999;
  const netCohortProfitM = ((paidCustomers * (ltvK - cacK)) / 1000); // 백만원

  const unitHealth =
    ltvCacRatio < 1.0 ? 'is-bad' : ltvCacRatio < 3.0 || paybackMonths > 12 ? 'is-warn' : 'is-good';

  // Lab 3: Simpson's Paradox & Confounder Interactive Simulator
  const [mobCvrA, setMobCvrA] = useState(5.0);
  const [mobCvrB, setMobCvrB] = useState(4.0);
  const [pcCvrA, setPcCvrA] = useState(20.0);
  const [pcCvrB, setPcCvrB] = useState(18.0);
  const [aPcShare, setAPcShare] = useState(20); // % of Group A traffic on PC
  const [bPcShare, setBPcShare] = useState(80); // % of Group B traffic on PC
  const totalPerGroup = 1000;

  const aPcN = Math.round((totalPerGroup * aPcShare) / 100);
  const aMobN = totalPerGroup - aPcN;
  const bPcN = Math.round((totalPerGroup * bPcShare) / 100);
  const bMobN = totalPerGroup - bPcN;

  const aMobConv = (aMobN * mobCvrA) / 100;
  const aPcConv = (aPcN * pcCvrA) / 100;
  const bMobConv = (bMobN * mobCvrB) / 100;
  const bPcConv = (bPcN * pcCvrB) / 100;

  const overallA = ((aMobConv + aPcConv) / totalPerGroup) * 100;
  const overallB = ((bMobConv + bPcConv) / totalPerGroup) * 100;

  // Equalized 50:50 stratified rate (true causal estimate controlling for Device)
  const stratifiedA = (mobCvrA + pcCvrA) / 2;
  const stratifiedB = (mobCvrB + pcCvrB) / 2;

  const aWinsBothSegs = mobCvrA > mobCvrB && pcCvrA > pcCvrB;
  const bWinsBothSegs = mobCvrB > mobCvrA && pcCvrB > pcCvrA;
  const paradoxActive =
    (aWinsBothSegs && overallB > overallA) || (bWinsBothSegs && overallA > overallB);

  const maxBarRate = Math.max(mobCvrA, mobCvrB, pcCvrA, pcCvrB, overallA, overallB, 25);

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE DATA ANALYTICS SIMULATORS · 3 LABS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 데이터 분석 실험실
          </h1>
          <p className="subtitle">
            온라인 A/B 테스트 표본 크기·p-value 계산, 퍼널·LTV/CAC 유닛 이코노믹스 손익 분석, 그리고 교란변수가 전체 순위를 뒤집는 심슨의 역설을 직접 체험해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: Online A/B Test Sample Size & Live Z-Test Calculator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 4-3 · 5-1 · 5-2</span>
            <h2>① A/B 테스트 표본 크기(MDE) &amp; 실시간 Z-검정 계산기</h2>
          </div>
          <p className="lab-desc">
            실험 전 필요 표본·기간(1/MDE² 법칙)을 설계하거나, 수집된 A/B 전환율의 양측 Z-검정 p-value와 95% 신뢰구간·SRM을 즉시 판정합니다.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn${abMode === 'planner' ? ' is-active' : ''}`}
              onClick={() => setAbMode('planner')}
            >
              1. 표본 크기 &amp; 기간 설계
            </button>
            <button
              type="button"
              className={`eng-btn${abMode === 'ztest' ? ' is-active' : ''}`}
              onClick={() => setAbMode('ztest')}
            >
              2. 실시간 Z-검정 · p-value
            </button>
          </div>

          {abMode === 'planner' ? (
            <>
              <div className="slider-row">
                <label>
                  기준 전환율 (Baseline CVR) <b>{baseCvrPct.toFixed(1)}%</b>
                </label>
                <input
                  type="range"
                  min={1}
                  max={30}
                  step={0.5}
                  value={baseCvrPct}
                  onChange={(e) => setBaseCvrPct(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  최소 탐지 효과 (상대 MDE) <b>+{mdeRelPct}%</b> (목표 {p2 * 100 > 99 ? '99.0' : (p2 * 100).toFixed(2)}%)
                </label>
                <input
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={mdeRelPct}
                  onChange={(e) => setMdeRelPct(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  일일 전체 유입 트래픽 (A+B 합계) <b>{dailyVisitors.toLocaleString()}명/일</b>
                </label>
                <input
                  type="range"
                  min={1000}
                  max={100000}
                  step={1000}
                  value={dailyVisitors}
                  onChange={(e) => setDailyVisitors(Number(e.target.value))}
                />
              </div>

              <div className="eng-modes" style={{ marginBottom: 12 }}>
                <button
                  type="button"
                  className={`eng-btn${powerPreset === 80 ? ' is-active' : ''}`}
                  onClick={() => setPowerPreset(80)}
                >
                  검정력 80% (업계 표준 · α=5%)
                </button>
                <button
                  type="button"
                  className={`eng-btn${powerPreset === 90 ? ' is-active' : ''}`}
                  onClick={() => setPowerPreset(90)}
                >
                  검정력 90% (엄격 · α=5%)
                </button>
              </div>

              <div className="lab-metrics">
                <div className="lab-m">
                  <span>그룹당 필요 표본</span>
                  <b>{nPerGroup.toLocaleString()}명</b>
                </div>
                <div className="lab-m">
                  <span>총 필요 표본 (A+B)</span>
                  <b>{totalSampleNeeded.toLocaleString()}명</b>
                </div>
                <div className="lab-m">
                  <span>권장 실험 기간</span>
                  <b className={recommendedDays <= 14 ? 'good' : recommendedDays <= 35 ? 'warn' : 'bad'}>
                    {recommendedDays}일 ({Math.ceil(recommendedDays / 7)}주)
                  </b>
                </div>
              </div>

              <div
                className={`lab-verdict ${
                  rawDaysNeeded > 42 ? 'is-bad' : rawDaysNeeded > 21 ? 'is-warn' : 'is-good'
                }`}
              >
                {rawDaysNeeded > 42
                  ? `장기 실험 경고: 순수 도달에만 ${rawDaysNeeded}일 필요합니다. MDE를 키우거나 상단 대리 지표(장바구니율) 또는 CUPED 분산 감소를 적용하세요.`
                  : rawDaysNeeded < 7
                    ? `트래픽 충분(계산상 ${rawDaysNeeded}일)! 단, 평일·주말 요일 주기 편향을 막기 위해 최소 7일(1주)을 채운 뒤 1회 판정하세요.`
                    : `적정 실험 규모입니다(계산 ${rawDaysNeeded}일 → 요일 주기 맞춰 ${recommendedDays}일 권장). MDE를 절반으로 낮추면 필요 표본이 4배로 급증합니다.`}
              </div>
            </>
          ) : (
            <>
              <div className="slider-row">
                <label>
                  대조군 A 표본 / 전환율 <b>{nA.toLocaleString()}명 · {cvrAPct.toFixed(2)}%</b> ({convA.toLocaleString()}건)
                </label>
                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={500}
                  value={nA}
                  onChange={(e) => setNA(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  대조군 A 전환율 <b>{cvrAPct.toFixed(2)}%</b>
                </label>
                <input
                  type="range"
                  min={1}
                  max={25}
                  step={0.1}
                  value={cvrAPct}
                  onChange={(e) => setCvrAPct(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  실험군 B 표본 <b>{nB.toLocaleString()}명</b> (50:50 기준 SRM 점검)
                </label>
                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={500}
                  value={nB}
                  onChange={(e) => setNB(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  실험군 B 전환율 <b>{cvrBPct.toFixed(2)}%</b> ({convB.toLocaleString()}건 · 상대 {relLiftPct >= 0 ? '+' : ''}
                  {relLiftPct.toFixed(1)}%)
                </label>
                <input
                  type="range"
                  min={1}
                  max={25}
                  step={0.1}
                  value={cvrBPct}
                  onChange={(e) => setCvrBPct(Number(e.target.value))}
                />
              </div>

              <div className="lab-metrics">
                <div className="lab-m">
                  <span>Z-통계량</span>
                  <b>{zStat.toFixed(2)}</b>
                </div>
                <div className="lab-m">
                  <span>양측 p-value</span>
                  <b className={pVal < 0.05 ? 'good' : 'warn'}>
                    {pVal < 0.0001 ? '< 0.0001' : pVal.toFixed(4)}
                  </b>
                </div>
                <div className="lab-m">
                  <span>차이 95% 신뢰구간</span>
                  <b style={{ fontSize: 12 }}>
                    [{ciLowPctPt >= 0 ? '+' : ''}{ciLowPctPt.toFixed(2)}, {ciHighPctPt >= 0 ? '+' : ''}{ciHighPctPt.toFixed(2)}%p]
                  </b>
                </div>
              </div>

              <div
                className={`lab-verdict ${
                  srmFail ? 'is-bad' : pVal < 0.05 && diffPctPt > 0 ? 'is-good' : pVal < 0.05 ? 'is-bad' : 'is-warn'
                }`}
              >
                {srmFail
                  ? `SRM 경고(χ²=${srmChi2.toFixed(1)}, p<0.001)! A(${nA.toLocaleString()})와 B(${nB.toLocaleString()}) 표본 비율이 크게 깨졌습니다. 전환율 판정을 중단하고 배정/로그 누락 버그부터 조사하세요.`
                  : pVal < 0.05 && diffPctPt > 0
                    ? `통계적 유의(p=${pVal < 0.0001 ? '<0.0001' : pVal.toFixed(4)}): B안이 +${diffPctPt.toFixed(2)}%p(상대 +${relLiftPct.toFixed(1)}%) 우세하며 95% CI에 0이 포함되지 않습니다. 가드레일 점검 후 배포 검토 가능!`
                    : pVal < 0.05
                      ? `통계적으로 유의한 하락(${diffPctPt.toFixed(2)}%p, p=${pVal.toFixed(4)}): B안이 전환율을 악화시켰습니다. 즉시 기각·롤백하세요.`
                      : `유의수준 미달(p=${pVal.toFixed(4)} ≥ 0.05): 95% 신뢰구간에 0이 포함되어 우연한 차이를 배제할 수 없습니다. Peeking 중단 또는 추가 표본 확보가 필요합니다.`}
              </div>
            </>
          )}
        </section>

        {/* Lab 2: Funnel Conversion & LTV/CAC Unit Economics Simulator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 1-2 · 1-4</span>
            <h2>② 퍼널 전환율 &amp; LTV/CAC 유닛 이코노믹스 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            퍼널 각 단계 전환율과 월 ARPU·매출총이익률·월 이탈률(Churn)·CAC를 조정해 최종 유료 고객 수, LTV/CAC 비율(3:1 법칙), CAC 회수 기간을 진단합니다.
          </p>

          <div className="slider-row">
            <label>
              월 방문자 <b>{monthlyVisits.toLocaleString()}명</b> → 1단계(상세/가입) <b>{step1Pct}%</b> → 2단계(장바구니) <b>{step2Pct}%</b> → 3단계(결제) <b>{step3Pct}%</b>
            </label>
            <input
              type="range"
              min={5}
              max={60}
              step={1}
              value={step2Pct}
              onChange={(e) => setStep2Pct(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              최종 결제 전환율(3단계) <b>{step3Pct}%</b> (전체 End-to-End {endToEndCvr.toFixed(2)}% · {paidCustomers.toLocaleString()}명)
            </label>
            <input
              type="range"
              min={10}
              max={85}
              step={1}
              value={step3Pct}
              onChange={(e) => setStep3Pct(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              월 ARPU <b>{monthlyArpuK}천 원</b> · 매출총이익률 <b>{grossMarginPct}%</b> (월 공헌이익 {monthlyContribK.toFixed(1)}천 원)
            </label>
            <input
              type="range"
              min={15}
              max={90}
              step={5}
              value={grossMarginPct}
              onChange={(e) => setGrossMarginPct(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              월 이탈률 (Monthly Churn) <b>{monthlyChurnPct.toFixed(1)}%</b> (기대 유지 {expectedMonths.toFixed(1)}개월)
            </label>
            <input
              type="range"
              min={1.0}
              max={20.0}
              step={0.5}
              value={monthlyChurnPct}
              onChange={(e) => setMonthlyChurnPct(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              고객 획득 비용 (CAC) <b>{cacK}천 원</b> (월 방문자 {monthlyVisits.toLocaleString()}명 기준)
            </label>
            <input
              type="range"
              min={20}
              max={400}
              step={10}
              value={cacK}
              onChange={(e) => setCacK(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>고객 생애 가치 (LTV)</span>
              <b>{Math.round(ltvK).toLocaleString()}천 원</b>
            </div>
            <div className="lab-m">
              <span>LTV / CAC 비율</span>
              <b className={ltvCacRatio >= 3 ? 'good' : ltvCacRatio >= 1 ? 'warn' : 'bad'}>
                {ltvCacRatio.toFixed(2)}×
              </b>
            </div>
            <div className="lab-m">
              <span>CAC 회수 기간</span>
              <b className={paybackMonths <= 12 ? 'good' : paybackMonths <= 18 ? 'warn' : 'bad'}>
                {paybackMonths.toFixed(1)}개월
              </b>
            </div>
          </div>

          <div className="lab-subbox" style={{ marginTop: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span>퍼널 통과 (방문 → 상세 → 장바구니 → 결제)</span>
              <b>
                {monthlyVisits.toLocaleString()} → {step1Users.toLocaleString()} → {step2Users.toLocaleString()} → {paidCustomers.toLocaleString()}명
              </b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span>월 신규 코호트 평생 순기여이익 (LTV - CAC)</span>
              <b className={netCohortProfitM >= 0 ? 'good' : 'bad'}>
                {netCohortProfitM >= 0 ? '+' : ''}{netCohortProfitM.toFixed(1)}백만 원
              </b>
            </div>
          </div>

          <div className="eng-modes" style={{ marginTop: 10 }}>
            <button
              type="button"
              className="eng-btn"
              onClick={() => {
                setMonthlyVisits(50000);
                setStep1Pct(40);
                setStep2Pct(20);
                setStep3Pct(50);
                setMonthlyArpuK(35);
                setGrossMarginPct(75);
                setMonthlyChurnPct(4.0);
                setCacK(120);
              }}
            >
              프리셋: 건전 B2B SaaS
            </button>
            <button
              type="button"
              className="eng-btn"
              onClick={() => {
                setMonthlyVisits(80000);
                setStep1Pct(45);
                setStep2Pct(16);
                setStep3Pct(45);
                setMonthlyArpuK(45);
                setGrossMarginPct(25);
                setMonthlyChurnPct(12.0);
                setCacK(110);
              }}
            >
              프리셋: 저마진 적자 커머스
            </button>
          </div>

          <div className={`lab-verdict ${unitHealth}`}>
            {ltvCacRatio < 1.0
              ? `적자 성장 경고(LTV/CAC ${ltvCacRatio.toFixed(2)}× < 1.0): 고객을 데려올수록 손해가 커집니다! 유료 광고를 즉시 축소하고 이탈률(${monthlyChurnPct}%)과 마진율(${grossMarginPct}%)부터 복구하세요.`
              : ltvCacRatio < 3.0 || paybackMonths > 12
                ? `주의 구간(LTV/CAC ${ltvCacRatio.toFixed(2)}×, 회수 ${paybackMonths.toFixed(1)}개월): 수익은 나지만 안전 기준(3.0× 이상 · 12개월 이내)에 미달합니다. 월 이탈률을 1%p만 낮춰도 LTV가 극적으로 개선됩니다.`
                : `건전한 스케일업 구간(LTV/CAC ${ltvCacRatio.toFixed(2)}×, 회수 ${paybackMonths.toFixed(1)}개월)! 퍼널 2·3단계 전환율을 높이고 마케팅 예산을 공격적으로 확장할 수 있습니다.`}
          </div>
        </section>

        {/* Lab 3 (Wide): Simpson's Paradox & Confounder Interactive Simulator */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 0-3 · 6-1</span>
            <h2>③ 심슨의 역설(Simpson&apos;s Paradox) &amp; 교란변수(Confounder) 인터랙티브 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            모바일과 PC 두 세그먼트에서 모두 A안이 B안을 이기고 있는데도, 교란변수(기기 구성비) 슬라이더를 움직이면 전체 합산 전환율 순위가 B안 승리로 완전히 뒤집히는 역설을 직접 체험하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 14 }}>
            <button
              type="button"
              className="eng-btn"
              onClick={() => {
                setMobCvrA(5.0);
                setMobCvrB(4.0);
                setPcCvrA(20.0);
                setPcCvrB(18.0);
                setAPcShare(20);
                setBPcShare(80);
              }}
            >
              역설 발생 프리셋 (A가 전부 이기는데 합산은 B 승!)
            </button>
            <button
              type="button"
              className="eng-btn"
              onClick={() => {
                setMobCvrA(5.0);
                setMobCvrB(4.0);
                setPcCvrA(20.0);
                setPcCvrB(18.0);
                setAPcShare(50);
                setBPcShare(50);
              }}
            >
              무작위 배정 복구 (50:50 균등 배정 → 역설 소멸)
            </button>
          </div>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">① 교란변수(기기 구성비) &amp; 세그먼트별 실력 조작</h3>
              <div className="slider-row">
                <label>
                  A안 내 PC 트래픽 비중 <b>{aPcShare}%</b> (PC {aPcN}명 · 모바일 {aMobN}명)
                </label>
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={5}
                  value={aPcShare}
                  onChange={(e) => setAPcShare(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  B안 내 PC 트래픽 비중 <b>{bPcShare}%</b> (PC {bPcN}명 · 모바일 {bMobN}명)
                </label>
                <input
                  type="range"
                  min={5}
                  max={95}
                  step={5}
                  value={bPcShare}
                  onChange={(e) => setBPcShare(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  모바일 전환율: A안 <b>{mobCvrA.toFixed(1)}%</b> vs B안 <b>{mobCvrB.toFixed(1)}%</b>
                </label>
                <input
                  type="range"
                  min={1}
                  max={12}
                  step={0.5}
                  value={mobCvrA}
                  onChange={(e) => setMobCvrA(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  PC 전환율 (고전환 세그먼트): A안 <b>{pcCvrA.toFixed(1)}%</b> vs B안 <b>{pcCvrB.toFixed(1)}%</b>
                </label>
                <input
                  type="range"
                  min={10}
                  max={35}
                  step={1}
                  value={pcCvrA}
                  onChange={(e) => setPcCvrA(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  B안 모바일 / PC 전환율 미세 조정 (현재 PC {pcCvrB.toFixed(1)}%)
                </label>
                <input
                  type="range"
                  min={8}
                  max={32}
                  step={1}
                  value={pcCvrB}
                  onChange={(e) => setPcCvrB(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <h3 className="lab-h3">② 세그먼트별 승자 vs 전체 합산 착시 비교</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>모바일 (A vs B)</span>
                  <b className={mobCvrA >= mobCvrB ? 'good' : 'warn'}>
                    {mobCvrA.toFixed(1)}% vs {mobCvrB.toFixed(1)}%
                  </b>
                </div>
                <div className="lab-m">
                  <span>PC (A vs B)</span>
                  <b className={pcCvrA >= pcCvrB ? 'good' : 'warn'}>
                    {pcCvrA.toFixed(1)}% vs {pcCvrB.toFixed(1)}%
                  </b>
                </div>
                <div className="lab-m">
                  <span>전체 단순 합산</span>
                  <b className={paradoxActive ? 'bad' : 'good'}>
                    A {overallA.toFixed(1)}% vs B {overallB.toFixed(1)}%
                  </b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 14 }}>
                {[
                  { name: `전체 합산 A안 (PC 비중 ${aPcShare}%)`, val: overallA, color: '#3b82f6' },
                  { name: `전체 합산 B안 (PC 비중 ${bPcShare}%)`, val: overallB, color: paradoxActive ? '#ef4444' : '#f59e0b' },
                  { name: '층화 보정(50:50 공정비교) A안', val: stratifiedA, color: '#10b981' },
                  { name: '층화 보정(50:50 공정비교) B안', val: stratifiedB, color: '#64748b' }
                ].map((row) => (
                  <div className="rp-row" key={row.name}>
                    <div className="rp-row__top">
                      <span>{row.name}</span>
                      <b>{row.val.toFixed(1)}%</b>
                    </div>
                    <div className="rp-track">
                      <span
                        style={{
                          width: `${Math.max(4, (row.val / maxBarRate) * 100).toFixed(1)}%`,
                          background: row.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className={`lab-verdict ${paradoxActive ? 'is-bad' : 'is-good'}`}>
                {paradoxActive
                  ? `심슨의 역설 발동! 모바일(${mobCvrA.toFixed(1)}% vs ${mobCvrB.toFixed(1)}%)과 PC(${pcCvrA.toFixed(1)}% vs ${pcCvrB.toFixed(1)}%) 모두 ${aWinsBothSegs ? 'A안' : 'B안'}이 우세하지만, 고전환 PC 비중 불균형(${aPcShare}% vs ${bPcShare}%) 때문에 합산 평균은 ${overallB > overallA ? 'B안' : 'A안'}(${Math.max(overallA, overallB).toFixed(1)}%) 승리로 완전히 뒤집혔습니다! 반드시 층화 분해(공정비교 ${stratifiedA.toFixed(1)}% vs ${stratifiedB.toFixed(1)}%)로 판정하세요.`
                  : `역설 없음(일관된 결론): 현재 기기 구성비(${aPcShare}% vs ${bPcShare}%)에서는 세그먼트별 우열과 전체 합산(${overallA.toFixed(1)}% vs ${overallB.toFixed(1)}%)의 방향이 일치합니다. A안과 B안의 PC 비중 차이를 크게 벌려 역설이 생기는 순간을 확인해 보세요!`}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
