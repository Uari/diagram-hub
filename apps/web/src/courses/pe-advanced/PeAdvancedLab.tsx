import React, { useEffect, useState } from 'react';

type ExamMode = 'p1' | 'p24';
type DataSensitivity = 'C' | 'S' | 'O';

interface ChecklistItem {
  id: string;
  label: string;
  desc: string;
  weightPct: number;
}

const CHECKLIST_P1: ChecklistItem[] = [
  { id: 'def', label: '1단: 개요 & 1문장 정의', desc: '목적·수단·효과·범주 4요소 + 핵심 키워드 3개 노출', weightPct: 22 },
  { id: 'diag', label: '2단: 핵심 개념도 & 1:1 매핑표', desc: '5줄 이내 도식 + 도식 번호와 구성요소 표 일치', weightPct: 30 },
  { id: 'cmp', label: '3단: 비교표 / 유형·특징 구조화', desc: '유사 기술 대비 4~5행 비교표 (트레이드오프 포함)', weightPct: 24 },
  { id: 'rec', label: '4단: 실무 적용 & 기술사 제언', desc: '현업 도입 고려사항 + 거버넌스/표준 2~3줄', weightPct: 14 },
  { id: 'fmt', label: '분량(1.2~1.5p) & 가독성', desc: '26~33줄 준수 · 개조식 들여쓰기 · 10분 내 완주', weightPct: 10 }
];

const CHECKLIST_P24: ChecklistItem[] = [
  { id: 'def', label: '1p: 문제제기 · 개요 · 물음(가)', desc: '최신 배경 2줄 + 대제목에 물음 1:1 매핑', weightPct: 20 },
  { id: 'diag', label: '2p: Big Picture 아키텍처 도식', desc: '8~10줄 통합 도식(계층/관통/화살표 라벨) + 상세표', weightPct: 32 },
  { id: 'cmp', label: '3p: 비교표 & 트레이드오프 분석', desc: '대안 비교 · 한계 및 완화방안 논리적 대조', weightPct: 20 },
  { id: 'rec', label: '3p: 기술·관리·법제도 3축 제언', desc: '정량 KPI(RTO/PUE/MTTR) + 단계적 로드맵', weightPct: 18 },
  { id: 'fmt', label: '분량(3.0p / 66줄) & 끝 맞춤', desc: '표 50% : 도식 25% : 서술 25% · 25분 내 완주', weightPct: 10 }
];

interface DomainScore {
  id: string;
  name: string;
  short: string;
  score: number;
  roadmapTip: string;
}

export const PeAdvancedLab: React.FC = () => {
  // =========================================================================
  // Lab 1: 1교시(10분/1.2p) · 2~4교시(25분/3p) 실전 답안 타이머 & 자가 채점기
  // =========================================================================
  const [examMode, setExamMode] = useState<ExamMode>('p1');
  const totalSeconds = examMode === 'p1' ? 600 : 1500;
  const [secondsLeft, setSecondsLeft] = useState<number>(600);
  const [running, setRunning] = useState<boolean>(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({
    def: true,
    diag: true,
    cmp: true,
    rec: false,
    fmt: true
  });

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const handleModeChange = (mode: ExamMode) => {
    setExamMode(mode);
    setRunning(false);
    setSecondsLeft(mode === 'p1' ? 600 : 1500);
  };

  const toggleCheck = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const elapsed = totalSeconds - secondsLeft;
  const elapsedPct = Math.min(100, Math.round((elapsed / totalSeconds) * 100));
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const currentPhase = (() => {
    if (secondsLeft === 0) return '시간 종료! 즉시 마침표 찍고 다음 문항으로 이동하세요.';
    if (examMode === 'p1') {
      if (elapsed < 60) return '1단계(0~1분): 여백에 목차·핵심 키워드 3개 스케치';
      if (elapsed < 150) return '2단계(1~2.5분): 1단 개요(1문장 정의 + 키워드) 작성';
      if (elapsed < 360) return '3단계(2.5~6분): 2단 개념도(5줄) + 구성요소 1:1 매핑표';
      if (elapsed < 510) return '4단계(6~8.5분): 3단 핵심 비교표 / 기술유형 작성';
      return '5단계(8.5~10분): 4단 실무 적용·제언 3줄 마감';
    }
    if (elapsed < 120) return '1단계(0~2분): 물음(가·나·다) 분해 & 2p 도식 뼈대 스케치';
    if (elapsed < 540) return '2단계(2~9분): 1페이지(22줄) 문제제기 · 개요 · 물음(가)';
    if (elapsed < 1020) return '3단계(9~17분): 2페이지(22줄) Big Picture 도식 + 핵심 상세표';
    if (elapsed < 1320) return '4단계(17~22분): 3페이지 상단 비교표 · 트레이드오프 · 사례';
    return '5단계(22~25분): 3페이지 하단 3축 제언 + 정량 KPI 끝 맞춤';
  })();

  const activeChecklist = examMode === 'p1' ? CHECKLIST_P1 : CHECKLIST_P24;
  const rawPct = activeChecklist.reduce((acc, item) => acc + (checked[item.id] ? item.weightPct : 0), 0);
  // Technical PE scoring curve: 100% quality checklist ≈ 68/100 (high pass), 75% ≈ 60/100, 50% ≈ 51/100
  const peScaled100 = Math.round(32 + rawPct * 0.37);
  const maxItemPts = examMode === 'p1' ? 10 : 25;
  const estItemPts = Number(((peScaled100 / 100) * maxItemPts).toFixed(1));

  // =========================================================================
  // Lab 2: N2SF(C·S·O) 데이터 등급 판정 & Zero Trust 보안 통제 조합 시뮬레이터
  // =========================================================================
  const [dataType, setDataType] = useState<DataSensitivity>('S');
  const [useExtAi, setUseExtAi] = useState<boolean>(true);
  const [crossDomain, setCrossDomain] = useState<boolean>(true);

  const [ctrlCds, setCtrlCds] = useState<boolean>(true);
  const [ctrlRbi, setCtrlRbi] = useState<boolean>(true);
  const [ctrlMfa, setCtrlMfa] = useState<boolean>(true);
  const [ctrlAbac, setCtrlAbac] = useState<boolean>(false);
  const [ctrlMicro, setCtrlMicro] = useState<boolean>(false);

  const requiredControls = (() => {
    const req: { key: string; name: string; active: boolean; reason: string }[] = [];
    if (dataType === 'C') {
      req.push({ key: 'mfa', name: 'FIDO2 MFA (하드웨어 토큰)', active: ctrlMfa, reason: '기밀 접근 최고 강도 신원인증 필수' });
      req.push({ key: 'abac', name: 'ABAC + JIT 최소권한', active: ctrlAbac, reason: '상시 관리자 권한 제거·승인 기반 접근' });
      req.push({ key: 'micro', name: '마이크로세그멘테이션', active: ctrlMicro, reason: '기밀 워크로드 물리/미세 격리' });
      if (crossDomain) {
        req.push({ key: 'cds', name: '고보증 CDS (단방향 Data Diode)', active: ctrlCds, reason: '기밀(C) ↔ 타 영역 프로토콜 단절 연계' });
      }
    } else if (dataType === 'S') {
      req.push({ key: 'mfa', name: 'FIDO2 MFA', active: ctrlMfa, reason: '피싱 저항형 다중인증으로 계정 탈취 차단' });
      req.push({ key: 'abac', name: 'ABAC + JIT 접근통제', active: ctrlAbac, reason: '단말상태·등급 속성 기반 동적 접근 제어' });
      req.push({ key: 'micro', name: '마이크로세그멘테이션', active: ctrlMicro, reason: '민감 DB 횡적이동(Lateral Movement) 봉쇄' });
      if (crossDomain) {
        req.push({ key: 'cds', name: '양방향 CDS + CDR 무해화', active: ctrlCds, reason: 'S ↔ O 파일·API 연계 시 제로데이 악성코드 제거' });
      }
      if (useExtAi) {
        req.push({ key: 'rbi', name: 'RBI 격리 + DLP 마스킹', active: ctrlRbi, reason: '외부 AI·웹 활용 시 단말 감염 및 개인정보 유출 차단' });
      }
    } else {
      req.push({ key: 'mfa', name: 'FIDO2 MFA', active: ctrlMfa, reason: '관리자 계정 탈취 및 홈페이지 위변조 방지' });
      if (useExtAi) {
        req.push({ key: 'rbi', name: 'RBI (원격브라우저격리)', active: ctrlRbi, reason: '공개망 인터넷·상용 LLM 안전 접속' });
      }
      if (crossDomain) {
        req.push({ key: 'cds', name: 'CDS + CDR 무해화', active: ctrlCds, reason: '공개(O) → 내부 민감(S) 유입 악성코드 차단' });
      }
    }
    return req;
  })();

  const metCount = requiredControls.filter((c) => c.active).length;
  const compliancePct = requiredControls.length === 0 ? 100 : Math.round((metCount / requiredControls.length) * 100);
  const cGradeExtAiViolation = dataType === 'C' && useExtAi;

  const baseRisk = dataType === 'C' ? 95 : dataType === 'S' ? 78 : 48;
  const mitigation =
    (ctrlCds ? 20 : 0) +
    (ctrlRbi ? 16 : 0) +
    (ctrlMfa ? 20 : 0) +
    (ctrlAbac ? 18 : 0) +
    (ctrlMicro ? 18 : 0);
  const residualRisk = cGradeExtAiViolation
    ? Math.max(72, Math.min(98, baseRisk - Math.round(mitigation * 0.25)))
    : Math.max(6, Math.min(95, baseRisk - Math.round(mitigation * 0.88)));

  const n2sfVerdict = (() => {
    if (cGradeExtAiViolation) {
      return {
        tone: 'bad',
        title: '보안성 검토 불가 (C등급 외부 생성형 AI 직접 연계 위반)',
        detail:
          'N2SF 원칙상 C(기밀) 등급 업무정보는 외부 상용 생성형 AI·SaaS 직접 연계가 원천 차단됩니다. 기밀 업무에 AI가 필요하면 완전 격리된 내부 전용망(On-Premise Air-Gapped) sLM을 별도 구축하고, 타 영역 반출은 물리적 단방향 Data Diode만 허용해야 합니다.'
      };
    }
    if (compliancePct === 100) {
      return {
        tone: 'good',
        title: `N2SF ${dataType}등급 보안성 검토 승인 권고 (통제 충족률 100%)`,
        detail:
          dataType === 'C'
            ? '최고 강도 신원인증(FIDO2)·ABAC/JIT·마이크로세그멘테이션과 고보증 CDS가 결합되어 기밀(C) 등급 심층방어 요건을 완벽 충족합니다.'
            : dataType === 'S'
              ? '민감(S) 등급에 Zero Trust 오버레이(MFA·ABAC·마이크로세그멘테이션)와 CDS/CDR·RBI가 균형 있게 배치되어 보안성과 AI·클라우드 혁신성을 동시 달성했습니다.'
              : '공개(O) 등급에서 RBI 격리와 MFA·무결성 통제가 적절히 구성되어 외부 생성형 AI와 민간 SaaS를 안전하고 경제적으로 활용할 수 있습니다.'
      };
    }
    const missing = requiredControls
      .filter((c) => !c.active)
      .map((c) => c.name)
      .join(', ');
    return {
      tone: 'warn',
      title: `조건부 보완 필요 (미충족 필수 통제: ${missing})`,
      detail: `현재 ${dataType}등급 시나리오에서 [${missing}] 통제가 누락되어 잔여 리스크가 ${residualRisk}점으로 높습니다. 누락 통제를 활성화해 N2SF + Zero Trust 심층방어 구조를 완성하세요.`
    };
  })();

  // =========================================================================
  // Lab 3 (Wide): 기술사 6대 출제 영역 자가 숙련도 진단기
  // =========================================================================
  const [scores, setScores] = useState<Record<string, number>>({
    strategy: 62,
    swpm: 68,
    db: 74,
    caos: 48,
    netcloud: 64,
    secai: 76
  });

  const domains: DomainScore[] = [
    {
      id: 'strategy',
      name: '1. 정보전략 · IT 거버넌스 · EA',
      short: '정보전략/EA',
      score: scores.strategy,
      roadmapTip: 'ISP·EA·ITIL v4·디지털플랫폼정부(DPG)·ROI/BSC 핵심 프레임워크와 2×2 매트릭스 도식 보강'
    },
    {
      id: 'swpm',
      name: '2. 소프트웨어 공학 · PM · 감리',
      short: 'SW공학/PM',
      score: scores.swpm,
      roadmapTip: 'SW진흥법(FP·분리발주·과업심의위), PMBOK 7판·EVM, MSA·ISO 25010, 전자정부 감리 절차 집중 정리'
    },
    {
      id: 'db',
      name: '3. 데이터베이스 · 데이터 거버넌스',
      short: 'DB/데이터',
      score: scores.db,
      roadmapTip: '트랜잭션(ACID/MVCC/회복), 분산DB(CAP/PACELC), 레이크하우스·데이터 메시, 개보법(가명정보·전송요구권) 연계'
    },
    {
      id: 'caos',
      name: '4. 컴퓨터 구조 · OS · 알고리즘',
      short: '컴구/OS/알고',
      score: scores.caos,
      roadmapTip: '1교시 방어 핵심: CPU/GPU/NPU·캐시 일관성(MESI)·교착상태·가상메모리·정렬/그래프 시간복잡도 30토픽 압축'
    },
    {
      id: 'netcloud',
      name: '5. 네트워크 · 분산시스템 · 클라우드/SRE',
      short: 'NW/클라우드',
      score: scores.netcloud,
      roadmapTip: 'HTTP/3·QUIC, Raft·Saga 분산합의, K8s·CSAP 등급제, Active-Active DR·Chaos Engineering·FinOps/액침냉각'
    },
    {
      id: 'secai',
      name: '6. 정보보안(N2SF/ZT/PQC) · 최신AI · 법규',
      short: '보안/AI/법규',
      score: scores.secai,
      roadmapTip: '최신 출제 1순위: N2SF C·S·O+Zero Trust, RAG/LoRA/Agent/MCP, AI 가드레일·AI 기본법, NIST PQC(ML-KEM/DSA)'
    }
  ];

  const avgSkill = domains.reduce((sum, d) => sum + d.score, 0) / domains.length;
  const sortedAsc = [...domains].sort((a, b) => a.score - b.score);
  const sortedDesc = [...domains].sort((a, b) => b.score - a.score);
  const weakestTwo = sortedAsc.slice(0, 2);
  const topThreeAvg = sortedDesc.slice(0, 3).reduce((s, d) => s + d.score, 0) / 3;

  // 1교시(13중 10) rewards broad balance across all 6 domains
  const estP1 = Math.min(72, Math.max(38, Number((36 + avgSkill * 0.36 - (weakestTwo[0].score < 45 ? 2.5 : 0)).toFixed(1))));
  // 2~4교시(6중 4) rewards strong depth in top 3 domains + answer technique
  const estP24 = Math.min(74, Math.max(40, Number((34 + (avgSkill * 0.45 + topThreeAvg * 0.55) * 0.39).toFixed(1))));
  const estTotal = Number(((estP1 + estP24 * 3) / 4).toFixed(1));

  const diagLevel =
    estTotal >= 62
      ? { cls: 'is-good', label: '합격 안정권 (62점+ 예상)', advice: '핵심 역량이 합격선을 넘었습니다! 이제 400분 풀 모의고사 체력 훈련과 2차 구술 면접 경력카드 준비에 집중하세요.' }
      : estTotal >= 57
        ? { cls: 'is-warn', label: '58점 장수생 주의 구간 (문턱 돌파 필요)', advice: '지식은 충분하나 취약 2개 영역과 3페이지 실무 제언(KPI·트레이드오프) 보강이 필요합니다. 취약 영역 4주 집중 압축 후 60점 돌파가 가능합니다.' }
        : { cls: 'is-bad', label: '기본기 · 전 영역 밸런스 보강 단계', advice: '특정 영역 공백이 커서 1교시 10문항 선택지가 좁아집니다. 기본편 6대 영역 뼈대 1회독과 주 1회 1교시 10분 쓰기부터 시작하세요.' };

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE PE ADVANCED LABS · 3 SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            정보관리기술사 실전 답안 · N2SF 보안 · 6대 영역 진단 실험실
          </h1>
          <p className="subtitle">
            1·2~4교시 실전 카운트다운 타이머와 자가 채점, N2SF(C·S·O) + Zero Trust 보안 통제 조합, 6대 출제 영역 숙련도 기반 합격 예측을 직접 시뮬레이션하세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: 1교시(10분/1.2p) · 2~4교시(25분/3p) 실전 답안 타이머 & 자가 채점 체크리스트 */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 4-1 · 4-2</span>
            <h2>1. 1교시(10분) · 2~4교시(25분) 답안 타이머 &amp; 자가 채점</h2>
          </div>
          <p className="lab-desc">
            실제 시험 타임박스(1교시 10분/1.2p · 2~4교시 25분/3p)를 가동하고, 작성한 답안의 5대 핵심 요소를 체크해 60점 돌파 여부를 즉시 진단하세요.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn${examMode === 'p1' ? ' is-active' : ''}`}
              onClick={() => handleModeChange('p1')}
            >
              1교시 단답형 (10분 · 1.2p)
            </button>
            <button
              type="button"
              className={`eng-btn${examMode === 'p24' ? ' is-active' : ''}`}
              onClick={() => handleModeChange('p24')}
            >
              2~4교시 서술형 (25분 · 3.0p)
            </button>
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>남은 시간</span>
              <b className={secondsLeft <= 60 ? 'bad' : secondsLeft <= totalSeconds * 0.3 ? 'warn' : 'good'}>
                {mm}:{ss}
              </b>
            </div>
            <div className="lab-m">
              <span>목표 분량</span>
              <b>{examMode === 'p1' ? '1.2~1.5p (28줄)' : '3.0p (66줄)'}</b>
            </div>
            <div className="lab-m">
              <span>예상 득점</span>
              <b className={peScaled100 >= 60 ? 'good' : peScaled100 >= 55 ? 'warn' : 'bad'}>
                {estItemPts} / {maxItemPts}점 ({peScaled100}점)
              </b>
            </div>
          </div>

          <div className="eng-modes" style={{ marginTop: 10, marginBottom: 10 }}>
            <button
              type="button"
              className={`eng-btn${running ? ' is-active' : ''}`}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? '일시정지' : secondsLeft === 0 ? '완료됨' : '타이머 시작'}
            </button>
            <button
              type="button"
              className="eng-btn"
              onClick={() => {
                setRunning(false);
                setSecondsLeft(totalSeconds);
              }}
            >
              초기화
            </button>
            <button
              type="button"
              className="eng-btn"
              onClick={() => setSecondsLeft((s) => Math.max(0, s - 60))}
            >
              -1분 경과 테스트
            </button>
          </div>

          <div className="rp-bars" style={{ marginBottom: 10 }}>
            <div className="rp-row">
              <div className="rp-row__top">
                <span>타임박스 진행률</span>
                <b>{elapsedPct}%</b>
              </div>
              <div className="rp-track">
                <span
                  style={{
                    width: `${Math.max(3, elapsedPct)}%`,
                    background: elapsedPct >= 90 ? '#ef4444' : elapsedPct >= 65 ? '#f59e0b' : '#2563eb'
                  }}
                />
              </div>
            </div>
          </div>

          <div className="lab-subbox" style={{ marginBottom: 12, fontSize: 12.5 }}>
            <b>현재 구간 가이드:</b> {currentPhase}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {activeChecklist.map((item) => {
              const isOn = !!checked[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 10,
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: isOn ? '1px solid #10b981' : '1px solid var(--line)',
                    background: isOn ? 'rgba(16, 185, 129, 0.08)' : 'transparent',
                    color: 'var(--ink)',
                    cursor: 'pointer'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>
                      [{isOn ? '✓' : ' '}] {item.label}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>{item.desc}</div>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: isOn ? '#059669' : 'var(--ink-3)', whiteSpace: 'nowrap' }}>
                    +{item.weightPct}%
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Lab 2: N2SF(C·S·O) 데이터 등급 판정 & Zero Trust 보안 통제 조합 시뮬레이터 */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 0-2 · 0-3 · 0-4</span>
            <h2>2. N2SF(C·S·O) 등급 판정 &amp; Zero Trust 보안 통제 조합기</h2>
          </div>
          <p className="lab-desc">
            업무 데이터의 중요도(C·S·O)와 외부 AI·망연계 조건을 선택한 뒤, 5대 보안 통제(CDS·RBI·MFA·ABAC·마이크로세그멘테이션)를 조합해 보안성 검토 통과 여부를 검증하세요.
          </p>

          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6 }}>
            1. 업무정보 중요도 &amp; 연계 시나리오
          </div>
          <div className="eng-modes" style={{ marginBottom: 8 }}>
            <button
              type="button"
              className={`eng-btn${dataType === 'C' ? ' is-active' : ''}`}
              onClick={() => setDataType('C')}
            >
              C (기밀 · 국가안보)
            </button>
            <button
              type="button"
              className={`eng-btn${dataType === 'S' ? ' is-active' : ''}`}
              onClick={() => setDataType('S')}
            >
              S (민감 · 개인/행정)
            </button>
            <button
              type="button"
              className={`eng-btn${dataType === 'O' ? ' is-active' : ''}`}
              onClick={() => setDataType('O')}
            >
              O (공개 · 대국민)
            </button>
          </div>
          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button
              type="button"
              className={`eng-btn${useExtAi ? ' is-active' : ''}`}
              onClick={() => setUseExtAi((v) => !v)}
            >
              외부 생성형 AI/SaaS: {useExtAi ? '연계' : '미사용'}
            </button>
            <button
              type="button"
              className={`eng-btn${crossDomain ? ' is-active' : ''}`}
              onClick={() => setCrossDomain((v) => !v)}
            >
              타 등급 데이터 연계: {crossDomain ? '있음' : '단독'}
            </button>
          </div>

          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 6 }}>
            2. Zero Trust &amp; N2SF 보안 통제 조합 (클릭해 ON/OFF)
          </div>
          <div className="eng-modes" style={{ marginBottom: 12 }}>
            <button type="button" className={`eng-btn${ctrlCds ? ' is-active' : ''}`} onClick={() => setCtrlCds((v) => !v)}>
              CDS + CDR: {ctrlCds ? 'ON' : 'OFF'}
            </button>
            <button type="button" className={`eng-btn${ctrlRbi ? ' is-active' : ''}`} onClick={() => setCtrlRbi((v) => !v)}>
              RBI 격리: {ctrlRbi ? 'ON' : 'OFF'}
            </button>
            <button type="button" className={`eng-btn${ctrlMfa ? ' is-active' : ''}`} onClick={() => setCtrlMfa((v) => !v)}>
              FIDO2 MFA: {ctrlMfa ? 'ON' : 'OFF'}
            </button>
            <button type="button" className={`eng-btn${ctrlAbac ? ' is-active' : ''}`} onClick={() => setCtrlAbac((v) => !v)}>
              ABAC + JIT: {ctrlAbac ? 'ON' : 'OFF'}
            </button>
            <button type="button" className={`eng-btn${ctrlMicro ? ' is-active' : ''}`} onClick={() => setCtrlMicro((v) => !v)}>
              마이크로세그멘테이션: {ctrlMicro ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>N2SF 판정 등급</span>
              <b className={dataType === 'C' ? 'bad' : dataType === 'S' ? 'warn' : 'good'}>
                {dataType === 'C' ? 'C (Classified)' : dataType === 'S' ? 'S (Sensitive)' : 'O (Open)'}
              </b>
            </div>
            <div className="lab-m">
              <span>필수 통제 충족률</span>
              <b className={compliancePct === 100 && !cGradeExtAiViolation ? 'good' : compliancePct >= 60 ? 'warn' : 'bad'}>
                {compliancePct}% ({metCount}/{requiredControls.length})
              </b>
            </div>
            <div className="lab-m">
              <span>잔여 리스크 지수</span>
              <b className={residualRisk <= 28 ? 'good' : residualRisk <= 55 ? 'warn' : 'bad'}>
                {residualRisk} / 100
              </b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {requiredControls.map((ctrl) => (
              <div className="rp-row" key={ctrl.key}>
                <div className="rp-row__top">
                  <span>
                    [{ctrl.active ? '충족' : '누락'}] {ctrl.name}
                  </span>
                  <b style={{ color: ctrl.active ? '#059669' : '#dc2626' }}>{ctrl.active ? '적용 완료' : '필수 보완'}</b>
                </div>
                <div className="rp-track">
                  <span style={{ width: ctrl.active ? '100%' : '18%', background: ctrl.active ? '#10b981' : '#ef4444' }} />
                </div>
              </div>
            ))}
          </div>

          <div
            className={`lab-verdict ${
              n2sfVerdict.tone === 'good' ? 'is-good' : n2sfVerdict.tone === 'warn' ? 'is-warn' : 'is-bad'
            }`}
            style={{ marginTop: 12 }}
          >
            <b>{n2sfVerdict.title}</b> — {n2sfVerdict.detail}
          </div>
        </section>

        {/* Lab 3 (Wide): 기술사 6대 출제 영역 자가 숙련도 진단기 */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 5-4 · 전 영역 진단</span>
            <h2>3. 정보관리기술사 6대 출제 영역 자가 숙련도 진단기 &amp; 우선 학습 로드맵</h2>
          </div>
          <p className="lab-desc">
            Q-Net 공식 6대 출제 영역별 현재 자신감(0~100%)을 슬라이더로 입력하면, 1교시(13중 10)와 2~4교시(6중 4) 예상 점수, 취약 영역 TOP 2, 그리고 맞춤형 최우선 학습 처방을 자동 산출합니다.
          </p>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">1. 6대 출제 영역별 자가 숙련도 입력</h3>
              {domains.map((d) => (
                <div className="slider-row" key={d.id}>
                  <label>
                    {d.name} <b>{d.score}%</b>
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    step={2}
                    value={d.score}
                    onChange={(e) => setScores((prev) => ({ ...prev, [d.id]: Number(e.target.value) }))}
                  />
                </div>
              ))}
            </div>

            <div>
              <h3 className="lab-h3">2. 예상 교시 점수 &amp; 취약 영역 자동 진단</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>예상 1교시 (단답)</span>
                  <b className={estP1 >= 60 ? 'good' : estP1 >= 55 ? 'warn' : 'bad'}>{estP1}점</b>
                </div>
                <div className="lab-m">
                  <span>예상 2~4교시 (서술)</span>
                  <b className={estP24 >= 60 ? 'good' : estP24 >= 55 ? 'warn' : 'bad'}>{estP24}점</b>
                </div>
                <div className="lab-m">
                  <span>종합 예상 평균</span>
                  <b className={estTotal >= 60 ? 'good' : estTotal >= 57 ? 'warn' : 'bad'}>{estTotal}점</b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 12 }}>
                {domains.map((d) => {
                  const isWeak = weakestTwo.some((w) => w.id === d.id);
                  return (
                    <div className="rp-row" key={d.id}>
                      <div className="rp-row__top">
                        <span>
                          {d.short} {isWeak ? '(집중 보강 대상)' : ''}
                        </span>
                        <b>{d.score}%</b>
                      </div>
                      <div className="rp-track">
                        <span
                          style={{
                            width: `${d.score}%`,
                            background: d.score >= 70 ? '#10b981' : d.score >= 55 ? '#3b82f6' : '#ef4444'
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className={`lab-verdict ${diagLevel.cls}`} style={{ marginTop: 12 }}>
                <b>진단 결과: {diagLevel.label}</b> — {diagLevel.advice}
              </div>

              <div className="lab-subbox" style={{ marginTop: 10, fontSize: 12.5, lineHeight: 1.6 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>우선 학습 처방 (취약 영역 TOP 2)</div>
                <div>
                  <b>[1순위] {weakestTwo[0].short} ({weakestTwo[0].score}%):</b> {weakestTwo[0].roadmapTip}
                </div>
                <div style={{ marginTop: 4 }}>
                  <b>[2순위] {weakestTwo[1].short} ({weakestTwo[1].score}%):</b> {weakestTwo[1].roadmapTip}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
