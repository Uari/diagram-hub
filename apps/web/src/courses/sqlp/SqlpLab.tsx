import React, { useState } from 'react';

export const SqlpLab: React.FC = () => {
  // =========================================================================
  // Lab 1: NL vs Sort Merge vs Hash Join Block I/O & Execution Time Simulator
  // =========================================================================
  const [outerRows, setOuterRows] = useState(500);
  const [innerBlocks, setInnerBlocks] = useState(8000);
  const [indexBlevel, setIndexBlevel] = useState(3);
  const [hasInnerIndex, setHasInnerIndex] = useState(true);
  const [topNOnly, setTopNOnly] = useState(false);
  const [nonEqui, setNonEqui] = useState(false);

  const outerBlocks = Math.max(20, Math.round(outerRows / 40));
  const mreadFactor = 8; // Multiblock I/O cost reduction vs Single Block I/O

  // Nested Loop Join estimation
  const effectiveOuter = topNOnly ? Math.min(outerRows, 20) : outerRows;
  const nlInnerPerRow = hasInnerIndex ? indexBlevel + 1.4 : innerBlocks / mreadFactor;
  const nlBlocks = Math.round((topNOnly ? Math.min(outerBlocks, 5) : outerBlocks) + effectiveOuter * nlInnerPerRow);
  const nlMs = Math.round(nlBlocks * 0.08 + effectiveOuter * 0.015);

  // Sort Merge Join estimation (reads both sides fully + PGA/Temp sort)
  const smSortOverhead = Math.round((outerBlocks + innerBlocks) * 0.35 + (outerRows > 15000 ? outerBlocks * 0.6 : 0));
  const smBlocks = Math.round(outerBlocks / mreadFactor + innerBlocks / mreadFactor + smSortOverhead);
  const smMs = Math.round((outerBlocks + innerBlocks) * 0.018 + (outerRows + innerBlocks * 8) * 0.0028);

  // Hash Join estimation (Equi-join only; small side Build in PGA + large side Probe)
  const buildBlocks = Math.min(outerBlocks, innerBlocks);
  const tempSpillPenalty = buildBlocks > 2500 ? Math.round((buildBlocks - 2500) * 0.9) : 0;
  const hashBlocks = Math.round(outerBlocks / mreadFactor + innerBlocks / mreadFactor + tempSpillPenalty);
  const hashMs = Math.round((outerBlocks + innerBlocks) * 0.015 + buildBlocks * 0.03 + tempSpillPenalty * 0.14);

  const joinWinner = (() => {
    if (nonEqui) {
      return nlMs <= smMs ? 'NL' : 'MERGE';
    }
    if (nlMs <= hashMs && nlMs <= smMs) return 'NL';
    if (hashMs <= smMs) return 'HASH';
    return 'MERGE';
  })();

  const maxJoinMs = Math.max(nlMs, smMs, nonEqui ? 1 : hashMs, 1);

  const recommendedHint =
    joinWinner === 'NL'
      ? '/*+ LEADING(a b) USE_NL(b) INDEX(b idx_b_join) */'
      : joinWinner === 'HASH'
        ? '/*+ LEADING(a b) USE_HASH(b) FULL(a) FULL(b) */'
        : '/*+ LEADING(a b) USE_MERGE(b) */';

  // =========================================================================
  // Lab 2: Composite Index Column Order & Clustering Factor (CF) I/O Simulator
  // =========================================================================
  const [idxDesign, setIdxDesign] = useState<'eq_first' | 'range_first' | 'covering'>('eq_first');
  const [statusSelPct, setStatusSelPct] = useState(5); // status = 'WAIT' (%)
  const [dateRangePct, setDateRangePct] = useState(20); // ord_dt BETWEEN ... (%)
  const [cfLevel, setCfLevel] = useState(12); // 1 (Best: 10k) to 60 (Worst: 600k)

  const lab2Rows = 1_000_000;
  const lab2TableBlocks = 10_000;
  const lab2LeafBlocks = 3_500;
  const lab2CF = lab2TableBlocks * cfLevel; // 10,000 ~ 600,000

  const combinedSel = (statusSelPct / 100) * (dateRangePct / 100);
  const matchedRows = Math.max(1, Math.round(lab2Rows * combinedSel));

  const calcIdxPlan = (design: 'eq_first' | 'range_first' | 'covering') => {
    const blevel = 3;
    if (design === 'eq_first') {
      // INDEX (status, ord_dt): both are access predicates, NOSORT!
      const leafIO = Math.max(1, Math.round(lab2LeafBlocks * combinedSel));
      const tableIO = Math.max(1, Math.round(lab2CF * combinedSel));
      const scannedRows = matchedRows;
      return {
        leafIO,
        tableIO,
        totalIO: blevel + leafIO + tableIO,
        scannedRows,
        wastedPct: 0,
        nosort: true
      };
    }
    if (design === 'range_first') {
      // INDEX (ord_dt, status): ord_dt is access, status is filter -> reads entire dateRangePct of leaf!
      const leafIO = Math.max(1, Math.round(lab2LeafBlocks * (dateRangePct / 100)));
      const tableIO = Math.max(1, Math.round(lab2CF * combinedSel));
      const scannedRows = Math.round(lab2Rows * (dateRangePct / 100));
      const wastedPct = Math.max(0, Math.round((1 - statusSelPct / 100) * 100));
      return {
        leafIO,
        tableIO,
        totalIO: blevel + leafIO + tableIO,
        scannedRows,
        wastedPct,
        nosort: false
      };
    }
    // Covering INDEX (status, ord_dt, amt): table access = 0!
    const leafIO = Math.max(1, Math.round(lab2LeafBlocks * 1.25 * combinedSel));
    return {
      leafIO,
      tableIO: 0,
      totalIO: blevel + leafIO,
      scannedRows: matchedRows,
      wastedPct: 0,
      nosort: true
    };
  };

  const planEq = calcIdxPlan('eq_first');
  const planRange = calcIdxPlan('range_first');
  const planCov = calcIdxPlan('covering');
  const activeIdx = idxDesign === 'eq_first' ? planEq : idxDesign === 'range_first' ? planRange : planCov;
  const maxIdxIO = Math.max(planEq.totalIO, planRange.totalIO, planCov.totalIO, 1);

  // =========================================================================
  // Lab 3: CBO Selectivity, Cardinality & Full Scan vs Index Break-even Calc
  // =========================================================================
  const [totalRowsK, setTotalRowsK] = useState(1000); // 100K ~ 5,000K (100만 행 기본)
  const [tableBlocks, setTableBlocks] = useState(12000); // 1,000 ~ 50,000 블록
  const [ndv, setNdv] = useState(20); // Distinct values (2 ~ 200) -> selectivity = 1/NDV
  const [cfMult, setCfMult] = useState(12); // CF = tableBlocks * cfMult
  const [mread, setMread] = useState(8); // Multiblock read efficiency factor

  const totalRows = totalRowsK * 1000;
  const selectivity = 1 / ndv;
  const selectivityPct = selectivity * 100;
  const cardinality = Math.round(totalRows * selectivity);

  const estLeafBlocks = Math.max(100, Math.round(tableBlocks * 0.28));
  const estCF = Math.min(totalRows, tableBlocks * cfMult);
  const blevelCbo = totalRows > 2_000_000 ? 4 : 3;

  // Simplified Oracle CBO I/O Cost Model:
  // Index Cost = BLevel + LeafBlocks * sel + CF * sel
  // Full Scan Cost = TableBlocks / mread
  const indexCost = Math.round(blevelCbo + estLeafBlocks * selectivity + estCF * selectivity);
  const fullScanCost = Math.round(tableBlocks / mread);

  // Break-even selectivity where Index Cost == Full Scan Cost:
  // sel * (estLeafBlocks + estCF) = fullScanCost - blevelCbo
  const breakEvenSel = Math.max(0.0005, (fullScanCost - blevelCbo) / Math.max(1, estLeafBlocks + estCF));
  const breakEvenPct = Math.min(100, breakEvenSel * 100);
  const cboChoice = indexCost <= fullScanCost ? 'INDEX' : 'FULL';
  const maxCost = Math.max(indexCost, fullScanCost, 1);

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE SQLP TUNING LABS · 3 SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 SQLP 옵티마이저 · 튜닝 실험실
          </h1>
          <p className="subtitle">
            3대 조인 메커니즘(NL · Merge · Hash), 결합 인덱스 순서와 클러스터링 팩터(CF), 그리고 CBO 선택도·손익분기점을 직접 조절하며 튜닝 직관을 체득하세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: NL vs Sort Merge vs Hash Join Simulator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 4-1 · 4-2 · 4-3</span>
            <h2>1. NL vs Sort Merge vs Hash Join 비용 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            드라이빙 건수, Inner 크기·인덱스 유무, 부분범위처리(Top 20), 비등치(`BETWEEN`) 조건에 따라 최적 조인 방식이 어떻게 뒤집히는지 확인하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn${hasInnerIndex ? ' is-active' : ''}`}
              onClick={() => setHasInnerIndex((v) => !v)}
            >
              Inner 인덱스: {hasInnerIndex ? '있음' : '없음(위험)'}
            </button>
            <button
              type="button"
              className={`eng-btn${topNOnly ? ' is-active' : ''}`}
              onClick={() => setTopNOnly((v) => !v)}
            >
              부분범위처리(Top 20): {topNOnly ? 'ON' : 'OFF'}
            </button>
            <button
              type="button"
              className={`eng-btn${nonEqui ? ' is-active' : ''}`}
              onClick={() => setNonEqui((v) => !v)}
            >
              비등치(BETWEEN): {nonEqui ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="slider-row">
            <label>
              드라이빙(Outer) 추출 건수 <b>{outerRows.toLocaleString()}건</b>
            </label>
            <input
              type="range"
              min={20}
              max={30000}
              step={20}
              value={outerRows}
              onChange={(e) => setOuterRows(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              드리븐(Inner) 테이블 크기 <b>{innerBlocks.toLocaleString()} 블록</b>
            </label>
            <input
              type="range"
              min={500}
              max={25000}
              step={500}
              value={innerBlocks}
              onChange={(e) => setInnerBlocks(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              Inner B-Tree 인덱스 깊이 (Height) <b>{indexBlevel} 블록</b>
            </label>
            <input
              type="range"
              min={2}
              max={4}
              step={1}
              value={indexBlevel}
              onChange={(e) => setIndexBlevel(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>최적 조인 승자</span>
              <b className="good">
                {joinWinner === 'NL' ? 'NL Join' : joinWinner === 'HASH' ? 'Hash Join' : 'Sort Merge'}
              </b>
            </div>
            <div className="lab-m">
              <span>NL 예상 I/O</span>
              <b className={joinWinner === 'NL' ? 'good' : nlBlocks > 15000 ? 'bad' : 'warn'}>
                {nlBlocks.toLocaleString()} blk
              </b>
            </div>
            <div className="lab-m">
              <span>Hash 예상 I/O</span>
              <b className={nonEqui ? 'bad' : joinWinner === 'HASH' ? 'good' : 'warn'}>
                {nonEqui ? '수행 불가' : `${hashBlocks.toLocaleString()} blk`}
              </b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {[
              {
                name: `Nested Loop Join (${nlBlocks.toLocaleString()} blk)`,
                ms: nlMs,
                label: `${nlMs.toLocaleString()} ms`,
                color: joinWinner === 'NL' ? '#10b981' : '#ef4444'
              },
              {
                name: `Sort Merge Join (${smBlocks.toLocaleString()} blk)`,
                ms: smMs,
                label: `${smMs.toLocaleString()} ms`,
                color: joinWinner === 'MERGE' ? '#10b981' : '#f59e0b'
              },
              {
                name: nonEqui
                  ? 'Hash Join (등치 `=` 조건 없어 원천 불가)'
                  : `Hash Join (${hashBlocks.toLocaleString()} blk${tempSpillPenalty > 0 ? ' · Temp Spill' : ''})`,
                ms: nonEqui ? maxJoinMs : hashMs,
                label: nonEqui ? 'N/A (불가)' : `${hashMs.toLocaleString()} ms`,
                color: nonEqui ? '#94a3b8' : joinWinner === 'HASH' ? '#10b981' : '#3b82f6'
              }
            ].map((row) => (
              <div className="rp-row" key={row.name}>
                <div className="rp-row__top">
                  <span>{row.name}</span>
                  <b>{row.label}</b>
                </div>
                <div className="rp-track">
                  <span style={{ width: `${Math.max(5, (row.ms / maxJoinMs) * 100).toFixed(1)}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="lab-subbox" style={{ marginTop: 12 }}>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 4 }}>권장 Oracle 힌트</div>
            <code style={{ fontSize: 12, fontWeight: 700 }}>{recommendedHint}</code>
          </div>
        </section>

        {/* Lab 2: Composite Index Column Order & Clustering Factor Simulator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 3-4 · 6-2</span>
            <h2>2. 결합 인덱스 순서 &amp; 클러스터링 팩터(CF) I/O 체험기</h2>
          </div>
          <p className="lab-desc">
            100만 행(10,000블록) 주문 테이블에서 <code>WHERE status = &apos;WAIT&apos; AND ord_dt BETWEEN ... ORDER BY ord_dt</code> 실행 시 인덱스 순서와 CF의 충격을 비교합니다.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn${idxDesign === 'eq_first' ? ' is-active' : ''}`}
              onClick={() => setIdxDesign('eq_first')}
            >
              (status, ord_dt) 등치선행
            </button>
            <button
              type="button"
              className={`eng-btn${idxDesign === 'range_first' ? ' is-active' : ''}`}
              onClick={() => setIdxDesign('range_first')}
            >
              (ord_dt, status) 범위선행
            </button>
            <button
              type="button"
              className={`eng-btn${idxDesign === 'covering' ? ' is-active' : ''}`}
              onClick={() => setIdxDesign('covering')}
            >
              커버링 (status, ord_dt, amt)
            </button>
          </div>

          <div className="slider-row">
            <label>
              등치 조건 (status = &apos;WAIT&apos;) 비율 <b>{statusSelPct}%</b>
            </label>
            <input
              type="range"
              min={1}
              max={40}
              step={1}
              value={statusSelPct}
              onChange={(e) => setStatusSelPct(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              범위 조건 (ord_dt BETWEEN) 구간 비율 <b>{dateRangePct}%</b>
            </label>
            <input
              type="range"
              min={5}
              max={50}
              step={5}
              value={dateRangePct}
              onChange={(e) => setDateRangePct(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              클러스터링 팩터 (CF) <b>{lab2CF.toLocaleString()}</b> ({cfLevel === 1 ? '최상 ≈ 블록수' : cfLevel <= 15 ? '양호' : '악화 · 랜덤 I/O 폭증'})
            </label>
            <input
              type="range"
              min={1}
              max={60}
              step={1}
              value={cfLevel}
              onChange={(e) => setCfLevel(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>인덱스 리프 I/O</span>
              <b>{activeIdx.leafIO.toLocaleString()} blk</b>
            </div>
            <div className="lab-m">
              <span>테이블 랜덤 I/O</span>
              <b className={activeIdx.tableIO === 0 ? 'good' : activeIdx.tableIO > 2500 ? 'bad' : 'warn'}>
                {activeIdx.tableIO.toLocaleString()} blk
              </b>
            </div>
            <div className="lab-m">
              <span>소트 생략(NOSORT)</span>
              <b className={activeIdx.nosort ? 'good' : 'bad'}>{activeIdx.nosort ? '생략 성공' : 'SORT 발생'}</b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {[
              { name: '커버링 (status, ord_dt, amt) — 테이블 0 I/O', io: planCov.totalIO, color: '#10b981' },
              { name: '등치 선행 (status, ord_dt) — NOSORT', io: planEq.totalIO, color: '#3b82f6' },
              { name: `범위 선행 (ord_dt, status) — 리프 ${planRange.wastedPct}% 낭비`, io: planRange.totalIO, color: '#ef4444' }
            ].map((row) => (
              <div className="rp-row" key={row.name}>
                <div className="rp-row__top">
                  <span>{row.name}</span>
                  <b>{row.io.toLocaleString()} Buffers</b>
                </div>
                <div className="rp-track">
                  <span style={{ width: `${Math.max(4, (row.io / maxIdxIO) * 100).toFixed(1)}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="lab-subbox" style={{ marginTop: 12, fontSize: 13 }}>
            최종 추출 행 수: <b>{matchedRows.toLocaleString()}건</b> · 선택 인덱스 스캔량:{' '}
            <b>{activeIdx.scannedRows.toLocaleString()}건</b> (폐기율 {activeIdx.wastedPct}%)
          </div>
        </section>

        {/* Lab 3 (Wide): CBO Selectivity, Cardinality & Full Scan vs Index Break-even Calculator */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 5-1 · 0-3</span>
            <h2>3. 옵티마이저 선택도(Selectivity) · 카디널리티 · Full Scan vs Index 손익분기점 계산기</h2>
          </div>
          <p className="lab-desc">
            CBO 비용 공식(<code>Index Cost = BLevel + Leaf × sel + CF × sel</code> vs <code>Full Cost = Blocks / Multiblock</code>)으로 인덱스와 Table Full Scan이 역전되는 정확한 손익분기점(보통 5~15%)을 실험하세요.
          </p>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">1. 테이블 통계정보 &amp; 조건절 파라미터</h3>
              <div className="slider-row">
                <label>
                  테이블 총 행 수 (Num_Rows) <b>{totalRows.toLocaleString()}행</b>
                </label>
                <input
                  type="range"
                  min={100}
                  max={5000}
                  step={100}
                  value={totalRowsK}
                  onChange={(e) => setTotalRowsK(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  테이블 총 블록 수 (Blocks) <b>{tableBlocks.toLocaleString()} 블록</b>
                </label>
                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={1000}
                  value={tableBlocks}
                  onChange={(e) => setTableBlocks(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  조건 컬럼 고유값 수 (NDV) <b>{ndv}개</b> (선택도 = {selectivityPct.toFixed(2)}%)
                </label>
                <input
                  type="range"
                  min={2}
                  max={200}
                  step={1}
                  value={ndv}
                  onChange={(e) => setNdv(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  클러스터링 팩터 배수 <b>{cfMult}×</b> (CF = {estCF.toLocaleString()})
                </label>
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={cfMult}
                  onChange={(e) => setCfMult(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  Multiblock I/O 효율 배수 (mread) <b>{mread}×</b>
                </label>
                <input
                  type="range"
                  min={4}
                  max={16}
                  step={1}
                  value={mread}
                  onChange={(e) => setMread(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <h3 className="lab-h3">2. CBO 비용 계산 &amp; 손익분기점 판정</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>예상 카디널리티</span>
                  <b>{cardinality.toLocaleString()}행</b>
                </div>
                <div className="lab-m">
                  <span>현재 손익분기점</span>
                  <b className="warn">{breakEvenPct.toFixed(2)}%</b>
                </div>
                <div className="lab-m">
                  <span>CBO 최종 선택</span>
                  <b className={cboChoice === 'INDEX' ? 'good' : 'warn'}>
                    {cboChoice === 'INDEX' ? 'INDEX RANGE' : 'TABLE FULL'}
                  </b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 14 }}>
                {[
                  {
                    name: `Index Range Scan + 랜덤 I/O (Single Block · Cost)`,
                    val: indexCost,
                    color: cboChoice === 'INDEX' ? '#10b981' : '#ef4444'
                  },
                  {
                    name: `Table Full Scan (Multiblock ${mread}× · Cost)`,
                    val: fullScanCost,
                    color: cboChoice === 'FULL' ? '#2563eb' : '#64748b'
                  }
                ].map((x) => (
                  <div className="rp-row" key={x.name}>
                    <div className="rp-row__top">
                      <span>{x.name}</span>
                      <b>Cost {x.val.toLocaleString()}</b>
                    </div>
                    <div className="rp-track">
                      <span style={{ width: `${Math.max(4, (x.val / maxCost) * 100).toFixed(1)}%`, background: x.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className={`lab-verdict ${cboChoice === 'INDEX' ? 'is-good' : 'is-warn'}`}>
                {cboChoice === 'INDEX'
                  ? `현재 선택도(${selectivityPct.toFixed(2)}%)가 손익분기점(${breakEvenPct.toFixed(2)}%)보다 낮습니다! CBO는 Index Range Scan(Cost ${indexCost.toLocaleString()})을 채택하여 Table Full Scan(Cost ${fullScanCost.toLocaleString()})보다 유리하게 처리합니다.`
                  : `현재 선택도(${selectivityPct.toFixed(2)}%)가 손익분기점(${breakEvenPct.toFixed(2)}%)을 초과했습니다! Single Block 랜덤 I/O 비용(${indexCost.toLocaleString()})이 Multiblock Full Scan(${fullScanCost.toLocaleString()})보다 비싸므로, CBO는 인덱스를 버리고 Table Full Scan을 선택합니다. (억지 INDEX 힌트 금지!)`}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
