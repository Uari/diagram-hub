import React, { useState } from 'react';

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (p === '' || !/^\d+$/.test(p)) return null;
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    num = (num << 8) | n;
  }
  return num >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

function classifyIp(num: number): string {
  const a = (num >>> 24) & 255;
  const b = (num >>> 16) & 255;
  if (a === 10) return '사설 IP (RFC 1918 · 10/8)';
  if (a === 172 && b >= 16 && b <= 31) return '사설 IP (RFC 1918 · 172.16/12)';
  if (a === 192 && b === 168) return '사설 IP (RFC 1918 · 192.168/16)';
  if (a === 127) return '루프백 (127.0.0.0/8)';
  if (a === 169 && b === 254) return '링크 로컬 (APIPA)';
  return '공인 IP (Public Routable)';
}

export const NetworkLab: React.FC = () => {
  // Lab 1: CIDR Subnet & Host Range Calculator
  const [ipInput, setIpInput] = useState('10.0.16.42');
  const [prefix, setPrefix] = useState(24);

  const parsedIp = ipToInt(ipInput);
  const ipValid = parsedIp !== null;
  const ipInt = parsedIp ?? ipToInt('10.0.16.42')!;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcard = (~mask) >>> 0;
  const network = (ipInt & mask) >>> 0;
  const broadcast = (network | wildcard) >>> 0;
  const totalHosts = Math.pow(2, 32 - prefix);
  const usableHosts = prefix >= 31 ? totalHosts : Math.max(0, totalHosts - 2);
  const firstHost = prefix >= 31 ? network : (network + 1) >>> 0;
  const lastHost = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;
  const ipClassLabel = classifyIp(network);

  // Lab 2: HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) RTT Latency Simulator
  const [rtt, setRtt] = useState(40);
  const [protocol, setProtocol] = useState<'http1' | 'http2' | 'http3'>('http3');
  const [resources, setResources] = useState(18);
  const [mobileLossPct, setMobileLossPct] = useState(1.0);
  const [revisit, setRevisit] = useState(false);

  const dnsMs = revisit ? 2 : Math.round(rtt * 0.7);
  const calcProto = (p: 'http1' | 'http2' | 'http3') => {
    const handshakeRtt =
      p === 'http3'
        ? revisit
          ? 0 // QUIC 0-RTT
          : 1 // QUIC 1-RTT integrated
        : revisit
          ? 1 // TLS 1.3 session resumption + TCP
          : 2; // TCP 1-RTT + TLS 1.3 1-RTT
    const reqRounds = p === 'http1' ? Math.ceil(resources / 6) : 1;
    // TCP HOL Blocking penalty hits HTTP/2 hardest under packet loss; QUIC isolates per stream
    const lossPenaltyMs =
      p === 'http2'
        ? Math.round(mobileLossPct * 1.8 * rtt)
        : p === 'http1'
          ? Math.round(mobileLossPct * 1.1 * rtt)
          : Math.round(mobileLossPct * 0.35 * rtt);
    const handshakeMs = handshakeRtt * rtt;
    const dataMs = reqRounds * rtt + lossPenaltyMs;
    return {
      handshakeRtt,
      handshakeMs,
      reqRounds,
      lossPenaltyMs,
      dataMs,
      totalMs: dnsMs + handshakeMs + dataMs
    };
  };

  const p1 = calcProto('http1');
  const p2 = calcProto('http2');
  const p3 = calcProto('http3');
  const activeProto = protocol === 'http1' ? p1 : protocol === 'http2' ? p2 : p3;
  const maxProtoMs = Math.max(p1.totalMs, p2.totalMs, p3.totalMs, 1);

  // Lab 3: TCP Congestion Window (cwnd) & Packet Loss Effective Throughput Calculator (Mathis vs BBR)
  const [linkMbps, setLinkMbps] = useState(200);
  const [tcpRttMs, setTcpRttMs] = useState(50);
  const [lossPct, setLossPct] = useState(0.5);
  const [rwndKb, setRwndKb] = useState(512);
  const mssBytes = 1460;

  const rttSec = tcpRttMs / 1000;
  const lossProb = Math.max(0.00001, lossPct / 100);
  // BDP in KB: (linkMbps * 1e6 / 8) * rttSec / 1024
  const bdpKb = ((linkMbps * 1_000_000) / 8) * rttSec / 1024;
  // Receive window limited throughput (Mbps)
  const rwndCapMbps = ((rwndKb * 1024 * 8) / rttSec) / 1_000_000;
  // Mathis formula for Loss-based TCP (Reno/CUBIC approximation): (MSS * 8 / RTT) * (1.22 / sqrt(p))
  const mathisRawMbps = ((mssBytes * 8) / rttSec) * (1.22 / Math.sqrt(lossProb)) / 1_000_000;
  const lossBasedMbps = Math.min(linkMbps, rwndCapMbps, mathisRawMbps);
  // Google BBR (2016): model-based BtlBw * RTprop, resilient to random wireless loss up to ~2-5%
  const bbrEfficiency = Math.max(0.55, 1 - lossProb * 2.2);
  const bbrMbps = Math.min(linkMbps, rwndCapMbps, linkMbps * bbrEfficiency);
  // Effective cwnd (in MSS packets) under loss-based equilibrium: ~ 1.22 / sqrt(p)
  const eqCwndPackets = Math.min(Math.round((bdpKb * 1024) / mssBytes), Math.round(1.22 / Math.sqrt(lossProb)));
  const bbrGainRatio = lossBasedMbps > 0.01 ? bbrMbps / lossBasedMbps : 1;

  const tpRows = [
    { name: '물리 회선 대역폭 (상한)', val: linkMbps, pct: 100, color: '#64748b' },
    {
      name: 'Google BBR (모델 기반 · 유실 내성)',
      val: bbrMbps,
      pct: Math.min(100, (bbrMbps / linkMbps) * 100),
      color: '#10b981'
    },
    {
      name: 'Loss-Based TCP (Mathis 공식 추정)',
      val: lossBasedMbps,
      pct: Math.min(100, (lossBasedMbps / linkMbps) * 100),
      color: lossBasedMbps < linkMbps * 0.25 ? '#ef4444' : '#3b82f6'
    }
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE NETWORK SIMULATORS · 3 LABS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 네트워크 실험실
          </h1>
          <p className="subtitle">
            CIDR 서브넷 분할, HTTP/1.1·2·3(QUIC) 왕복 지연(RTT), 그리고 패킷 유실률에 따른 TCP(CUBIC vs BBR) 실효 처리량 변화를 직접 실험해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        {/* Lab 1: CIDR Subnet & Host Range Calculator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Stage 2-1 · 2-2</span>
            <h2>① CIDR 서브넷 &amp; 호스트 대역 계산기</h2>
          </div>
          <p className="lab-desc">
            IPv4 주소와 프리픽스(`/8 ~ /30`)를 조절해 네트워크 주소, 가용 호스트 범위, 브로드캐스트, 사설/공인 대역 여부를 즉시 확인하세요.
          </p>

          <div className="auth-field" style={{ marginBottom: 12 }}>
            <label htmlFor="cidr-ip">
              기준 IPv4 주소 {!ipValid && <span style={{ color: '#ef4444' }}>(올바른 IPv4 형식 입력 필요)</span>}
            </label>
            <input
              id="cidr-ip"
              type="text"
              value={ipInput}
              onChange={(e) => setIpInput(e.target.value)}
              placeholder="10.0.16.42"
            />
          </div>

          <div className="slider-row">
            <label>
              CIDR 프리픽스 <b>/{prefix}</b> (서브넷 마스크 {intToIp(mask)})
            </label>
            <input
              type="range"
              min={8}
              max={30}
              step={1}
              value={prefix}
              onChange={(e) => setPrefix(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>네트워크 대역</span>
              <b style={{ fontSize: 13 }}>
                {intToIp(network)}/{prefix}
              </b>
            </div>
            <div className="lab-m">
              <span>브로드캐스트</span>
              <b style={{ fontSize: 13 }}>{intToIp(broadcast)}</b>
            </div>
            <div className="lab-m">
              <span>사용 가능 호스트</span>
              <b className="good">{usableHosts.toLocaleString()}개</b>
            </div>
          </div>

          <div className="lab-subbox">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span>할당 가능 IP 범위</span>
              <b>
                {intToIp(firstHost)} ~ {intToIp(lastHost)}
              </b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span>와일드카드 마스크 (ACL용)</span>
              <b>{intToIp(wildcard)}</b>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
              <span>대역 분류</span>
              <b className={ipClassLabel.includes('사설') ? 'good' : 'warn'}>{ipClassLabel}</b>
            </div>
          </div>
        </section>

        {/* Lab 2: HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC) RTT Latency Simulator */}
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Stage 4-3 · 4-4 · 5-2</span>
            <h2>② HTTP/1.1 · 2 · 3(QUIC) 왕복 지연(RTT) 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            동일한 RTT와 무선 패킷 유실 환경에서 HTTP/1.1(6연결), HTTP/2(TCP HOL), HTTP/3(QUIC 독립 스트림·0-RTT)의 체감 로딩 시간을 비교합니다.
          </p>

          <div className="eng-modes" style={{ marginBottom: 12 }}>
            {(['http1', 'http2', 'http3'] as const).map((p) => (
              <button
                key={p}
                type="button"
                className={`eng-btn${protocol === p ? ' is-active' : ''}`}
                onClick={() => setProtocol(p)}
              >
                {p === 'http1' ? 'HTTP/1.1' : p === 'http2' ? 'HTTP/2 + TLS 1.3' : 'HTTP/3 (QUIC)'}
              </button>
            ))}
            <button
              type="button"
              className={`eng-btn${revisit ? ' is-active' : ''}`}
              onClick={() => setRevisit((v) => !v)}
            >
              {revisit ? '재방문(0-RTT) ON' : '첫 방문 기준'}
            </button>
          </div>

          <div className="slider-row">
            <label>
              왕복 지연 (RTT) <b>{rtt} ms</b>
            </label>
            <input type="range" min={10} max={250} step={5} value={rtt} onChange={(e) => setRtt(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              동시 요청 리소스 (JS/CSS/API) <b>{resources}개</b>
            </label>
            <input
              type="range"
              min={6}
              max={48}
              step={6}
              value={resources}
              onChange={(e) => setResources(Number(e.target.value))}
            />
          </div>
          <div className="slider-row">
            <label>
              모바일 패킷 유실률 (HOL 영향) <b>{mobileLossPct.toFixed(1)}%</b>
            </label>
            <input
              type="range"
              min={0}
              max={4}
              step={0.5}
              value={mobileLossPct}
              onChange={(e) => setMobileLossPct(Number(e.target.value))}
            />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>DNS + 핸드셰이크</span>
              <b>{dnsMs + activeProto.handshakeMs} ms</b>
            </div>
            <div className="lab-m">
              <span>전송 + 유실 지연</span>
              <b>{activeProto.dataMs} ms</b>
            </div>
            <div className="lab-m">
              <span>선택 프로토콜 총합</span>
              <b className={activeProto.totalMs < 220 ? 'good' : activeProto.totalMs < 480 ? 'warn' : 'bad'}>
                {activeProto.totalMs} ms
              </b>
            </div>
          </div>

          <div className="rp-bars" style={{ marginTop: 12 }}>
            {[
              { name: 'HTTP/1.1 (최대 6 TCP)', ms: p1.totalMs, color: '#f59e0b' },
              { name: 'HTTP/2 (단일 TCP · HOL 영향)', ms: p2.totalMs, color: '#3b82f6' },
              { name: 'HTTP/3 (QUIC 독립 스트림)', ms: p3.totalMs, color: '#10b981' }
            ].map((row) => (
              <div className="rp-row" key={row.name}>
                <div className="rp-row__top">
                  <span>{row.name}</span>
                  <b>{row.ms} ms</b>
                </div>
                <div className="rp-track">
                  <span style={{ width: `${Math.max(6, (row.ms / maxProtoMs) * 100).toFixed(1)}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Lab 3: TCP cwnd & Packet Loss Effective Throughput Calculator (Mathis vs BBR) */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head">
            <span className="chapter chapter--green">Stage 0-3 · 3-3 · 3-4</span>
            <h2>③ TCP 혼잡 윈도우(cwnd) &amp; 패킷 유실률 실효 처리량 계산기 (CUBIC/Mathis vs Google BBR)</h2>
          </div>
          <p className="lab-desc">
            1Gbps 회선이라도 장거리 RTT와 미세한 패킷 유실(0.5~2%)이 만나면 Loss-Based TCP(Mathis 공식 ≈ 1.22·MSS / (RTT·√p))가 어떻게 급락하는지, Google BBR(2016)이 왜 혁신적인지 확인하세요.
          </p>

          <div className="lab-split">
            <div>
              <h3 className="lab-h3">① 네트워크 환경 &amp; 윈도우 파라미터</h3>
              <div className="slider-row">
                <label>
                  물리 회선 대역폭 <b>{linkMbps} Mbps</b>
                </label>
                <input
                  type="range"
                  min={20}
                  max={1000}
                  step={20}
                  value={linkMbps}
                  onChange={(e) => setLinkMbps(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  왕복 지연 시간 (RTT) <b>{tcpRttMs} ms</b>
                </label>
                <input
                  type="range"
                  min={5}
                  max={250}
                  step={5}
                  value={tcpRttMs}
                  onChange={(e) => setTcpRttMs(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  패킷 유실률 (p) <b>{lossPct.toFixed(2)}%</b>
                </label>
                <input
                  type="range"
                  min={0.01}
                  max={3.0}
                  step={0.05}
                  value={lossPct}
                  onChange={(e) => setLossPct(Number(e.target.value))}
                />
              </div>
              <div className="slider-row">
                <label>
                  수신자 버퍼 크기 (rwnd) <b>{rwndKb.toLocaleString()} KB</b>
                </label>
                <input
                  type="range"
                  min={64}
                  max={4096}
                  step={64}
                  value={rwndKb}
                  onChange={(e) => setRwndKb(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <h3 className="lab-h3">② 파이프 부피(BDP) &amp; 알고리즘별 실효 처리량 비교</h3>
              <div className="lab-metrics">
                <div className="lab-m">
                  <span>필요 파이프(BDP)</span>
                  <b>{bdpKb.toFixed(0)} KB</b>
                </div>
                <div className="lab-m">
                  <span>Loss 평형 cwnd</span>
                  <b className={eqCwndPackets < 20 ? 'bad' : 'warn'}>{eqCwndPackets} MSS</b>
                </div>
                <div className="lab-m">
                  <span>BBR vs Loss 배율</span>
                  <b className="good">{bbrGainRatio.toFixed(1)}×</b>
                </div>
              </div>

              <div className="rp-bars" style={{ marginTop: 14 }}>
                {tpRows.map((x) => (
                  <div className="rp-row" key={x.name}>
                    <div className="rp-row__top">
                      <span>{x.name}</span>
                      <b>{x.val.toFixed(1)} Mbps</b>
                    </div>
                    <div className="rp-track">
                      <span style={{ width: `${Math.max(3, x.pct).toFixed(1)}%`, background: x.color }} />
                    </div>
                  </div>
                ))}
              </div>

              <div
                className={`lab-verdict ${
                  rwndKb < bdpKb ? 'is-warn' : lossBasedMbps < linkMbps * 0.25 ? 'is-bad' : 'is-good'
                }`}
              >
                {rwndKb < bdpKb
                  ? `주의: 수신 윈도우(${rwndKb}KB)가 BDP(${bdpKb.toFixed(0)}KB)보다 작아 물리 회선(${linkMbps}Mbps)을 다 못 채웁니다. Window Scaling으로 버퍼를 늘리세요!`
                  : lossBasedMbps < linkMbps * 0.25
                    ? `유실률 ${lossPct.toFixed(2)}% + RTT ${tcpRttMs}ms 구간에서 Loss-Based TCP는 ${lossBasedMbps.toFixed(1)}Mbps로 급락합니다! 모델 기반 BBR은 약 ${bbrMbps.toFixed(1)}Mbps(${bbrGainRatio.toFixed(1)}배)를 유지합니다.`
                    : `쾌적한 구간! 현재 유실률(${lossPct.toFixed(2)}%)과 BDP(${bdpKb.toFixed(0)}KB) 조건에서 안정적인 고속 전송이 가능합니다.`}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
