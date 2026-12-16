import React, { useState } from 'react';

export const QuantLab: React.FC = () => {
  // Lab 1: Volatility Drag
  const [mu, setMu] = useState(15);
  const [sig, setSig] = useState(35);
  const [yr, setYr] = useState(10);
  const [loss, setLoss] = useState(50);

  const drag = (sig * sig) / 200;
  const cagr = mu - drag;
  const finalMan = Math.round(1000 * Math.pow(Math.max(0.1, 1 + cagr / 100), yr));
  const recNeed = (loss / (100 - loss)) * 100;

  // Lab 2: Transaction Cost & Slippage
  const [edge, setEdge] = useState(0.45);
  const [fee, setFee] = useState(0.2);
  const [slip, setSlip] = useState(0.15);
  const [trades, setTrades] = useState(120);

  const roundCost = fee + slip;
  const gross = edge * trades;
  const totalCost = roundCost * trades;
  const net = gross - totalCost;
  const ratio = roundCost > 0 ? edge / roundCost : 99;

  // Lab 3: Kelly & Risk Parity
  const [winPct, setWinPct] = useState(50);
  const [winRatio, setWinRatio] = useState(1.8);
  const [vBond, setVBond] = useState(8);
  const [vEq, setVEq] = useState(18);
  const [vCr, setVCr] = useState(55);

  const p = winPct / 100;
  const q = 1 - p;
  const ev = p * winRatio - q;
  const fullKelly = Math.max(0, p - q / winRatio) * 100;
  const halfKelly = fullKelly / 2;

  const invSum = 1 / vBond + 1 / vEq + 1 / vCr;
  const rpRows = [
    { name: '미국 채권 ETF', pct: ((1 / vBond) / invSum) * 100, color: '#10b981' },
    { name: '미국·한국 주식', pct: ((1 / vEq) / invSum) * 100, color: '#3b82f6' },
    { name: '암호화폐 (BTC)', pct: ((1 / vCr) / invSum) * 100, color: '#8b5cf6' }
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE QUANT SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 퀀트 실험실
          </h1>
          <p className="subtitle">
            슬라이더를 직접 움직여 복리 끌림, 거래비용 충격, 켈리·변동성 타겟팅의 수학을 눈으로 체감해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1 */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 1-2</span>
            <h2>복리 &amp; 변동성 끌림(Volatility Drag)</h2>
          </div>
          <p className="lab-desc">
            산술평균 수익률이 같아도 변동성(σ)이 커지면 실제 복리(CAGR ≈ μ − σ²/2)가 어떻게 녹아내리는지 확인하세요.
          </p>

          <div className="slider-row">
            <label>
              연 산술평균 수익률 (μ) <b>{mu}%</b>
            </label>
            <input type="range" min={4} max={35} step={1} value={mu} onChange={(e) => setMu(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              연 변동성 (σ) <b>{sig}%</b>
            </label>
            <input type="range" min={5} max={75} step={1} value={sig} onChange={(e) => setSig(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              투자 기간 <b>{yr}년</b>
            </label>
            <input type="range" min={3} max={20} step={1} value={yr} onChange={(e) => setYr(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>변동성 손실 (−σ²/2)</span>
              <b className="bad">-{drag.toFixed(1)}%</b>
            </div>
            <div className="lab-m">
              <span>실제 예상 CAGR</span>
              <b className={cagr >= 5 ? 'good' : cagr >= 0 ? 'warn' : 'bad'}>
                {cagr >= 0 ? '+' : ''}
                {cagr.toFixed(1)}%
              </b>
            </div>
            <div className="lab-m">
              <span>1,000만원 → {yr}년 후</span>
              <b>{finalMan.toLocaleString()}만원</b>
            </div>
          </div>

          <div className="lab-subbox">
            <div className="slider-row" style={{ marginBottom: 6 }}>
              <label>
                손실 발생 시 본전 회복 필요 수익률 (손실 <b>-{loss}%</b>)
              </label>
              <input type="range" min={5} max={85} step={5} value={loss} onChange={(e) => setLoss(Number(e.target.value))} />
            </div>
            <div className="rec-bar-wrap">
              <div className="rec-bar">
                <span style={{ width: `${Math.min(100, (recNeed / 400) * 100)}%` }} />
              </div>
              <b className="bad">본전 회복에 +{recNeed.toFixed(1)}% 수익 필요!</b>
            </div>
          </div>
        </section>

        {/* Lab 2 */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--amber">Stage 0-2 · 3-2</span>
            <h2>거래비용 &amp; 슬리피지 충격 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            중장기(월 1회)와 단기(연 240회)에서 작은 수수료·슬리피지가 순수익을 어떻게 뒤집는지 실험해 보세요.
          </p>

          <div className="slider-row">
            <label>
              1회 매매 평균 기대수익 <b>{edge.toFixed(2)}%</b>
            </label>
            <input type="range" min={0.1} max={2.5} step={0.05} value={edge} onChange={(e) => setEdge(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              왕복 수수료 + 세금 <b>{fee.toFixed(2)}%</b>
            </label>
            <input type="range" min={0.02} max={0.5} step={0.02} value={fee} onChange={(e) => setFee(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              왕복 슬리피지 (호가 밀림) <b>{slip.toFixed(2)}%</b>
            </label>
            <input type="range" min={0} max={0.6} step={0.02} value={slip} onChange={(e) => setSlip(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              연간 매매 횟수 <b>{trades}회</b>
            </label>
            <input type="range" min={4} max={360} step={4} value={trades} onChange={(e) => setTrades(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>비용 0원(진공) 연수익</span>
              <b>+{gross.toFixed(1)}%</b>
            </div>
            <div className="lab-m">
              <span>연간 누적 비용</span>
              <b className="bad">-{totalCost.toFixed(1)}%</b>
            </div>
            <div className="lab-m">
              <span>실제 순수익 (Net)</span>
              <b className={net > 10 ? 'good' : net > 0 ? 'warn' : 'bad'}>
                {net >= 0 ? '+' : ''}
                {net.toFixed(1)}%
              </b>
            </div>
          </div>

          <div className={`lab-verdict ${net <= 0 ? 'is-bad' : ratio < 2.5 ? 'is-warn' : 'is-good'}`}>
            {net <= 0
              ? `⚠️ 적자 전환! 1회 기대수익(${edge.toFixed(2)}%)이 왕복 비용(${roundCost.toFixed(2)}%)을 못 이깁니다. 매매 횟수를 줄이거나 진입 정확도를 높이세요.`
              : ratio < 2.5
                ? `⚡ 비용 마진 부족 (기대수익이 비용의 ${ratio.toFixed(1)}배). 실전에서 슬리피지가 조금만 커져도 적자 위험! 최소 3배 이상 권장.`
                : `✓ 비용 내구성 통과! 기대수익이 왕복 비용의 ${ratio.toFixed(1)}배로 비용 2배 스트레스 테스트도 버틸 구조입니다.`}
          </div>
        </section>

        {/* Lab 3 */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 4-1 · 5-3</span>
            <h2>켈리 공식(Kelly) &amp; 3대 자산 역변동성 비중 계산기</h2>
          </div>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">① 켈리 공식 최적 베팅 비중</h3>
              <div className="slider-row">
                <label>
                  전략 승률 (p) <b>{winPct}%</b>
                </label>
                <input type="range" min={25} max={80} step={1} value={winPct} onChange={(e) => setWinPct(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  손익비 (평균이익 ÷ 평균손실) <b>{winRatio.toFixed(1)} : 1</b>
                </label>
                <input type="range" min={0.5} max={4.0} step={0.1} value={winRatio} onChange={(e) => setWinRatio(Number(e.target.value))} />
              </div>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>1회 기대값(EV)</span>
                  <b className={ev > 0 ? 'good' : 'bad'}>
                    {ev >= 0 ? '+' : ''}
                    {ev.toFixed(2)}R
                  </b>
                </div>
                <div className="lab-m">
                  <span>Full Kelly (위험)</span>
                  <b>{fullKelly.toFixed(1)}%</b>
                </div>
                <div className="lab-m">
                  <span>권장 Half-Kelly</span>
                  <b className={fullKelly > 0 ? 'good' : 'bad'}>
                    {fullKelly > 0 ? `${halfKelly.toFixed(1)}%` : '0% (투자 금지)'}
                  </b>
                </div>
              </div>
            </div>

            <div>
              <h3 className="lab-h3">② 미국주식 · 채권 · 코인 역변동성(Risk Parity) 자동 배분</h3>
              <div className="slider-row">
                <label>
                  채권 변동성 <b>{vBond}%</b>
                </label>
                <input type="range" min={4} max={20} step={1} value={vBond} onChange={(e) => setVBond(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  미국/한국 주식 변동성 <b>{vEq}%</b>
                </label>
                <input type="range" min={10} max={40} step={1} value={vEq} onChange={(e) => setVEq(Number(e.target.value))} />
              </div>
              <div className="slider-row">
                <label>
                  암호화폐(BTC) 변동성 <b>{vCr}%</b>
                </label>
                <input type="range" min={25} max={100} step={1} value={vCr} onChange={(e) => setVCr(Number(e.target.value))} />
              </div>
              <div className="rp-bars">
                {rpRows.map((x) => (
                  <div className="rp-row" key={x.name}>
                    <div className="rp-row__top">
                      <span>{x.name}</span>
                      <b>{x.pct.toFixed(1)}%</b>
                    </div>
                    <div className="rp-track">
                      <span style={{ width: `${x.pct.toFixed(1)}%`, background: x.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
