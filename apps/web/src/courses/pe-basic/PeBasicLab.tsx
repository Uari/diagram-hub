import React, { useState } from 'react';

export const PeBasicLab: React.FC = () => {
  // =========================================================================
  // Lab 1: EVM (Earned Value Management) Schedule & Cost Diagnostics
  // =========================================================================
  const [bac, setBac] = useState(100); // 총 승인 예산 (억원 단위: 10억 = 100 / 0.1억 단위 -> 여기서는 억원 정수: 20~500억)
  const [pv, setPv] = useState(50); // 계획가치 (억원)
  const [ev, setEv] = useState(40); // 획득가치 (억원)
  const [ac, setAc] = useState(50); // 실제원가 (억원)

  const sv = ev - pv;
  const cv = ev - ac;
  const spi = pv > 0 ? ev / pv : 1;
  const cpi = ac > 0 ? ev / ac : 1;
  const eac = cpi > 0 ? bac / cpi : bac;
  const etc = Math.max(0, eac - ac);
  const vac = bac - eac;
  const tcpiDenom = bac - ac;
  const tcpi = tcpiDenom > 0 ? (bac - ev) / tcpiDenom : Infinity;

  const scheduleStatus = spi >= 1.0 ? '정상/선행' : spi >= 0.9 ? '경미 지연' : '심각 지연';
  const costStatus = cpi >= 1.0 ? '절감/양호' : cpi >= 0.9 ? '경미 초과' : '예산 초과 위험';

  const evmVerdictTone = spi >= 1 && cpi >= 1 ? 'is-good' : spi < 0.85 || cpi < 0.85 ? 'is-bad' : 'is-warn';
  const evmVerdictText =
    spi >= 1 && cpi >= 1
      ? `일정(SPI ${spi.toFixed(2)})과 원가(CPI ${cpi.toFixed(2)}) 모두 기준선(1.0) 이상으로 매우 건강합니다. 현재 효율 유지 시 최종 완료 원가(EAC)는 ${eac.toFixed(1)}억 원으로 총예산 대비 ${Math.abs(vac).toFixed(1)}억 원 절감이 예측됩니다.`
      : spi < 1 && cpi < 1
        ? `경고: 일정 지연(SPI ${spi.toFixed(2)})과 원가 초과(CPI ${cpi.toFixed(2)})가 동시에 발생한 최악의 적신호입니다! 현재 추세라면 총 ${eac.toFixed(1)}억 원(예산 대비 ${Math.abs(vac).toFixed(1)}억 초과)이 들며, 남은 예산으로 완수하려면 원가 효율(TCPI)을 ${Number.isFinite(tcpi) ? tcpi.toFixed(2) : '불가'}까지 끌어올려야 합니다.`
        : spi < 1
          ? `원가 효율(CPI ${cpi.toFixed(2)})은 양호하나 일정이 지연(SPI ${spi.toFixed(2)})되고 있습니다. 여유 원가를 활용해 주공정(Critical Path)에 Crashing(인력 투입) 또는 Fast Tracking을 검토하세요.`
          : `일정은 앞서가고 있으나(SPI ${spi.toFixed(2)}), 과도한 비용 투입으로 원가가 초과(CPI ${cpi.toFixed(2)}) 중입니다. 최종 예상 원가(EAC) ${eac.toFixed(1)}억 원 통제를 위해 범위 크리프(Scope Creep)와 자원 낭비를 점검하세요.`;

  const maxEvmBar = Math.max(bac, eac, pv, ev, ac, 1);

  // =========================================================================
  // Lab 2: SW Function Point (FP) Simple Method & PERT 3-Point Estimator
  // =========================================================================
  const [lab2Mode, setLab2Mode] = useState<'fp' | 'pert'>('fp');

  // FP Simple Method State (KOSA average weights: ILF 7.5, EIF 5.4, EI 4.0, EO 5.2, EQ 3.9)
  const [ilf, setIlf] = useState(12);
  const [eif, setEif] = useState(6);
  const [ei, setEi] = useState(28);
  const [eo, setEo] = useState(14);
  const [eq, setEq] = useState(20);
  const [adjFactor, setAdjFactor] = useState(1.08); // 보정계수 (규모·연계·성능·보안)
  const fpUnitPriceKrw = 605_784; // KOSA 최근 기준 근사 FP 단가 (원)

  const totalFp = ilf * 7.5 + eif * 5.4 + ei * 4.0 + eo * 5.2 + eq * 3.9;
  const estDevCostM = (totalFp * fpUnitPriceKrw * adjFactor) / 1_000_000; // 백만원
  const dataFp = ilf * 7.5 + eif * 5.4;
  const txFp = ei * 4.0 + eo * 5.2 + eq * 3.9;

  // PERT 3-Point Estimation State
  const [optO, setOptO] = useState(10); // 낙관치 O (일)
  const [modeM, setModeM] = useState(16); // 최빈치 M (일)
  const [pessP, setPessP] = useState(34); // 비관치 P (일)

  const safeM = Math.max(optO, Math.min(pessP, modeM));
  const safeP = Math.max(safeM, pessP);
  const pertE = (optO + 4 * safeM + safeP) / 6;
  const pertSigma = (safeP - optO) / 6;
  const pertVar = pertSigma * pertSigma;
  const ci68Low = Math.max(0, pertE - pertSigma);
  const ci68High = pertE + pertSigma;
  const ci95Low = Math.max(0, pertE - 2 * pertSigma);
  const ci95High = pertE + 2 * pertSigma;

  // =========================================================================
  // Lab 3 (Wide): PE 1교시(100분/10문항) · 2~4교시(100분/4문항) 시간 & 페이지 플래너
  // =========================================================================
  const [sessionType, setSessionType] = useState<'p1' | 'p24'>('p1');
  const [pickMins, setPickMins] = useState(5); // 문제 선택 & 개요 스케치 시간 (분)
  const [bufferMins, setBufferMins] = useState(3); // 마지막 검토·오타 수정 여유시간 (분)
  const [targetPagesPerQ, setTargetPagesPerQ] = useState(1.2); // 문항당 목표 페이지 (1교시 기본 1.2p, 2~4교시 3.0p)
  const [writeLinesPerMin, setWriteLinesPerMin] = useState(3.2); // 분당 필기 속도 (줄/분, 22줄=1p)

  const handleSessionChange = (next: 'p1' | 'p24') => {
    setSessionType(next);
    if (next === 'p1') {
      setPickMins(5);
      setBufferMins(3);
      setTargetPagesPerQ(1.2);
    } else {
      setPickMins(6);
      setBufferMins(4);
      setTargetPagesPerQ(3.0);
    }
  };

  const qCount = sessionType === 'p1' ? 10 : 4;
  const totalExamMins = 100;
  const writingPoolMins = Math.max(40, totalExamMins - pickMins - bufferMins);
  const minsPerQ = writingPoolMins / qCount;
  const totalTargetPages = targetPagesPerQ * qCount; // 답안지 총 14페이지 한도
  const linesPerPage = 22;
  const requiredLinesPerQ = targetPagesPerQ * linesPerPage;
  const actualWriteMinsNeededPerQ = requiredLinesPerQ / writeLinesPerMin;
  const totalWriteMinsNeeded = actualWriteMinsNeededPerQ * qCount;
  const finishMarginMins = writingPoolMins - totalWriteMinsNeeded;

  const pageOverflow = totalTargetPages > 14;
  const timeShortage = finishMarginMins < 0;

  const part1Mins = minsPerQ * 0.2;
  const part2Mins = minsPerQ * 0.6;
  const part3Mins = minsPerQ * 0.2;

  const plannerTone = pageOverflow || timeShortage ? 'is-bad' : totalTargetPages < 10 ? 'is-warn' : 'is-good';
  const plannerVerdict = pageOverflow
    ? `목표 총 분량(${totalTargetPages.toFixed(1)}페이지)이 실제 답안지 한도(14페이지)를 초과했습니다! 문항당 목표 페이지를 ${sessionType === 'p1' ? '1.1~1.3p' : '2.8~3.2p'} 범위로 조정하세요.`
    : timeShortage
      ? `현재 필기 속도(${writeLinesPerMin.toFixed(1)}줄/분)로는 ${qCount}문항 완주에 ${Math.abs(finishMarginMins).toFixed(1)}분이 부족합니다! 줄글을 줄이고 도식/표 비중을 높이거나, 문항당 목표 분량을 낮춰 시간 내 전 문항 완주를 최우선으로 지키세요.`
      : totalTargetPages < 10
        ? `시간 여유(${finishMarginMins.toFixed(1)}분 남음)는 충분하지만 총 분량(${totalTargetPages.toFixed(1)}p)이 다소 얇습니다. 2단 본론에 핵심 비교표나 아키텍처 도식을 보강해 최소 11~12페이지 밀도를 확보하세요.`
        : `최적의 합격 페이스입니다! 문제 선택(${pickMins}분) 후 문항당 ${minsPerQ.toFixed(1)}분씩 총 ${totalTargetPages.toFixed(1)}페이지(14p 대비 ${((totalTargetPages / 14) * 100).toFixed(0)}%)를 작성하고, 종료 전 ${(finishMarginMins + bufferMins).toFixed(1)}분간 오타와 핵심 키워드 강조를 마무리할 수 있습니다.`;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE PE-BASIC LABS · 3 SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            정보관리기술사 핵심 기본편 실전 실험실
          </h1>
          <p className="subtitle">
            시험장 계산 문제 단골인 EVM(SPI·CPI·EAC)과 기능점수(FP)·PERT 3점 추정을 직접 계산하고, 100분 논술 답안지 시간·페이지 배분 전략까지 시뮬레이션하세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: EVM Calculator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 3-2 · 원가/공정</span>
            <h2>1. EVM(획득가치관리) 공정·원가 진단 계산기</h2>
          </div>
          <p className="lab-desc">
            총예산(BAC)과 현재 시점의 계획가치(PV)·획득가치(EV)·실제원가(AC)를 조절해 <code>SV · CV · SPI · CPI · EAC</code> 진단을 즉시 확인하세요.
          </p>

          <div className="slider-row">
            <label>
              총 승인 예산 (BAC) <b>{bac}억 원</b>
            </label>
            <input
              type="range"
              min={20}
              max={300}
              step={10}
              value={bac}
              onChange={(e) => {
                const nextBac = Number(e.target.value);
                setBac(nextBac);
                if (pv > nextBac) setPv(nextBac);
                if (ev > nextBac) setEv(nextBac);
              }}
            />
          </div>
          <div className="slider-row">
            <label>
              계획가치 (PV · 오늘까지 계획 진척) <b>{pv}억 원</b> ({Math.round((pv / bac) * 100)}%)
            </label>
            <input
              type="range"
              min={5}
              max={bac}
              step={5}
              value={pv}
              onChange={(e) => setPv(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              획득가치 (EV · 실제 완료 작업 가치) <b>{ev}억 원</b> ({Math.round((ev / bac) * 100)}%)
            </label>
            <input
              type="range"
              min={5}
              max={bac}
              step={5}
              value={ev}
              onChange={(e) => setEv(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              실제원가 (AC · 실제 지출 비용) <b>{ac}억 원</b>
            </label>
            <input
              type="range"
              min={5}
              max={Math.round(bac * 1.4)}
              step={5}
              value={ac}
              onChange={(e) => setAc(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>SPI (EV/PV · 일정)</span>
              <b className={spi >= 1 ? 'good' : spi >= 0.9 ? 'warn' : 'bad'}>
                {spi.toFixed(2)} ({scheduleStatus})
              </b>
            </div>
            <div className="lab-m">
              <span>CPI (EV/AC · 원가)</span>
              <b className={cpi >= 1 ? 'good' : cpi >= 0.9 ? 'warn' : 'bad'}>
                {cpi.toFixed(2)} ({costStatus})
              </b>
            </div>
            <div className="lab-m">
              <span>EAC (최종 예상원가)</span>
              <b className={eac <= bac ? 'good' : eac <= bac * 1.15 ? 'warn' : 'bad'}>
                {eac.toFixed(1)}억 원
              </b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {[
              { name: `총 승인 예산 (BAC)`, val: bac, color: '#64748b' },
              { name: `계획가치 (PV) · SV = ${sv >= 0 ? '+' : ''}${sv}억`, val: pv, color: '#3b82f6' },
              { name: `획득가치 (EV) · CV = ${cv >= 0 ? '+' : ''}${cv}억`, val: ev, color: '#10b981' },
              { name: `실제원가 (AC) · 잔여 ETC = ${etc.toFixed(1)}억`, val: ac, color: ac > ev ? '#ef4444' : '#0ea5e9' },
              { name: `완료 시점 추정 총원가 (EAC = BAC/CPI)`, val: eac, color: eac > bac ? '#ef4444' : '#10b981' }
            ].map((row) => (
              <div className="rp-row" key={row.name}>
                <div className="rp-row__top">
                  <span>{row.name}</span>
                  <b>{row.val.toFixed(1)}억</b>
                </div>
                <div className="rp-track">
                  <span style={{ width: `${Math.max(4, (row.val / maxEvmBar) * 100).toFixed(1)}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className={`lab-verdict ${evmVerdictTone}`} style={{ marginTop: 12 }}>
            {evmVerdictText}
          </div>
        </section>

        {/* Lab 2: SW Function Point (FP) & PERT 3-Point Estimator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 2-2 · 3-1</span>
            <h2>2. 기능점수(FP) 대가산정 &amp; PERT 3점 추정 계산기</h2>
          </div>
          <p className="lab-desc">
            SW 사업 대가산정 간이법(<code>ILF·EIF·EI·EO·EQ</code>)과 불확실한 일정의 확률 추정(<code>PERT: O·M·P</code>)을 전환하며 계산 공식을 체화하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn${lab2Mode === 'fp' ? ' is-active' : ''}`}
              onClick={() => setLab2Mode('fp')}
            >
              SW 기능점수 (FP 간이법)
            </button>
            <button
              type="button"
              className={`eng-btn${lab2Mode === 'pert' ? ' is-active' : ''}`}
              onClick={() => setLab2Mode('pert')}
            >
              PERT 3점 추정 (O · M · P)
            </button>
          </div>

          {lab2Mode === 'fp' ? (
            <>
              <div className="slider-row">
                <label>
                  ILF (내부논리파일 × 7.5) <b>{ilf}개</b> → {(ilf * 7.5).toFixed(1)} FP
                </label>
                <input type="range" min={0} max={50} step={1} value={ilf} onChange={(e) => setIlf(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  EIF (외부연계파일 × 5.4) <b>{eif}개</b> → {(eif * 5.4).toFixed(1)} FP
                </label>
                <input type="range" min={0} max={40} step={1} value={eif} onChange={(e) => setEif(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  EI (외부입력 × 4.0) <b>{ei}개</b> → {(ei * 4.0).toFixed(1)} FP
                </label>
                <input type="range" min={0} max={80} step={2} value={ei} onChange={(e) => setEi(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  EO (외부출력/가공 × 5.2) <b>{eo}개</b> → {(eo * 5.2).toFixed(1)} FP
                </label>
                <input type="range" min={0} max={60} step={1} value={eo} onChange={(e) => setEo(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  EQ (외부조회/단순 × 3.9) <b>{eq}개</b> → {(eq * 3.9).toFixed(1)} FP
                </label>
                <input type="range" min={0} max={80} step={2} value={eq} onChange={(e) => setEq(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  복합 보정계수 (규모·연계·성능·보안) <b>{adjFactor.toFixed(2)}×</b>
                </label>
                <input
                  type="range"
                  min={0.85}
                  max={1.45}
                  step={0.01}
                  value={adjFactor}
                  onChange={(e) => setAdjFactor(Number(e.target.value))}
                />
              </div>

              <div className="lab-metrics">
                <div className="lab-m">
                  <span>총 기능점수 (FP)</span>
                  <b className="good">{totalFp.toFixed(1)} FP</b>
                </div>
                <div className="lab-m">
                  <span>데이터 / 트랜잭션</span>
                  <b>
                    {dataFp.toFixed(0)} / {txFp.toFixed(0)}
                  </b>
                </div>
                <div className="lab-m">
                  <span>추정 SW 개발원가</span>
                  <b className="good">{Math.round(estDevCostM).toLocaleString()}백만 원</b>
                </div>
              </div>

              <div className="lab-subbox" style={{ marginTop: 12, fontSize: 13 }}>
                공식: <code>총 FP({totalFp.toFixed(1)}) × 단가(약 60.6만 원) × 보정계수({adjFactor.toFixed(2)})</code> = 약{' '}
                <b>{(estDevCostM / 100).toFixed(2)}억 원</b> (이윤·직접경비 별도)
              </div>
            </>
          ) : (
            <>
              <div className="slider-row">
                <label>
                  낙관치 O (최적 시나리오) <b>{optO}일</b>
                </label>
                <input
                  type="range"
                  min={2}
                  max={40}
                  step={1}
                  value={optO}
                  onChange={(e) => {
                    const nextO = Number(e.target.value);
                    setOptO(nextO);
                    if (modeM < nextO) setModeM(nextO);
                    if (pessP < nextO) setPessP(nextO);
                  }}
                />
              </div>
              <div className="slider-row">
                <label>
                  최빈치 M (가장 가능성 높음) <b>{safeM}일</b>
                </label>
                <input
                  type="range"
                  min={optO}
                  max={60}
                  step={1}
                  value={safeM}
                  onChange={(e) => {
                    const nextM = Number(e.target.value);
                    setModeM(nextM);
                    if (pessP < nextM) setPessP(nextM);
                  }}
                />
              </div>
              <div className="slider-row">
                <label>
                  비관치 P (최악 리스크 발생) <b>{safeP}일</b>
                </label>
                <input
                  type="range"
                  min={safeM}
                  max={90}
                  step={1}
                  value={safeP}
                  onChange={(e) => setPessP(Number(e.target.value))}
                />
              </div>

              <div className="lab-metrics">
                <div className="lab-m">
                  <span>기대시간 E</span>
                  <b className="good">{pertE.toFixed(1)}일</b>
                </div>
                <div className="lab-m">
                  <span>표준편차 σ</span>
                  <b className={pertSigma > 5 ? 'bad' : pertSigma > 3 ? 'warn' : 'good'}>±{pertSigma.toFixed(2)}일</b>
                </div>
                <div className="lab-m">
                  <span>분산 (σ²)</span>
                  <b>{pertVar.toFixed(2)}</b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 12 }}>
                {[
                  { name: `68.2% 신뢰구간 (E ± 1σ): ${ci68Low.toFixed(1)}일 ~ ${ci68High.toFixed(1)}일`, val: ci68High, color: '#3b82f6' },
                  { name: `95.4% 신뢰구간 (E ± 2σ): ${ci95Low.toFixed(1)}일 ~ ${ci95High.toFixed(1)}일`, val: ci95High, color: '#10b981' },
                  { name: `비관치 최대 한계 (P): ${safeP}일`, val: safeP, color: '#ef4444' }
                ].map((row) => (
                  <div className="rp-row" key={row.name}>
                    <div className="rp-row__top">
                      <span>{row.name}</span>
                      <b>{row.val.toFixed(1)}일</b>
                    </div>
                    <div className="rp-track">
                      <span
                        style={{
                          width: `${Math.max(5, (row.val / Math.max(ci95High, safeP, 1)) * 100).toFixed(1)}%`,
                          background: row.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="lab-subbox" style={{ marginTop: 12, fontSize: 13 }}>
                베타분포 공식: <code>E = ({optO} + 4×{safeM} + {safeP}) / 6 = {pertE.toFixed(2)}일</code> ·{' '}
                <code>σ = ({safeP} - {optO}) / 6 = {pertSigma.toFixed(2)}일</code>. 95% 확률로 납기를 지키려면 최소{' '}
                <b>{Math.ceil(ci95High)}일</b> 일정 버퍼가 필요합니다.
              </div>
            </>
          )}
        </section>

        {/* Lab 3 (Wide): PE 1교시 / 2~4교시 시간 배분 & 답안 페이지 플래너 */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 0-1 · 0-2 · 실전 전략</span>
            <h2>3. 정보관리기술사 100분 시간 배분 &amp; 14페이지 답안지 플래너</h2>
          </div>
          <p className="lab-desc">
            1교시 단답형(13중 10문항 · 100분)과 2~4교시 서술형(6중 4문항 · 100분)의 문제 선택 시간, 필기 속도(22줄/페이지), 문항당 목표 페이지에 따른 완주 가능성을 시뮬레이션하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 14 }}>
            <button
              type="button"
              className={`eng-btn${sessionType === 'p1' ? ' is-active' : ''}`}
              onClick={() => handleSessionChange('p1')}
            >
              1교시 단답형 (100분 · 10문항 · 각 10점)
            </button>
            <button
              type="button"
              className={`eng-btn${sessionType === 'p24' ? ' is-active' : ''}`}
              onClick={() => handleSessionChange('p24')}
            >
              2~4교시 서술형 (100분 · 4문항 · 각 25점)
            </button>
          </div>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">1. 나의 시험장 페이스 설정</h3>
              <div className="slider-row">
                <label>
                  초반 문제 선택 &amp; 목차 스케치 시간 <b>{pickMins}분</b>
                </label>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={pickMins}
                  onChange={(e) => setPickMins(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  종료 전 최종 검토 · 오타 수정 여유 <b>{bufferMins}분</b>
                </label>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={bufferMins}
                  onChange={(e) => setBufferMins(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  문항당 목표 작성 분량 <b>{targetPagesPerQ.toFixed(1)}페이지</b> (총 {totalTargetPages.toFixed(1)} / 14p)
                </label>
                <input
                  type="range"
                  min={sessionType === 'p1' ? 0.8 : 2.0}
                  max={sessionType === 'p1' ? 1.6 : 3.8}
                  step={0.1}
                  value={targetPagesPerQ}
                  onChange={(e) => setTargetPagesPerQ(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  나의 수기 필기 속도 (도식/표 포함) <b>{writeLinesPerMin.toFixed(1)}줄/분</b> (1p당 {(22 / writeLinesPerMin).toFixed(1)}분)
                </label>
                <input
                  type="range"
                  min={2.0}
                  max={4.5}
                  step={0.1}
                  value={writeLinesPerMin}
                  onChange={(e) => setWriteLinesPerMin(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <h3 className="lab-h3">2. 문항당 시간표 &amp; 3단 구조 배분 진단</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>문항당 배정 시간</span>
                  <b className="good">{minsPerQ.toFixed(1)}분</b>
                </div>
                <div className="lab-m">
                  <span>총 작성 페이지</span>
                  <b className={pageOverflow ? 'bad' : totalTargetPages >= 11 ? 'good' : 'warn'}>
                    {totalTargetPages.toFixed(1)} / 14p
                  </b>
                </div>
                <div className="lab-m">
                  <span>시간 여유 (완주)</span>
                  <b className={timeShortage ? 'bad' : 'good'}>
                    {finishMarginMins >= 0 ? `+${finishMarginMins.toFixed(1)}분` : `${finishMarginMins.toFixed(1)}분 부족`}
                  </b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 14 }}>
                {[
                  {
                    name: `1단 개요 (정의·배경 · 20%): 약 ${(requiredLinesPerQ * 0.2).toFixed(0)}줄`,
                    val: part1Mins,
                    color: '#3b82f6'
                  },
                  {
                    name: `2단 본론 (핵심 도식 + 비교표 · 60%): 약 ${(requiredLinesPerQ * 0.6).toFixed(0)}줄`,
                    val: part2Mins,
                    color: '#10b981'
                  },
                  {
                    name: `3단 결론 (한계·로드맵·기술사 제언 · 20%): 약 ${(requiredLinesPerQ * 0.2).toFixed(0)}줄`,
                    val: part3Mins,
                    color: '#8b5cf6'
                  }
                ].map((row) => (
                  <div className="rp-row" key={row.name}>
                    <div className="rp-row__top">
                      <span>{row.name}</span>
                      <b>{row.val.toFixed(1)}분 / 문항</b>
                    </div>
                    <div className="rp-track">
                      <span style={{ width: `${Math.max(8, (row.val / minsPerQ) * 100).toFixed(1)}%`, background: row.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className={`lab-verdict ${plannerTone}`} style={{ marginTop: 12 }}>
                {plannerVerdict}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
