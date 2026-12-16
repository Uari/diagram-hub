import React, { useState } from 'react';

export const AiAgentLab: React.FC = () => {
  // Lab 1: Context Window & Token Cost
  const [sysTokens, setSysTokens] = useState(1200);
  const [toolCount, setToolCount] = useState(8);
  const [turns, setTurns] = useState(12);
  const [tokensPerTurn, setTokensPerTurn] = useState(650);
  const [cacheHit, setCacheHit] = useState(70);

  const toolTokens = toolCount * 180;
  const historyTokens = turns * tokensPerTurn;
  const totalContext = sysTokens + toolTokens + historyTokens;
  const limit = 128000;
  const fillPct = Math.min(100, (totalContext / limit) * 100);
  const cachedRatio = cacheHit / 100;
  const estCostUsd = ((totalContext * (1 - cachedRatio) * 1.25 + totalContext * cachedRatio * 0.3) / 1_000_000) * turns;

  // Lab 2: RAG Chunking Estimator
  const [docPages, setDocPages] = useState(50);
  const [chunkSize, setChunkSize] = useState(500);
  const [overlap, setOverlap] = useState(15);
  const [topK, setTopK] = useState(5);

  const totalTokens = docPages * 600;
  const stride = Math.max(100, Math.round(chunkSize * (1 - overlap / 100)));
  const chunkCount = Math.ceil(totalTokens / stride);
  const injectedTokens = topK * chunkSize;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE AI AGENT SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 AI Agent 실험실
          </h1>
          <p className="subtitle">
            에이전트 루프가 길어질 때 컨텍스트 윈도우와 토큰 비용이 어떻게 누적되는지, RAG 청킹 크기와 Top-K가 검색 품질·컨텍스트에 미치는 영향을 실험해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Module 1 · 3</span>
            <h2>에이전트 컨텍스트 &amp; 토큰 비용 계산기</h2>
          </div>
          <p className="lab-desc">
            멀티턴 ReAct 루프는 매 턴 이전 대화와 도구 스키마를 다시 읽습니다. 프롬프트 캐싱이 비용을 얼마나 줄이는지 확인하세요.
          </p>

          <div className="slider-row">
            <label>
              시스템 프롬프트 <b>{sysTokens.toLocaleString()} tok</b>
            </label>
            <input type="range" min={300} max={8000} step={100} value={sysTokens} onChange={(e) => setSysTokens(Number(e.target.value))} />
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
            <input type="range" min={2} max={40} step={1} value={turns} onChange={(e) => setTurns(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              턴당 평균 도구 출력+응답 <b>{tokensPerTurn} tok</b>
            </label>
            <input type="range" min={200} max={3000} step={50} value={tokensPerTurn} onChange={(e) => setTokensPerTurn(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              프롬프트 캐시 적중률 <b>{cacheHit}%</b>
            </label>
            <input type="range" min={0} max={90} step={5} value={cacheHit} onChange={(e) => setCacheHit(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>최종 컨텍스트</span>
              <b className={fillPct < 50 ? 'good' : fillPct < 80 ? 'warn' : 'bad'}>{totalContext.toLocaleString()}</b>
            </div>
            <div className="lab-m">
              <span>128K 점유율</span>
              <b>{fillPct.toFixed(1)}%</b>
            </div>
            <div className="lab-m">
              <span>세션 추정 비용</span>
              <b className="good">${estCostUsd.toFixed(3)}</b>
            </div>
          </div>
        </section>

        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Module 2</span>
            <h2>RAG 청킹 &amp; Top-K 컨텍스트 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            청크 크기(Chunk Size), 오버랩(Overlap), 검색 개수(Top-K)에 따라 생성되는 벡터 수와 LLM에 주입되는 컨텍스트 크기를 확인합니다.
          </p>

          <div className="slider-row">
            <label>
              지식 문서 분량 <b>{docPages}페이지</b>
            </label>
            <input type="range" min={10} max={500} step={10} value={docPages} onChange={(e) => setDocPages(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              청크 크기 (Chunk Size) <b>{chunkSize} tok</b>
            </label>
            <input type="range" min={150} max={1500} step={50} value={chunkSize} onChange={(e) => setChunkSize(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              청크 오버랩 <b>{overlap}%</b>
            </label>
            <input type="range" min={0} max={35} step={5} value={overlap} onChange={(e) => setOverlap(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              검색 Top-K <b>{topK}개</b>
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
              <b className={injectedTokens <= 4000 ? 'good' : 'warn'}>{injectedTokens.toLocaleString()} tok</b>
            </div>
            <div className="lab-m">
              <span>문맥 손실 위험</span>
              <b className={overlap >= 10 && chunkSize >= 300 ? 'good' : 'bad'}>
                {overlap >= 10 && chunkSize >= 300 ? '낮음' : '높음'}
              </b>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
