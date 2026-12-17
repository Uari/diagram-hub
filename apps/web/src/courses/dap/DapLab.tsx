import React, { useState } from 'react';

type NormStage = 'UNF' | '1NF' | '2NF' | '3NF' | 'BCNF';

interface NormTableSpec {
  name: string;
  pk: string;
  cols: string;
}

interface NormStageSpec {
  id: NormStage;
  label: string;
  rule: string;
  tables: NormTableSpec[];
  insertAnomaly: number;
  updateAnomaly: number;
  deleteAnomaly: number;
  redundancyPct: number;
  remainingViolation: string;
  verdict: string;
}

const NORM_STAGES: Record<NormStage, NormStageSpec> = {
  UNF: {
    id: 'UNF',
    label: '비정규 (UNF)',
    rule: '반복 그룹(다중값)과 모든 엔터티 속성이 1개 거대 테이블에 혼재',
    tables: [
      {
        name: '주문통합장표',
        pk: '주문번호',
        cols: '고객ID, 고객등급, 할인율, [상품1, 상품명1, 수량1, 상품2, 상품명2, 수량2...], 담당교수/MD, 담당카테고리'
      }
    ],
    insertAnomaly: 100,
    updateAnomaly: 100,
    deleteAnomaly: 100,
    redundancyPct: 92,
    remainingViolation: '반복 그룹(1NF 위반) + 부분 종속(2NF) + 이행 종속(3NF) + 비후보키 결정자(BCNF)',
    verdict: '상품이 3개 이상이면 컬럼을 늘려야 하며, 주문 없이는 신규 상품 등록조차 불가능한 최악의 상태입니다.'
  },
  '1NF': {
    id: '1NF',
    label: '제1정규형 (1NF)',
    rule: '반복 그룹 제거 → 모든 칸에 단 하나의 원자값(Atomic Value)만 저장',
    tables: [
      {
        name: '주문상세통합',
        pk: '(주문번호, 상품코드)',
        cols: '고객ID, 고객등급, 할인율, 상품명, 단가, 주문수량, 담당MD, 담당카테고리'
      }
    ],
    insertAnomaly: 82,
    updateAnomaly: 88,
    deleteAnomaly: 85,
    redundancyPct: 74,
    remainingViolation: '부분 함수 종속 존재: 상품코드 → (상품명, 단가) / 주문번호 → (고객ID, 고객등급)',
    verdict: '원자값은 달성했으나 복합 PK(주문번호, 상품코드)의 일부에만 종속된 상품명·고객정보가 행마다 중복됩니다.'
  },
  '2NF': {
    id: '2NF',
    label: '제2정규형 (2NF)',
    rule: '복합 PK 중 일부 컬럼에만 종속되는 부분 함수 종속(Partial FD) 완전 제거',
    tables: [
      { name: '주문', pk: '주문번호', cols: '고객ID, 고객등급, 할인율, 주문일자' },
      { name: '상품', pk: '상품코드', cols: '상품명, 기준단가, 담당MD, 담당카테고리' },
      { name: '주문상세', pk: '(주문번호, 상품코드)', cols: '주문수량, 체결단가' }
    ],
    insertAnomaly: 48,
    updateAnomaly: 56,
    deleteAnomaly: 52,
    redundancyPct: 38,
    remainingViolation: '이행 함수 종속 존재: 주문번호 → 고객ID → 고객등급 → 할인율 (비키 속성 간 종속)',
    verdict: '상품·주문상세가 깔끔히 분리되었으나, [주문] 안에 고객등급·할인율이 남아 고객 등급 변경 시 과거 주문 전체를 수정해야 합니다.'
  },
  '3NF': {
    id: '3NF',
    label: '제3정규형 (3NF)',
    rule: '일반 속성이 다른 일반 속성을 결정하는 이행 함수 종속(Transitive FD) 제거',
    tables: [
      { name: '고객', pk: '고객ID', cols: '고객명, 고객등급코드(FK)' },
      { name: '고객등급', pk: '고객등급코드', cols: '등급명, 할인율' },
      { name: '주문', pk: '주문번호', cols: '고객ID(FK), 주문일자' },
      { name: '주문상세', pk: '(주문번호, 상품코드)', cols: '주문수량, 체결단가' },
      { name: '상품담당', pk: '(상품코드, 담당카테고리)', cols: '상품명, 담당MD (규칙: 1 MD = 1 카테고리)' }
    ],
    insertAnomaly: 16,
    updateAnomaly: 18,
    deleteAnomaly: 15,
    redundancyPct: 12,
    remainingViolation: '비후보키 결정자 잔존: [상품담당]에서 일반속성 "담당MD → 담당카테고리" 결정!',
    verdict: '실무·DAP 실기의 기본 표준인 3NF 달성! 단, "한 MD는 오직 1개 카테고리만 담당(담당MD → 카테고리)" 특수 규칙 때문에 BCNF 위반 1건이 남습니다.'
  },
  BCNF: {
    id: 'BCNF',
    label: 'BCNF (완전 정규화)',
    rule: '모든 결정자(Determinant)가 반드시 후보키(Candidate Key)가 되도록 최종 분해',
    tables: [
      { name: '고객 / 고객등급', pk: '고객ID / 고객등급코드', cols: '고객명, 등급FK / 등급명, 할인율' },
      { name: '주문 / 주문상세', pk: '주문번호 / (주문번호, 상품코드)', cols: '고객ID(FK), 일자 / 수량, 체결단가' },
      { name: '상품', pk: '상품코드', cols: '상품명, 기준단가, 담당MD(FK)' },
      { name: 'MD카테고리', pk: '담당MD', cols: '담당카테고리 (결정자 = 후보키!)' }
    ],
    insertAnomaly: 0,
    updateAnomaly: 0,
    deleteAnomaly: 0,
    redundancyPct: 0,
    remainingViolation: '없음 — 모든 함수적 종속 기반 이상현상(삽입·갱신·삭제) 100% 제거 완료!',
    verdict: '모든 결정자가 후보키를 만족하여 삽입·갱신·삭제 이상현상이 0%에 도달했습니다. DAP 실기 논리 ERD의 최고 완성도 기준입니다.'
  }
};

const LEVEL_NAMES = ['회사(COMP_CD)', '본부(DIV_CD)', '부서(DEPT_CD)', '프로젝트(PRJ_CD)', '작업(TASK_CD)', '세부이력(SEQ)'];

export const DapLab: React.FC = () => {
  // =========================================================================
  // Lab 1: Normalization (UNF -> 1NF -> 2NF -> 3NF -> BCNF) Simulator
  // =========================================================================
  const [normStage, setNormStage] = useState<NormStage>('UNF');
  const activeNorm = NORM_STAGES[normStage];

  // =========================================================================
  // Lab 2: Identifying vs Non-Identifying Relationship Impact Analyzer
  // =========================================================================
  const [depth, setDepth] = useState(5); // 2 ~ 6 levels
  // relIsIdentifying[i] = relationship from level i to level i+1 (index 0..4)
  const [relIsIdentifying, setRelIsIdentifying] = useState<boolean[]>([false, false, true, true, true]);

  const applyRelPreset = (preset: 'all_id' | 'hybrid' | 'all_non') => {
    if (preset === 'all_id') setRelIsIdentifying([true, true, true, true, true]);
    else if (preset === 'all_non') setRelIsIdentifying([false, false, false, false, false]);
    else setRelIsIdentifying([false, false, true, true, true]);
  };

  const toggleRelLevel = (idx: number) => {
    setRelIsIdentifying((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // Compute PK propagation down the hierarchy
  const levelPkCounts: number[] = [1];
  for (let i = 1; i < depth; i++) {
    const isId = relIsIdentifying[i - 1];
    levelPkCounts.push(isId ? levelPkCounts[i - 1] + 1 : 1);
  }
  const leafPkCols = levelPkCounts[depth - 1];
  const leafPkBytes = leafPkCols * 12; // ~12 bytes per key col

  // How many joins needed to query leaf filtered by root (level 0) key?
  // Walk upward from leaf (depth - 1) until reaching a level where root key is directly present or reaching 0.
  let joinsToRoot = 0;
  let hasRootInCurrent = true;
  // Check if every step from 0..depth-2 is identifying -> root key is in leaf directly!
  let unbrokenFromRoot = true;
  for (let i = 0; i < depth - 1; i++) {
    if (!relIsIdentifying[i]) {
      unbrokenFromRoot = false;
      break;
    }
  }
  if (unbrokenFromRoot) {
    joinsToRoot = 0;
  } else {
    // Count how many non-identifying hops break direct key inheritance; effectively need to traverse hops from leaf up to first unbroken ancestor
    let cur = depth - 1;
    while (cur > 0) {
      // Check if cur already inherits level 0 PK
      let inheritsRoot = true;
      for (let j = 0; j < cur; j++) {
        if (!relIsIdentifying[j]) {
          inheritsRoot = false;
          break;
        }
      }
      if (inheritsRoot) break;
      joinsToRoot += 1;
      cur -= 1;
    }
    hasRootInCurrent = false;
  }

  const allIdPkCols = depth;
  const sqlComplexityScore = Math.min(100, Math.round(leafPkCols * 16 + joinsToRoot * 14));
  const parentChangeFlexibility = leafPkCols === 1 ? '최상 (독립 PK)' : leafPkCols <= 2 ? '양호' : '불가 (PK 연쇄수정)';

  // =========================================================================
  // Lab 3 (Wide): Line History (Valid From~To) vs Point History (Event Date)
  // =========================================================================
  const [masterCountK, setMasterCountK] = useState(50); // 10만 ~ 200만 (단위: 만 -> 여기선 10 ~ 200만, 기본 50만)
  const [changesPerYear, setChangesPerYear] = useState(6); // 1 ~ 24회/년
  const [retentionYears, setRetentionYears] = useState(5); // 1 ~ 10년
  const [pitQueryPct, setPitQueryPct] = useState(70); // 시점 조회 비중 (10% ~ 95%)
  const [separateMaster, setSeparateMaster] = useState(true); // 최종상태 마스터 분리 여부

  const masterRows = masterCountK * 10_000;
  const totalHistRows = masterRows * changesPerYear * retentionYears;

  // Storage estimation (bytes per row): Point (~72B) vs Line (~84B due to end_dt + slightly larger PK index)
  const pointStorageMB = Math.round((totalHistRows * 72) / (1024 * 1024));
  const lineStorageMB = Math.round((totalHistRows * 84) / (1024 * 1024));
  const masterExtraMB = separateMaster ? Math.round((masterRows * 90) / (1024 * 1024)) : 0;

  // Query I/O estimation for batch joining 10,000 target transactions against history:
  // Line History: single BETWEEN or end_dt='99991231' index lookup -> ~4 blocks/key
  // Point History: correlated MAX(start_dt) <= :dt subquery -> ~4 + log2(changes) * 2.5 blocks/key, plus high sort/scan penalty
  const avgHistPerKey = changesPerYear * retentionYears;
  const linePitIO = Math.round(10_000 * (3.2 + Math.min(2, avgHistPerKey * 0.015)));
  const pointPitIO = Math.round(10_000 * (5.5 + avgHistPerKey * 0.42));

  // Current-state query I/O (10,000 lookups):
  const lineCurrIO = separateMaster ? Math.round(10_000 * 2.4) : Math.round(10_000 * 3.1); // end_dt = '99991231'
  const pointCurrIO = separateMaster ? Math.round(10_000 * 2.4) : Math.round(10_000 * (4.8 + avgHistPerKey * 0.35));

  const pitRatio = pitQueryPct / 100;
  const weightedLineIO = Math.round(linePitIO * pitRatio + lineCurrIO * (1 - pitRatio));
  const weightedPointIO = Math.round(pointPitIO * pitRatio + pointCurrIO * (1 - pitRatio));

  // Write (DML) cost per change event:
  // Point: 1 INSERT (+1 UPDATE master if separate)
  // Line: 1 UPDATE prev end_dt + 1 INSERT new (+1 UPDATE master if separate)
  const pointDmlOps = separateMaster ? 2 : 1;
  const lineDmlOps = separateMaster ? 3 : 2;

  const maxHistIO = Math.max(weightedLineIO, weightedPointIO, 1);
  const speedupX = (weightedPointIO / Math.max(1, weightedLineIO)).toFixed(1);
  const recommendLine = pitQueryPct >= 30 || !separateMaster;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE DAP MODELING LABS · 3 SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 DAP 데이터 모델링 · 정규화 실험실
          </h1>
          <p className="subtitle">
            비정규→BCNF 단계별 이상현상 제거, 식별자/비식별자 PK 전파와 조인 깊이, 선분이력 vs 점이력 성능·저장비용을 직접 조절하며 DA 설계 직관을 체득하세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: Normalization Simulator (UNF -> 1NF -> 2NF -> 3NF -> BCNF) */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 5-1 · 8-4</span>
            <h2>1. 정규화(1NF→2NF→3NF→BCNF) 테이블 분해 &amp; 이상현상 제거기</h2>
          </div>
          <p className="lab-desc">
            정규화 단계를 한 칸씩 올릴 때마다 거대 주문 테이블이 어떻게 무손실 분해되고, 삽입·갱신·삭제 이상현상이 0%로 사라지는지 확인하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            {(['UNF', '1NF', '2NF', '3NF', 'BCNF'] as NormStage[]).map((st) => (
              <button
                key={st}
                type="button"
                className={`eng-btn${normStage === st ? ' is-active' : ''}`}
                onClick={() => setNormStage(st)}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="lab-subbox" style={{ marginBottom: 12, fontSize: 13 }}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>
              {activeNorm.label} — {activeNorm.rule}
            </div>
            <div style={{ color: 'var(--ink-3)', fontSize: 12 }}>
              잔존 위반: <b style={{ color: normStage === 'BCNF' ? '#059669' : '#dc2626' }}>{activeNorm.remainingViolation}</b>
            </div>
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>분해 테이블 수</span>
              <b>{activeNorm.tables.length}개</b>
            </div>
            <div className="lab-m">
              <span>데이터 중복률</span>
              <b className={activeNorm.redundancyPct === 0 ? 'good' : activeNorm.redundancyPct <= 15 ? 'warn' : 'bad'}>
                {activeNorm.redundancyPct}%
              </b>
            </div>
            <div className="lab-m">
              <span>이상현상 위험</span>
              <b className={activeNorm.updateAnomaly === 0 ? 'good' : activeNorm.updateAnomaly <= 20 ? 'warn' : 'bad'}>
                {activeNorm.updateAnomaly === 0 ? '완전 제거' : `${activeNorm.updateAnomaly}점`}
              </b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {[
              { name: '삽입 이상 (Insertion Anomaly)', val: activeNorm.insertAnomaly },
              { name: '갱신 이상 (Update Anomaly)', val: activeNorm.updateAnomaly },
              { name: '삭제 이상 (Deletion Anomaly)', val: activeNorm.deleteAnomaly }
            ].map((row) => (
              <div className="rp-row" key={row.name}>
                <div className="rp-row__top">
                  <span>{row.name}</span>
                  <b>{row.val}%</b>
                </div>
                <div className="rp-track">
                  <span
                    style={{
                      width: `${Math.max(3, row.val)}%`,
                      background: row.val === 0 ? '#10b981' : row.val <= 20 ? '#3b82f6' : row.val <= 60 ? '#f59e0b' : '#ef4444'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="lab-subbox" style={{ marginTop: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6 }}>
              현재 단계 테이블 분해 결과 ({activeNorm.tables.length}개 엔터티)
            </div>
            {activeNorm.tables.map((t) => (
              <div key={t.name} style={{ fontSize: 12, marginBottom: 4, lineHeight: 1.45 }}>
                <b>[{t.name}]</b> <code>PK: {t.pk}</code> — {t.cols}
              </div>
            ))}
            <div style={{ marginTop: 8, fontSize: 12, color: 'var(--ink-3)' }}>{activeNorm.verdict}</div>
          </div>
        </section>

        {/* Lab 2: Identifying vs Non-Identifying Relationship Impact Analyzer */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 4-3 · 8-1</span>
            <h2>2. 식별자 vs 비식별자 관계: PK 전파 · 조인 깊이 영향 분석기</h2>
          </div>
          <p className="lab-desc">
            계층 깊이와 각 단계의 관계 유형(실선=식별자 / 점선=비식별자)을 직접 전환하며 PK 비대화, 조부모 조회 조인 수, SQL 복잡도 변화를 분석하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 10 }}>
            <button
              type="button"
              className={`eng-btn${relIsIdentifying.slice(0, depth - 1).every(Boolean) ? ' is-active' : ''}`}
              onClick={() => applyRelPreset('all_id')}
            >
              전부 식별자(실선)
            </button>
            <button
              type="button"
              className={`eng-btn${!relIsIdentifying[0] && relIsIdentifying[depth - 2] ? ' is-active' : ''}`}
              onClick={() => applyRelPreset('hybrid')}
            >
              하이브리드(권장)
            </button>
            <button
              type="button"
              className={`eng-btn${relIsIdentifying.slice(0, depth - 1).every((v) => !v) ? ' is-active' : ''}`}
              onClick={() => applyRelPreset('all_non')}
            >
              전부 비식별자(점선)
            </button>
          </div>

          <div className="slider-row">
            <label>
              엔터티 계층 깊이 (Depth) <b>{depth}단계</b> ({LEVEL_NAMES[0]} → {LEVEL_NAMES[depth - 1]})
            </label>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
            />
          </div>

          <div className="lab-subbox" style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>단계별 관계선 토글 (클릭해 실선 / 점선 전환)</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {Array.from({ length: depth - 1 }).map((_, idx) => {
                const isId = relIsIdentifying[idx];
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`eng-btn${isId ? ' is-active' : ''}`}
                    style={{ fontSize: 11, padding: '4px 8px' }}
                    onClick={() => toggleRelLevel(idx)}
                  >
                    L{idx + 1}→L{idx + 2}: {isId ? '식별(실선)' : '비식별(점선)'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>최하위 PK 컬럼 수</span>
              <b className={leafPkCols <= 2 ? 'good' : leafPkCols === 3 ? 'warn' : 'bad'}>{leafPkCols}개 ({leafPkBytes}B)</b>
            </div>
            <div className="lab-m">
              <span>최상위(회사) 조회 조인</span>
              <b className={joinsToRoot <= 1 ? 'good' : joinsToRoot <= 2 ? 'warn' : 'bad'}>{joinsToRoot}회 JOIN</b>
            </div>
            <div className="lab-m">
              <span>부모 변경 유연성</span>
              <b className={leafPkCols <= 2 ? 'good' : 'bad'}>{parentChangeFlexibility}</b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {[
              {
                name: `최하위 PK 비대화 (${leafPkCols} / ${allIdPkCols} 컬럼)`,
                pct: (leafPkCols / 6) * 100,
                label: `${leafPkCols} cols`,
                color: leafPkCols <= 2 ? '#10b981' : leafPkCols === 3 ? '#f59e0b' : '#ef4444'
              },
              {
                name: `조부모(L1) 조건 검색 시 필요 조인 깊이`,
                pct: (joinsToRoot / 5) * 100,
                label: `${joinsToRoot} joins`,
                color: joinsToRoot <= 1 ? '#10b981' : joinsToRoot <= 2 ? '#3b82f6' : '#f59e0b'
              },
              {
                name: `종합 SQL 작성 · 유지보수 복잡도 지수`,
                pct: sqlComplexityScore,
                label: `${sqlComplexityScore} / 100`,
                color: sqlComplexityScore <= 45 ? '#10b981' : sqlComplexityScore <= 70 ? '#f59e0b' : '#ef4444'
              }
            ].map((row) => (
              <div className="rp-row" key={row.name}>
                <div className="rp-row__top">
                  <span>{row.name}</span>
                  <b>{row.label}</b>
                </div>
                <div className="rp-track">
                  <span style={{ width: `${Math.max(6, row.pct).toFixed(1)}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="lab-subbox" style={{ marginTop: 12, fontSize: 12 }}>
            <div style={{ color: 'var(--ink-3)', marginBottom: 4 }}>최하위 엔터티 [{LEVEL_NAMES[depth - 1]}] 진단</div>
            {hasRootInCurrent
              ? `모든 관계가 식별자(실선)라 최상위 키가 그대로 내려와 조인은 0회이지만, PK가 ${leafPkCols}개로 비대해져 인덱스 크기 증가·중간 부모 변경 불가가 발생합니다.`
              : leafPkCols <= 3
                ? `비식별자로 적절히 PK 전파를 끊어 최하위 PK를 ${leafPkCols}개로 슬림하게 유지했습니다. 조인 ${joinsToRoot}회는 PK/FK 인덱스로 고속 처리 가능합니다.`
                : `하위 계층에 식별자 관계가 연속 누적되어 PK가 ${leafPkCols}개에 달했습니다. 독립 업무키가 있는 중간 계층을 비식별자(점선)로 전환하세요.`}
          </div>
        </section>

        {/* Lab 3 (Wide): Line History vs Point History Simulator */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 5-2 · 8-2 · 8-3</span>
            <h2>3. 선분이력(Valid From~To) vs 점이력(Event Date) 저장 건수 · 시점 조회 성능 비교기</h2>
          </div>
          <p className="lab-desc">
            마스터 건수, 연간 변경 빈도, 보관 연수, 시점 조회 비중, 최종상태 분리 여부를 조절해 선분이력과 점이력의 I/O 비용·저장량·DML 부하를 실시간 비교하세요.
          </p>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">1. 이력 모델링 워크로드 파라미터</h3>
              <div className="eng-modes" style={{ marginBottom: 12 }}>
                <button
                  type="button"
                  className={`eng-btn${separateMaster ? ' is-active' : ''}`}
                  onClick={() => setSeparateMaster((v) => !v)}
                >
                  최종상태(마스터) 분리: {separateMaster ? 'ON (마스터+이력)' : 'OFF (이력 단일 통합)'}
                </button>
              </div>

              <div className="slider-row">
                <label>
                  마스터 개체 수 (고객/상품) <b>{masterCountK}만 건</b> ({masterRows.toLocaleString()}행)
                </label>
                <input
                  type="range"
                  min={10}
                  max={200}
                  step={10}
                  value={masterCountK}
                  onChange={(e) => setMasterCountK(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  개체당 연평균 변경 횟수 <b>연 {changesPerYear}회</b>
                </label>
                <input
                  type="range"
                  min={1}
                  max={24}
                  step={1}
                  value={changesPerYear}
                  onChange={(e) => setChangesPerYear(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  이력 보관 기간 <b>{retentionYears}년</b> (개체당 누적 {avgHistPerKey}건)
                </label>
                <input
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={retentionYears}
                  onChange={(e) => setRetentionYears(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  과거 특정 시점 조회(Point-in-Time) 비중 <b>{pitQueryPct}%</b> (현재값 조회 {100 - pitQueryPct}%)
                </label>
                <input
                  type="range"
                  min={10}
                  max={95}
                  step={5}
                  value={pitQueryPct}
                  onChange={(e) => setPitQueryPct(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <h3 className="lab-h3">2. 저장 용량 · 조회 I/O · DML 비용 비교</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>누적 이력 총 건수</span>
                  <b>{(totalHistRows / 1_000_000).toFixed(1)}M 행</b>
                </div>
                <div className="lab-m">
                  <span>선분이력 조회 가속</span>
                  <b className="good">{speedupX}× 고속</b>
                </div>
                <div className="lab-m">
                  <span>변경 1회당 DML</span>
                  <b className="warn">점 {pointDmlOps}회 vs 선분 {lineDmlOps}회</b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 14 }}>
                {[
                  {
                    name: `선분이력 조회 비용 (1만 건 기준 · BETWEEN / 99991231) — 저장 ${(lineStorageMB + masterExtraMB).toLocaleString()}MB`,
                    val: weightedLineIO,
                    color: '#10b981'
                  },
                  {
                    name: `점이력 조회 비용 (1만 건 기준 · MAX 서브쿼리 반복) — 저장 ${(pointStorageMB + masterExtraMB).toLocaleString()}MB`,
                    val: weightedPointIO,
                    color: '#ef4444'
                  }
                ].map((x) => (
                  <div className="rp-row" key={x.name}>
                    <div className="rp-row__top">
                      <span>{x.name}</span>
                      <b>{x.val.toLocaleString()} Blocks</b>
                    </div>
                    <div className="rp-track">
                      <span style={{ width: `${Math.max(5, (x.val / maxHistIO) * 100).toFixed(1)}%`, background: x.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="lab-subbox" style={{ marginTop: 12, fontSize: 12 }}>
                <div style={{ marginBottom: 4 }}>
                  <b>선분이력 SQL:</b> <code>WHERE item_cd = :1 AND :dt BETWEEN valid_from AND valid_to</code>
                </div>
                <div>
                  <b>점이력 SQL:</b> <code>WHERE item_cd = :1 AND eff_dt = (SELECT MAX(eff_dt) ... WHERE eff_dt &lt;= :dt)</code>
                </div>
              </div>

              <div className={`lab-verdict ${recommendLine ? 'is-good' : 'is-warn'}`}>
                {recommendLine
                  ? `권장: 선분이력 채택! 과거 시점 조회 비중(${pitQueryPct}%)과 개체당 누적 이력(${avgHistPerKey}건)을 고려할 때 선분이력이 점이력 대비 약 ${speedupX}배 적은 블록 I/O로 응답합니다. 저장 용량 증가(+${(lineStorageMB - pointStorageMB).toLocaleString()}MB)는 미미하며, 변경 시 직전 행 종료일 UPDATE + 신규 행 INSERT를 단일 트랜잭션으로 묶어 연속성·비중첩을 보장하세요.`
                  : `권장: 마스터 분리 + 점이력 검토 가능! 현재값 조회(${100 - pitQueryPct}%)는 분리된 마스터에서 즉시 처리하고, 과거 시점 조회 비중이 낮아 변경 1회당 DML 비용이 적은(UPDATE 없는) 점이력이 쓰기 경합 측면에서 유리합니다.`}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
