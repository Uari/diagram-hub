import React, { useState } from 'react';

const SLA_PRESETS = [
  { label: '99% (Two 9s)', val: 99 },
  { label: '99.9% (Three 9s)', val: 99.9 },
  { label: '99.95%', val: 99.95 },
  { label: '99.99% (Four 9s)', val: 99.99 },
  { label: '99.999% (Five 9s)', val: 99.999 }
];

function formatDuration(minutes: number): string {
  if (minutes < 1) return `${(minutes * 60).toFixed(1)}초`;
  if (minutes < 60) return `${minutes.toFixed(1)}분`;
  const hrs = minutes / 60;
  if (hrs < 24) return `${hrs.toFixed(1)}시간`;
  return `${(hrs / 24).toFixed(2)}일`;
}

export const CloudLab: React.FC = () => {
  // Lab 1: SLA Availability Calculator
  const [sla, setSla] = useState(99.9);
  const downtimeRatio = (100 - sla) / 100;
  const yearMin = 365 * 24 * 60 * downtimeRatio;
  const monthMin = 30 * 24 * 60 * downtimeRatio;
  const weekMin = 7 * 24 * 60 * downtimeRatio;

  // Lab 2: Auto-Scaling & Capacity Simulator
  const [rps, setRps] = useState(450);
  const [capPerPod, setCapPerPod] = useState(120);
  const [targetCpu, setTargetCpu] = useState(70);
  const [costPerPod, setCostPerPod] = useState(18);

  const effectiveCap = Math.max(10, Math.round(capPerPod * (targetCpu / 100)));
  const neededPods = Math.max(2, Math.ceil(rps / effectiveCap));
  const headroom = Math.round(((neededPods * capPerPod - rps) / (neededPods * capPerPod)) * 100);
  const monthlyCost = neededPods * costPerPod;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE CLOUD &amp; SRE SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 클라우드 실험실
          </h1>
          <p className="subtitle">
            가용성(SLA)의 '9'가 하나 늘 때마다 허용 다운타임이 어떻게 급감하는지, 트래픽(RPS)에 따른 Kubernetes HPA 오토스케일링 파드 수와 월 비용을 시뮬레이션해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Module 3</span>
            <h2>SLA 가용성 &amp; 허용 다운타임(Error Budget) 계산기</h2>
          </div>
          <p className="lab-desc">
            목표 SLA 수준을 선택해 연간·월간·주간 허용 장애 시간(Error Budget)을 체감해 보세요.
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
          </div>

          <div className="lab-verdict is-good" style={{ marginTop: 12 }}>
            {sla >= 99.99
              ? '⚡ 멀티 AZ 이중화 + 자동 장애조치(Failover) + 무중단 배포가 필수인 엔터프라이즈 등급입니다.'
              : sla >= 99.9
                ? '✓ 일반 상용 웹 서비스의 표준 목표(Three 9s). 월 43분 이내 복구 체계(자동 재시작·모니터링)가 필요합니다.'
                : '💡 단일 서버/개인 프로젝트 수준. 월 7시간 이상의 점검 시간이 허용됩니다.'}
          </div>
        </section>

        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Module 2</span>
            <h2>Kubernetes 오토스케일링(HPA) &amp; 비용 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            초당 요청 수(RPS)와 목표 CPU 사용률에 따라 필요한 최소 Pod 수와 여유 버퍼(Headroom)를 계산합니다.
          </p>

          <div className="slider-row">
            <label>
              유입 트래픽 (RPS) <b>{rps} req/s</b>
            </label>
            <input type="range" min={50} max={2500} step={50} value={rps} onChange={(e) => setRps(Number(e.target.value))} />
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
              Pod 1개당 월 추정 비용 <b>${costPerPod}/월</b>
            </label>
            <input type="range" min={5} max={80} step={1} value={costPerPod} onChange={(e) => setCostPerPod(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>권장 Pod 복제본</span>
              <b className="good">{neededPods} Pods</b>
            </div>
            <div className="lab-m">
              <span>급증 대비 여유율</span>
              <b className={headroom >= 25 ? 'good' : 'warn'}>{headroom}%</b>
            </div>
            <div className="lab-m">
              <span>예상 월 인프라 비용</span>
              <b>${monthlyCost.toLocaleString()}/월</b>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
