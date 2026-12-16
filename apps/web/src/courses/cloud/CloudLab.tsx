import React, { useState } from 'react';

const SLA_PRESETS = [
  { label: '99% (Two 9s)', val: 99 },
  { label: '99.9% (Three 9s)', val: 99.9 },
  { label: '99.95%', val: 99.95 },
  { label: '99.99% (Four 9s)', val: 99.99 },
  { label: '99.999% (Five 9s)', val: 99.999 }
];

const COMP_SLA_PRESETS = [
  { label: '99.0%', val: 99.0 },
  { label: '99.5%', val: 99.5 },
  { label: '99.9%', val: 99.9 },
  { label: '99.95%', val: 99.95 },
  { label: '99.99%', val: 99.99 }
];

function formatDuration(minutes: number): string {
  if (minutes < 0.01) return `${(minutes * 60).toFixed(2)}초`;
  if (minutes < 1) return `${(minutes * 60).toFixed(1)}초`;
  if (minutes < 60) return `${minutes.toFixed(1)}분`;
  const hrs = minutes / 60;
  if (hrs < 24) return `${hrs.toFixed(1)}시간`;
  return `${(hrs / 24).toFixed(2)}일`;
}

function formatPct(prob: number): string {
  const pct = prob * 100;
  if (pct >= 99.9999) return `${pct.toFixed(5)}%`;
  if (pct >= 99.99) return `${pct.toFixed(4)}%`;
  if (pct >= 99.9) return `${pct.toFixed(3)}%`;
  return `${pct.toFixed(2)}%`;
}

export const CloudLab: React.FC = () => {
  // Lab 1: SLA Availability & Error Budget Calculator
  const [sla, setSla] = useState(99.9);
  const [incidentMin, setIncidentMin] = useState(12);
  const downtimeRatio = (100 - sla) / 100;
  const yearMin = 365 * 24 * 60 * downtimeRatio;
  const monthMin = 30 * 24 * 60 * downtimeRatio;
  const weekMin = 7 * 24 * 60 * downtimeRatio;
  const remainingPct = monthMin > 0 ? Math.max(0, ((monthMin - incidentMin) / monthMin) * 100) : 0;
  const budgetExhausted = incidentMin >= monthMin;

  // Lab 2: Kubernetes HPA Auto-Scaling, Headroom & Monthly Cost Simulator
  const [rps, setRps] = useState(450);
  const [capPerPod, setCapPerPod] = useState(120);
  const [targetCpu, setTargetCpu] = useState(70);
  const [costPerPod, setCostPerPod] = useState(20);
  const [useArm64, setUseArm64] = useState(false);

  const effectiveCap = Math.max(10, Math.round(capPerPod * (targetCpu / 100)));
  const neededPods = Math.max(2, Math.ceil(rps / effectiveCap));
  const maxClusterCap = neededPods * capPerPod;
  const headroom = Math.round(((maxClusterCap - rps) / maxClusterCap) * 100);
  const unitCost = useArm64 ? Math.round(costPerPod * 0.72) : costPerPod;
  const monthlyCost = neededPods * unitCost;
  const x86Cost = neededPods * costPerPod;

  // Lab 3: Serial vs Parallel (Multi-AZ Redundant) Composite Availability Calculator
  const [compSla, setCompSla] = useState(99.9);
  const [serialCount, setSerialCount] = useState(5);
  const [parallelCount, setParallelCount] = useState(2);

  const singleProb = compSla / 100;
  const serialProb = Math.pow(singleProb, serialCount);
  const parallelNodeProb = 1 - Math.pow(1 - singleProb, parallelCount);
  const parallelChainProb = Math.pow(parallelNodeProb, serialCount);

  const serialMonthMin = 30 * 24 * 60 * (1 - serialProb);
  const parallelNodeMonthMin = 30 * 24 * 60 * (1 - parallelNodeProb);
  const parallelChainMonthMin = 30 * 24 * 60 * (1 - parallelChainProb);

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE CLOUD &amp; SRE SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 클라우드 · SRE 실험실 (3종)
          </h1>
          <p className="subtitle">
            SLA 가용성과 Error Budget 소진, Kubernetes HPA 오토스케일링 및 ARM64 비용, 그리고 분산 시스템 직렬·병렬(Multi-AZ) 합성 가용성을 직접 시뮬레이션해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: SLA Availability & Error Budget */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Lab 1 · Stage 7</span>
            <h2>SLA 가용성(99%~99.999%) &amp; Error Budget 계산기</h2>
          </div>
          <p className="lab-desc">
            목표 SLO/SLA 수준과 이번 달 누적 장애 시간을 조절해 허용 다운타임과 Error Budget 잔여량을 확인하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 14 }}>
            {SLA_PRESETS.map((p) => (
              <button
                key={p.val}
                type="button"
                className={`eng-btn${sla === p.val ? ' is-active' : ''}`}
                onClick={() => setSla(p.val)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="slider-row">
            <label>
              이번 달 누적 장애 시간 <b>{incidentMin}분</b>
            </label>
            <input
              type="range"
              min={0}
              max={120}
              step={1}
              value={incidentMin}
              onChange={(e) => setIncidentMin(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>연간 허용 다운타임</span>
              <b className={yearMin <= 60 ? 'good' : 'warn'}>{formatDuration(yearMin)}</b>
            </div>
            <div className="lab-m">
              <span>월간 허용 다운타임</span>
              <b>{formatDuration(monthMin)}</b>
            </div>
            <div className="lab-m">
              <span>주간 허용 다운타임</span>
              <b>{formatDuration(weekMin)}</b>
            </div>
            <div className="lab-m">
              <span>월간 Error Budget 잔여</span>
              <b className={budgetExhausted ? 'bad' : remainingPct >= 40 ? 'good' : 'warn'}>
                {budgetExhausted ? '0% (소진!)' : `${remainingPct.toFixed(1)}%`}
              </b>
            </div>
          </div>

          <div className={`lab-verdict ${budgetExhausted ? 'is-bad' : 'is-good'}`} style={{ marginTop: 12 }}>
            {budgetExhausted
              ? `[!] 이번 달 에러 예산(${formatDuration(monthMin)})을 모두 소진했습니다. Google SRE 정책에 따라 신규 기능 배포를 동결하고 안정화 작업에 집중하세요.`
              : sla >= 99.99
                ? `[✓] 엔터프라이즈 Four/Five 9s 등급입니다. Multi-AZ 이중화 + 자동 Failover + Canary 배포가 필수이며 현재 예산이 ${remainingPct.toFixed(1)}% 남아 있습니다.`
                : sla >= 99.9
                  ? `[✓] 상용 웹 서비스 표준(Three 9s). 월 ${formatDuration(monthMin)} 예산 중 ${remainingPct.toFixed(1)}%가 남아 고속 배포가 가능합니다.`
                  : `[i] 단일 서버/사이드 프로젝트 수준(월 ${formatDuration(monthMin)} 허용). 자동 복구 체계 도입 시 Three 9s로 도약할 수 있습니다.`}
          </div>
        </section>

        {/* Lab 2: Kubernetes HPA Auto-Scaling & Cost Simulator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Lab 2 · Stage 5 &amp; 7</span>
            <h2>Kubernetes HPA 오토스케일링 · 여유율 · 월 비용 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            초당 요청 수(RPS)와 목표 CPU 임계치에 따른 필요 Pod 복제본 수, 급증 대비 여유율(Headroom), ARM64 전환 비용을 비교합니다.
          </p>

          <div className="eng-modes" style={{ marginBottom: 14 }}>
            <button
              type="button"
              className={`eng-btn${!useArm64 ? ' is-active' : ''}`}
              onClick={() => setUseArm64(false)}
            >
              x86_64 표준 노드
            </button>
            <button
              type="button"
              className={`eng-btn${useArm64 ? ' is-active' : ''}`}
              onClick={() => setUseArm64(true)}
            >
              ARM64 (Graviton/Ampere -28%)
            </button>
          </div>

          <div className="slider-row">
            <label>
              유입 트래픽 (RPS) <b>{rps} req/s</b>
            </label>
            <input type="range" min={50} max={3000} step={50} value={rps} onChange={(e) => setRps(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              Pod 1개당 최대 처리량 <b>{capPerPod} req/s</b>
            </label>
            <input type="range" min={40} max={400} step={20} value={capPerPod} onChange={(e) => setCapPerPod(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              HPA 목표 CPU 임계치 <b>{targetCpu}%</b>
            </label>
            <input type="range" min={40} max={90} step={5} value={targetCpu} onChange={(e) => setTargetCpu(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              Pod 1개당 월 기본 비용(x86) <b>${costPerPod}/월</b>
            </label>
            <input type="range" min={5} max={80} step={1} value={costPerPod} onChange={(e) => setCostPerPod(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>권장 Pod 복제본</span>
              <b className="good">{neededPods} Pods</b>
            </div>
            <div className="lab-m">
              <span>최대 수용 용량</span>
              <b>{maxClusterCap.toLocaleString()} req/s</b>
            </div>
            <div className="lab-m">
              <span>급증 대비 여유율</span>
              <b className={headroom >= 25 ? 'good' : 'warn'}>{headroom}%</b>
            </div>
            <div className="lab-m">
              <span>예상 월 인프라 비용</span>
              <b className={useArm64 ? 'good' : ''}>${monthlyCost.toLocaleString()}/월</b>
            </div>
          </div>

          <div className={`lab-verdict ${headroom < 20 ? 'is-bad' : 'is-good'}`} style={{ marginTop: 12 }}>
            {headroom < 20
              ? `[!] 여유율(${headroom}%)이 너무 좁습니다. 목표 CPU를 60~70%로 낮춰야 새 Pod가 뜨는 30~60초 동안 트래픽 스파이크를 흡수할 수 있습니다.`
              : useArm64
                ? `[✓] ARM64 노드 전환으로 x86 대비 월 $${(x86Cost - monthlyCost).toLocaleString()} 절감! 여유율 ${headroom}%로 Multi-AZ 무중단 확장이 안정적입니다.`
                : `[✓] 적정 여유율(${headroom}%) 확보. Multi-AZ 분산(minReplicas >= 2) 및 DB 커넥션 풀(Pod당 연결 × ${neededPods}) 상한을 함께 확인하세요.`}
          </div>
        </section>

        {/* Lab 3: Serial vs Parallel (Multi-AZ Redundant) Composite Availability Calculator */}
        <section className="card lab-card" style={{ gridColumn: '1 / -1' }}>
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Lab 3 · Stage 0, 2 &amp; 7</span>
            <h2>분산 시스템 직렬 vs 병렬(Multi-AZ 이중화) 합성 가용성 계산기</h2>
          </div>
          <p className="lab-desc">
            동기 마이크로서비스를 직렬(Serial)로 길게 연결하면 전체 가용성이 곱셈(A^N)으로 추락하지만, 각 계층을 Multi-AZ 병렬 이중화(1 - (1 - A)^K)하면 가용성이 극적으로 상승합니다.
          </p>

          <div className="eng-modes" style={{ marginBottom: 14 }}>
            {COMP_SLA_PRESETS.map((p) => (
              <button
                key={p.val}
                type="button"
                className={`eng-btn${compSla === p.val ? ' is-active' : ''}`}
                onClick={() => setCompSla(p.val)}
              >
                단일 컴포넌트 {p.label}
              </button>
            ))}
          </div>

          <div className="slider-row">
            <label>
              직렬 동기 호출 컴포넌트 개수 (예: LB → API → Auth → Order → DB) <b>{serialCount}개 직렬</b>
            </label>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={serialCount}
              onChange={(e) => setSerialCount(Number(e.target.value))}
            />
          </div>

          <div className="slider-row">
            <label>
              각 계층의 병렬 이중화 수 (Multi-AZ Redundancy K) <b>{parallelCount}-AZ 병렬</b>
            </label>
            <input
              type="range"
              min={1}
              max={3}
              step={1}
              value={parallelCount}
              onChange={(e) => setParallelCount(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>단일 구성 직렬 합성 (A^{serialCount})</span>
              <b className={serialProb < 0.999 ? 'bad' : 'warn'}>{formatPct(serialProb)}</b>
            </div>
            <div className="lab-m">
              <span>직렬 체인 월 다운타임</span>
              <b className="bad">{formatDuration(serialMonthMin)}</b>
            </div>
            <div className="lab-m">
              <span>1계층 {parallelCount}-AZ 병렬 가용성</span>
              <b className="good">{formatPct(parallelNodeProb)}</b>
            </div>
            <div className="lab-m">
              <span>전 계층 {parallelCount}-AZ 이중화 합성</span>
              <b className="good">{formatPct(parallelChainProb)}</b>
            </div>
            <div className="lab-m">
              <span>이중화 적용 시 월 다운타임</span>
              <b className="good">{formatDuration(parallelChainMonthMin)}</b>
            </div>
            <div className="lab-m">
              <span>단일 계층 병렬 월 다운타임</span>
              <b className="good">{formatDuration(parallelNodeMonthMin)}</b>
            </div>
          </div>

          <div className={`lab-verdict ${parallelCount === 1 && serialCount >= 3 ? 'is-bad' : 'is-good'}`} style={{ marginTop: 12 }}>
            {parallelCount === 1
              ? `[!] Single-AZ(병렬 1개)로 ${serialCount}개 서비스를 직렬 연결하면 전체 가용성이 ${formatPct(serialProb)}(월 ${formatDuration(serialMonthMin)} 장애)까지 떨어집니다. 병렬 이중화를 2-AZ 이상으로 올려 변화를 비교해 보세요.`
              : `[✓] ${compSla}% 컴포넌트를 ${serialCount}개 직렬로 이으면 ${formatPct(serialProb)}(월 ${formatDuration(serialMonthMin)})로 하락하지만, 각 계층을 ${parallelCount}-AZ 병렬 이중화하면 이론상 ${formatPct(parallelChainProb)}(월 ${formatDuration(parallelChainMonthMin)})까지 끌어올릴 수 있습니다. (단, 배포 버그 같은 공통 원인 장애를 막으려면 Canary·Circuit Breaker를 반드시 병행하세요.)`}
          </div>
        </section>
      </div>
    </>
  );
};
