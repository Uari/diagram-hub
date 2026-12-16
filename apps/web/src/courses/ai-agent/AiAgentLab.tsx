import React, { useState } from 'react';

export const AiAgentLab: React.FC = () => {
  // Lab 1: Multi-Turn Agent Context Window & Prompt Caching (KV Cache) Cost Simulator
  const [sysTokens, setSysTokens] = useState(1800);
  const [toolCount, setToolCount] = useState(10);
  const [turns, setTurns] = useState(12);
  const [tokensPerTurn, setTokensPerTurn] = useState(750);
  const [cacheHit, setCacheHit] = useState(80);
  const [windowLimitK, setWindowLimitK] = useState(128);

  const toolTokens = toolCount * 220;
  const staticPrefix = sysTokens + toolTokens;
  const finalContext = staticPrefix + turns * tokensPerTurn;
  const limitTokens = windowLimitK * 1000;
  const fillPct = Math.min(100, (finalContext / limitTokens) * 100);

  // Cumulative input tokens across N turns: turn k sees staticPrefix + (k - 1) * tokensPerTurn
  // Sum_{k=1..N} = N * staticPrefix + (N * (N - 1) / 2) * tokensPerTurn
  const cumulativeInputTokens = turns * staticPrefix + ((turns * (turns - 1)) / 2) * tokensPerTurn;
  const cumulativeOutputTokens = turns * Math.round(tokensPerTurn * 0.35);

  // Representative Frontier-tier pricing ($3 / 1M input, $0.30 / 1M cached read, $15 / 1M output)
  const inputPricePerM = 3.0;
  const cachedPricePerM = 0.3;
  const outputPricePerM = 15.0;

  const noCacheInputCost = (cumulativeInputTokens / 1_000_000) * inputPricePerM;
  const cachedRatio = cacheHit / 100;
  // Turn 1 writes cache, subsequent turns reuse cachedRatio of prior tokens
  const turn1Input = staticPrefix;
  const repeatInput = Math.max(0, cumulativeInputTokens - turn1Input);
  const cachedInputCost =
    ((turn1Input + repeatInput * (1 - cachedRatio)) / 1_000_000) * inputPricePerM +
    ((repeatInput * cachedRatio) / 1_000_000) * cachedPricePerM;
  const outputCost = (cumulativeOutputTokens / 1_000_000) * outputPricePerM;

  const totalNoCacheUsd = noCacheInputCost + outputCost;
  const totalCachedUsd = cachedInputCost + outputCost;
  const cacheSavingsPct = totalNoCacheUsd > 0 ? ((totalNoCacheUsd - totalCachedUsd) / totalNoCacheUsd) * 100 : 0;

  // Lab 2: RAG Chunking · Overlap · Top-K Context Estimator
  const [docPages, setDocPages] = useState(120);
  const [chunkSize, setChunkSize] = useState(550);
  const [overlap, setOverlap] = useState(15);
  const [stage1TopN, setStage1TopN] = useState(30);
  const [topK, setTopK] = useState(5);

  const totalDocTokens = docPages * 600;
  const stride = Math.max(80, Math.round(chunkSize * (1 - overlap / 100)));
  const chunkCount = Math.ceil(totalDocTokens / stride);
  const injectedTokens = topK * chunkSize;
  const rawInjectedWithoutRerank = stage1TopN * chunkSize;
  const rerankSavedPct =
    rawInjectedWithoutRerank > 0
      ? ((rawInjectedWithoutRerank - injectedTokens) / rawInjectedWithoutRerank) * 100
      : 0;
  const ragHealth =
    overlap >= 10 && chunkSize >= 300 && chunkSize <= 900 && injectedTokens <= 5000
      ? 'good'
      : overlap < 10 || chunkSize < 250 || injectedTokens > 8000
        ? 'bad'
        : 'warn';

  // Lab 3: Model Tier Routing (Fast/Lightweight vs Specialist vs Frontier Reasoning) Optimizer
  const [dailyReqs, setDailyReqs] = useState(20000);
  const [avgInputTok, setAvgInputTok] = useState(2400);
  const [avgOutputTok, setAvgOutputTok] = useState(500);
  const [fastPct, setFastPct] = useState(70);
  const [frontierPct, setFrontierPct] = useState(15);

  const clampedFrontierPct = Math.min(frontierPct, 100 - fastPct);
  const midPct = Math.max(0, 100 - fastPct - clampedFrontierPct);

  // Representative per-1M token costs (Input / Output) and P50 latency (sec)
  const tiers = [
    { name: 'Fast 경량 모델 (분류·FAQ·요약)', pct: fastPct, inP: 0.25, outP: 1.0, lat: 0.7, color: '#10b981' },
    { name: 'Mid 전문 모델 (RAG·일반 코딩)', pct: midPct, inP: 1.5, outP: 6.0, lat: 1.8, color: '#3b82f6' },
    { name: 'Frontier 추론 모델 (심층 분석·설계)', pct: clampedFrontierPct, inP: 5.0, outP: 20.0, lat: 4.8, color: '#8b5cf6' }
  ];

  const reqCost = (inP: number, outP: number) =>
    (avgInputTok / 1_000_000) * inP + (avgOutputTok / 1_000_000) * outP;

  // Add tiny router overhead (~350 input + 25 output on fast tier)
  const routerOverheadPerReq = (350 / 1_000_000) * 0.25 + (25 / 1_000_000) * 1.0;

  const allFrontierMonthly = dailyReqs * 30 * reqCost(5.0, 20.0);
  const routedPerReq =
    tiers.reduce((acc, t) => acc + (t.pct / 100) * reqCost(t.inP, t.outP), 0) + routerOverheadPerReq;
  const routedMonthly = dailyReqs * 30 * routedPerReq;
  const monthlySavedUsd = Math.max(0, allFrontierMonthly - routedMonthly);
  const monthlySavedPct = allFrontierMonthly > 0 ? (monthlySavedUsd / allFrontierMonthly) * 100 : 0;
  const weightedLatencySec =
    tiers.reduce((acc, t) => acc + (t.pct / 100) * t.lat, 0) + 0.12; // +120ms router

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE AI AGENT SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 AI Agent 실험실
          </h1>
          <p className="subtitle">
            멀티턴 KV Cache 비용 절감, RAG 청킹·리랭킹 컨텍스트 점유율, 모델 티어 라우팅의 월간 비용-지연 최적화를 슬라이더로 직접 시뮬레이션해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1 */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 0-2 · 4-3</span>
            <h2>멀티턴 컨텍스트 &amp; KV Cache 비용 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            ReAct 에이전트는 매 턴 이전 대화와 도구 스키마를 누적 재전송합니다(O(N²)). 프롬프트 캐싱(KV Cache)이 세션 비용을 얼마나 줄이는지 확인하세요.
          </p>

          <div className="slider-row">
            <label>
              시스템 프롬프트 <b>{sysTokens.toLocaleString()} tok</b>
            </label>
            <input type="range" min={400} max={8000} step={200} value={sysTokens} onChange={(e) => setSysTokens(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              연결된 MCP/Tool 개수 <b>{toolCount}개 ({toolTokens.toLocaleString()} tok)</b>
            </label>
            <input type="range" min={1} max={40} step={1} value={toolCount} onChange={(e) => setToolCount(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              에이전트 추론 턴 수 <b>{turns}턴</b>
            </label>
            <input type="range" min={2} max={35} step={1} value={turns} onChange={(e) => setTurns(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              턴당 도구 출력 + 응답 <b>{tokensPerTurn.toLocaleString()} tok</b>
            </label>
            <input type="range" min={200} max={3000} step={50} value={tokensPerTurn} onChange={(e) => setTokensPerTurn(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              KV Cache 적중률 <b>{cacheHit}%</b> · 창 한도 <b>{windowLimitK}K</b>
            </label>
            <input type="range" min={0} max={95} step={5} value={cacheHit} onChange={(e) => setCacheHit(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              컨텍스트 윈도우 상한 <b>{windowLimitK}K tok</b>
            </label>
            <input type="range" min={32} max={200} step={16} value={windowLimitK} onChange={(e) => setWindowLimitK(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>최종 창 점유율</span>
              <b className={fillPct < 50 ? 'good' : fillPct < 75 ? 'warn' : 'bad'}>
                {fillPct.toFixed(1)}% ({(finalContext / 1000).toFixed(1)}K)
              </b>
            </div>
            <div className="lab-m">
              <span>캐시 미적용 비용</span>
              <b className="bad">${totalNoCacheUsd.toFixed(3)}</b>
            </div>
            <div className="lab-m">
              <span>KV 캐시 적용 비용</span>
              <b className="good">${totalCachedUsd.toFixed(3)} (-{cacheSavingsPct.toFixed(0)}%)</b>
            </div>
          </div>

          <div className={`lab-verdict ${fillPct >= 75 ? 'is-bad' : cacheHit < 50 ? 'is-warn' : 'is-good'}`}>
            {fillPct >= 75
              ? `컨텍스트 포화 위험 (${fillPct.toFixed(1)}%)! Lost in the Middle과 Context Rot이 시작되는 구간입니다. 도구 출력 트리밍과 구조화 압축(Stage 4-2)을 적용하세요.`
              : cacheHit < 50
                ? `캐시 적중률이 낮습니다(${cacheHit}%). 시스템 프롬프트 상단의 변동 값(시각·랜덤 ID)을 뒷단으로 옮기면 누적 입력 ${(cumulativeInputTokens / 1000).toFixed(0)}K 토큰 비용을 크게 줄일 수 있습니다.`
                : `최적 구간! 누적 입력 ${(cumulativeInputTokens / 1000).toFixed(0)}K 토큰 중 캐싱으로 ${cacheSavingsPct.toFixed(0)}% 비용을 절감하며 여유 창을 유지하고 있습니다.`}
          </div>
        </section>

        {/* Lab 2 */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 3-1 · 3-3</span>
            <h2>RAG 청킹 · 오버랩 · Top-K 컨텍스트 계산기</h2>
          </div>
          <p className="lab-desc">
            청크 크기(Chunk Size), 오버랩(Overlap), 1차 후보(Top-N)와 Cross-Encoder 리랭킹 후 최종 Top-K가 벡터 수와 프롬프트 점유율에 미치는 영향을 확인합니다.
          </p>

          <div className="slider-row">
            <label>
              지식 문서 총 분량 <b>{docPages}페이지 ({(totalDocTokens / 1000).toFixed(0)}K tok)</b>
            </label>
            <input type="range" min={10} max={1000} step={10} value={docPages} onChange={(e) => setDocPages(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              청크 크기 (Chunk Size) <b>{chunkSize} tok</b>
            </label>
            <input type="range" min={150} max={1500} step={50} value={chunkSize} onChange={(e) => setChunkSize(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              청크 오버랩 (Overlap) <b>{overlap}%</b>
            </label>
            <input type="range" min={0} max={35} step={5} value={overlap} onChange={(e) => setOverlap(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              1차 Hybrid 검색 후보 (Top-N) <b>{stage1TopN}개</b>
            </label>
            <input type="range" min={10} max={60} step={5} value={stage1TopN} onChange={(e) => setStage1TopN(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              리랭킹 후 최종 주입 (Top-K) <b>{topK}개</b>
            </label>
            <input type="range" min={1} max={20} step={1} value={topK} onChange={(e) => setTopK(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>생성 벡터 청크</span>
              <b>{chunkCount.toLocaleString()}개</b>
            </div>
            <div className="lab-m">
              <span>프롬프트 주입 토큰</span>
              <b className={injectedTokens <= 4500 ? 'good' : injectedTokens <= 8000 ? 'warn' : 'bad'}>
                {injectedTokens.toLocaleString()} tok
              </b>
            </div>
            <div className="lab-m">
              <span>리랭커 토큰 절감</span>
              <b className="good">-{Math.max(0, rerankSavedPct).toFixed(0)}%</b>
            </div>
          </div>

          <div className={`lab-verdict ${ragHealth === 'bad' ? 'is-bad' : ragHealth === 'warn' ? 'is-warn' : 'is-good'}`}>
            {overlap < 10
              ? `오버랩 부족(${overlap}%)! 문단 경계에 걸친 문장이 잘려 검색 재현율이 떨어집니다. 10~20% 오버랩을 권장합니다.`
              : chunkSize < 250
                ? `청크가 너무 작습니다(${chunkSize} tok). 주어·조건 문맥이 잘려나가므로 400~800 tok 범위를 권장합니다.`
                : injectedTokens > 8000
                  ? `프롬프트 주입량이 과다합니다(${injectedTokens.toLocaleString()} tok). Top-K를 3~7개로 줄이고 Cross-Encoder 리랭커로 정밀도를 높이세요.`
                  : `균형 잡힌 Hybrid RAG 구성! 1차 후보 ${stage1TopN}개에서 리랭커가 상위 ${topK}개만 정제해 노이즈 토큰을 ${Math.max(0, rerankSavedPct).toFixed(0)}% 제거했습니다.`}
          </div>
        </section>

        {/* Lab 3 */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 6-1 · 7-4</span>
            <h2>모델 티어 라우팅(경량 · 전문 · 추론 혼합) 비용 &amp; 지연 최적화 시뮬레이터</h2>
          </div>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">① 일일 트래픽 &amp; Intent Router 분배 비율</h3>
              <div className="slider-row">
                <label>
                  일일 에이전트 요청 수 <b>{dailyReqs.toLocaleString()}건/일</b>
                </label>
                <input type="range" min={1000} max={100000} step={1000} value={dailyReqs} onChange={(e) => setDailyReqs(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  요청당 평균 입력 / 출력 토큰 <b>{avgInputTok.toLocaleString()} / {avgOutputTok} tok</b>
                </label>
                <input type="range" min={600} max={8000} step={200} value={avgInputTok} onChange={(e) => setAvgInputTok(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  요청당 평균 출력 토큰 <b>{avgOutputTok} tok</b>
                </label>
                <input type="range" min={150} max={2000} step={50} value={avgOutputTok} onChange={(e) => setAvgOutputTok(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  Fast 경량 모델 라우팅 비율 <b>{fastPct}%</b>
                </label>
                <input
                  type="range"
                  min={0}
                  max={90}
                  step={5}
                  value={fastPct}
                  onChange={(e) => {
                    const nextFast = Number(e.target.value);
                    setFastPct(nextFast);
                    if (nextFast + frontierPct > 100) {
                      setFrontierPct(100 - nextFast);
                    }
                  }}
                />
              </div>
              <div className="slider-row">
                <label>
                  Frontier 고성능 추론 모델 비율 <b>{clampedFrontierPct}%</b> (잔여 Mid {midPct}%)
                </label>
                <input
                  type="range"
                  min={0}
                  max={100 - fastPct}
                  step={5}
                  value={clampedFrontierPct}
                  onChange={(e) => setFrontierPct(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <h3 className="lab-h3">② 월간 API 비용 절감 &amp; 평균 체감 지연(P50)</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>전량 Frontier 월 비용</span>
                  <b className="bad">${Math.round(allFrontierMonthly).toLocaleString()}</b>
                </div>
                <div className="lab-m">
                  <span>티어 라우팅 월 비용</span>
                  <b className="good">${Math.round(routedMonthly).toLocaleString()}</b>
                </div>
                <div className="lab-m">
                  <span>가중 평균 지연 (P50)</span>
                  <b className={weightedLatencySec <= 1.8 ? 'good' : weightedLatencySec <= 3.0 ? 'warn' : 'bad'}>
                    {weightedLatencySec.toFixed(2)}초
                  </b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 14 }}>
                {tiers.map((t) => (
                  <div className="rp-row" key={t.name}>
                    <div className="rp-row__top">
                      <span>{t.name}</span>
                      <b>{t.pct}% ({t.lat}s)</b>
                    </div>
                    <div className="rp-track">
                      <span style={{ width: `${t.pct}%`, background: t.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`lab-verdict ${monthlySavedPct >= 55 ? 'is-good' : monthlySavedPct >= 25 ? 'is-warn' : 'is-bad'}`}
                style={{ marginTop: 14 }}
              >
                {monthlySavedPct >= 55
                  ? `우수한 FinOps 설계! 월 $${Math.round(monthlySavedUsd).toLocaleString()} (${monthlySavedPct.toFixed(1)}%)를 절감하고 평균 응답을 4.8초 → ${weightedLatencySec.toFixed(2)}초로 단축했습니다.`
                  : monthlySavedPct >= 25
                    ? `중간 수준 최적화 (${monthlySavedPct.toFixed(1)}% 절감). 단순 조회·분류 트래픽을 Fast 모델로 더 넘기면 비용과 지연이 크게 개선됩니다.`
                    : `고비용 구조 (${monthlySavedPct.toFixed(1)}% 절감). 모든 요청을 상위 모델로 보내고 있습니다. Intent Router(Stage 6-1)로 난이도를 분리하세요.`}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
