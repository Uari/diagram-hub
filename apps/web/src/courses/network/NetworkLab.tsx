import React, { useState } from 'react';

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    num = (num << 8) | n;
  }
  return num >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.');
}

export const NetworkLab: React.FC = () => {
  // Lab 1: CIDR Subnet Calculator
  const [ipInput, setIpInput] = useState('10.0.16.42');
  const [prefix, setPrefix] = useState(24);

  const ipInt = ipToInt(ipInput) ?? ipToInt('10.0.16.42')!;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = (ipInt & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const totalHosts = Math.pow(2, 32 - prefix);
  const usableHosts = prefix >= 31 ? totalHosts : Math.max(0, totalHosts - 2);

  // Lab 2: Handshake & RTT Latency Simulator
  const [rtt, setRtt] = useState(35);
  const [protocol, setProtocol] = useState<'http1' | 'http2' | 'http3'>('http2');
  const [resources, setResources] = useState(12);

  const dnsMs = Math.round(rtt * 0.8);
  const tcpTlsMs = protocol === 'http3' ? rtt * 1 : rtt * 2; // QUIC 1-RTT vs TCP(1)+TLS1.3(1)
  const reqRounds = protocol === 'http1' ? Math.ceil(resources / 6) : 1;
  const dataMs = reqRounds * rtt;
  const totalMs = dnsMs + tcpTlsMs + dataMs;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">INTERACTIVE NETWORK SIMULATORS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            실시간 네트워크 실험실
          </h1>
          <p className="subtitle">
            CIDR 서브넷 마스크가 IP 범위를 어떻게 쪼개는지, HTTP/1.1·2·3 프로토콜 차이가 체감 지연시간(RTT)을 얼마나 줄이는지 실험해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--blue">Module 1</span>
            <h2>CIDR 서브넷 &amp; 호스트 계산기</h2>
          </div>
          <p className="lab-desc">
            프리픽스 길이(`/8 ~ /30`)를 움직이며 네트워크 주소, 브로드캐스트, 사용 가능한 호스트 IP 수를 즉시 확인하세요.
          </p>

          <div className="auth-field" style={{ marginBottom: 12 }}>
            <label htmlFor="cidr-ip">기준 IPv4 주소</label>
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
            <input type="range" min={8} max={30} step={1} value={prefix} onChange={(e) => setPrefix(Number(e.target.value))} />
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
        </section>

        <section className="card lab-card">
          <div className="lab-card__head">
            <span className="chapter chapter--violet">Module 2 · 3</span>
            <h2>프로토콜별 첫 페이지 로딩 지연(RTT) 시뮬레이터</h2>
          </div>
          <p className="lab-desc">
            동일한 왕복 지연(RTT) 환경에서 HTTP/1.1, HTTP/2(TLS 1.3), HTTP/3(QUIC)의 총 연결·전송 시간을 비교합니다.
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
          </div>

          <div className="slider-row">
            <label>
              네트워크 왕복 지연 (RTT) <b>{rtt} ms</b>
            </label>
            <input type="range" min={5} max={250} step={5} value={rtt} onChange={(e) => setRtt(Number(e.target.value))} />
          </div>
          <div className="slider-row">
            <label>
              동시 요청 리소스 수 (JS/CSS/API) <b>{resources}개</b>
            </label>
            <input type="range" min={2} max={36} step={2} value={resources} onChange={(e) => setResources(Number(e.target.value))} />
          </div>

          <div className="lab-metrics">
            <div className="lab-m">
              <span>DNS + 핸드셰이크</span>
              <b>{dnsMs + tcpTlsMs} ms</b>
            </div>
            <div className="lab-m">
              <span>리소스 전송 ({reqRounds} RTT)</span>
              <b>{dataMs} ms</b>
            </div>
            <div className="lab-m">
              <span>총 소요 시간</span>
              <b className={totalMs < 200 ? 'good' : totalMs < 450 ? 'warn' : 'bad'}>{totalMs} ms</b>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
