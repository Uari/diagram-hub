import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { NetworkLab } from './NetworkLab';

const modules: CourseModule[] = [
  {
    id: 'net-m1',
    code: 'Stage 1',
    title: '인터넷 기초 & 패킷 여정',
    color: '#0891b2',
    lessons: [
      {
        id: 'net-1-1-encapsulation',
        unit: '1-1',
        title: '패킷 캡슐화 & TCP/IP 4계층',
        subtitle: '브라우저에서 보낸 HTTP 요청이 4겹의 봉투를 쓰고 랜선을 타는 과정',
        tags: [{ text: '필수 기초', tone: 'blue' }, { text: 'TCP/IP', tone: 'mint' }],
        goals: [
          '애플리케이션 데이터가 전송·네트워크·링크 헤더를 입는 캡슐화 원리 이해',
          '포트(Port), IP 주소, MAC 주소의 역할 구분',
          '수신 측에서 역캡슐화로 원본 HTTP 메시지를 복원하는 흐름 파악'
        ],
        legend: [
          { kind: 'data', label: '페이로드/패킷' },
          { kind: 'ok', label: '정상 전달' },
          { kind: 'meta', label: '헤더 캡슐화' }
        ],
        steps: [
          {
            short: '계층별 캡슐화',
            badge: '송신 측',
            badgeTone: 'blue',
            title: '데이터에 3장의 주소 라벨(포트 → IP → MAC)을 차례로 붙입니다',
            body: '<p>브라우저가 만든 <span class="term">HTTP 요청</span>은 바로 인터넷에 던져지지 않습니다. <b>TCP 헤더(포트 번호)</b> → <b>IP 헤더(최종 목적지 IP)</b> → <b>이더넷 프레임(다음 홉 MAC 주소)</b> 순으로 감싸져 전송됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '📦',
              title: '택배 비유',
              text: 'HTTP는 편지 내용, Port는 받는 사람 이름(프로세스), IP는 최종 집 주소, MAC은 바로 앞 물류센터(공유기) 차량 번호입니다.'
            },
            changes: [{ type: 'add', text: 'App → Transport(Port) → Internet(IP) → Link(MAC) 캡슐화' }],
            paper: '<b>표준 문서:</b> RFC 1122 — Requirements for Internet Hosts (Communication Layers)',
            hud: [
              { label: 'L7 데이터', value: 'GET /api/sync', level: 'good' },
              { label: 'L4 포트', value: 'Src:54120 → 443', level: 'neutral' },
              { label: 'L3 IP', value: '192.168.0.5 → 138.2.122.211', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'app', x: 24, y: 115, w: 170, h: 175, tone: 'blue', pulse: true, title: 'L7 애플리케이션', sub: 'HTTP / JSON 데이터', badge: 'DATA', badgeTone: 'blue', lines: ['• GET /course/quant', '• 브라우저가 생성', '• 원본 페이로드'] },
                { id: 'tcp', x: 226, y: 115, w: 170, h: 175, tone: 'violet', title: 'L4 전송 (TCP)', sub: '세그먼트 (Port 부착)', badge: '+TCP', badgeTone: 'violet', lines: ['• 목적지 포트: 443', '• 시퀀스 번호 기록', '• 손실 시 재전송 보장'] },
                { id: 'ip', x: 428, y: 115, w: 170, h: 175, tone: 'sand', title: 'L3 네트워크 (IP)', sub: '패킷 (IP 주소 부착)', badge: '+IP', badgeTone: 'blue', lines: ['• 최종 목적지 IP', '• 라우터 경로 탐색', '• TTL 홉 수 제한'] },
                { id: 'eth', x: 630, y: 115, w: 170, h: 175, tone: 'green', pulse: true, title: 'L2 링크 (Ethernet)', sub: '프레임 (MAC + 물리전송)', badge: '+MAC', badgeTone: 'green', lines: ['• 다음 공유기 MAC', '• 광케이블/Wi-Fi 송출', '• MTU 보통 1500B'] }
              ],
              wires: [
                { id: 'e1', d: 'M 194 202 L 226 202', style: 'normal' },
                { id: 'e2', d: 'M 396 202 L 428 202', style: 'normal' },
                { id: 'e3', d: 'M 598 202 L 630 202', style: 'ok' }
              ],
              packets: [
                { wire: 'e1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'e2', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'e3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '라우팅 & 역캡슐화',
            badge: '수신 측',
            badgeTone: 'green',
            title: '라우터를 건널 때마다 MAC은 바뀌지만, IP는 끝까지 유지됩니다',
            body: '<p>중간 라우터는 프레임의 <b>MAC 헤더만 벗기고 새로 씌우며</b> 다음 라우터로 넘깁니다. 최종 서버에 도착하면 링크→IP→TCP 헤더를 차례로 벗겨내고 <b>443번 포트(Nginx)</b>로 HTTP 데이터를 전달합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '핵심 포인트',
              text: 'IP 주소는 끝-대-끝(End-to-End) 식별자이고, MAC 주소는 한 구간(Hop-by-Hop) 이동용입니다.'
            },
            changes: [{ type: 'mod', text: '중간 라우터마다 MAC 교체 → 최종 서버에서 헤더 역순 제거' }],
            hud: [
              { label: 'IP 주소', value: '끝까지 불변', level: 'good' },
              { label: 'MAC 주소', value: '홉마다 교체', level: 'warn' },
              { label: '최종 수신', value: 'Nginx :443', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 26, y: 120, w: 205, h: 170, tone: 'blue', title: '내 PC / 스마트폰', sub: 'IP: 192.168.0.5', badge: 'CLIENT', badgeTone: 'blue', lines: ['• Gateway MAC으로 송출', '• 목적지 IP는 서버 고정'] },
                { id: 'rtr', x: 306, y: 105, w: 205, h: 200, tone: 'amber', pulse: true, title: '인터넷 라우터 (L3)', sub: '라우팅 테이블 경로 결정', badge: 'HOP BY HOP', badgeTone: 'amber', lines: ['• 기존 MAC 제거', '• 목적지 IP 보고 다음 홉 선택', '• 새 MAC 헤더 부착', '• TTL -1 차감'] },
                { id: 'srv', x: 586, y: 120, w: 208, h: 170, tone: 'green', pulse: true, title: 'Oracle Cloud 서버', sub: 'IP: 138.2.122.211', badge: 'SERVER', badgeTone: 'green', lines: ['• L2→L3→L4 역캡슐화', '• 443 포트로 HTTP 전달'] }
              ],
              wires: [
                { id: 'r1', d: 'M 231 205 L 306 205', style: 'normal', label: 'MAC #1', labelX: 268, labelY: 190 },
                { id: 'r2', d: 'M 511 205 L 586 205', style: 'ok', label: 'MAC #2 (교체)', labelX: 548, labelY: 190 }
              ],
              packets: [
                { wire: 'r1', kind: 'data', count: 3, speed: 0.38 },
                { wire: 'r2', kind: 'ok', count: 3, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-1-2-dns',
        unit: '1-2',
        title: 'DNS 재귀 조회 & TTL 캐싱',
        subtitle: '도메인 이름을 IP 주소로 바꾸는 전 세계 계층형 전화번호부',
        tags: [{ text: 'DNS', tone: 'blue' }, { text: '캐싱', tone: 'mint' }],
        goals: [
          '브라우저 캐시 → 리졸버 → 루트 → TLD → 권한 네임서버 순서 이해',
          'TTL(Time To Live)이 DNS 전파 속도와 부하에 미치는 영향 파악'
        ],
        legend: [
          { kind: 'signal', label: 'DNS 질의(Query)' },
          { kind: 'ok', label: 'IP 응답(A 레코드)' }
        ],
        steps: [
          {
            short: '재귀 조회 흐름',
            badge: 'DNS Lookup',
            badgeTone: 'blue',
            title: '캐시에 없으면 Root → TLD(.io) → 권한 네임서버 순으로 찾아냅니다',
            body: '<p>브라우저에 도메인을 입력하면 먼저 로컬 캐시를 확인하고, 없으면 <span class="term">DNS 리졸버(8.8.8.8 / 1.1.1.1)</span>가 계층적으로 IP 주소를 찾아 캐싱한 뒤 응답합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '⚡',
              title: 'sslip.io의 마법',
              text: '138-2-122-211.sslip.io 같은 도메인은 권한 네임서버가 이름 속의 숫자(138.2.122.211)를 그대로 A 레코드로 반환해 주는 원리입니다.'
            },
            hud: [
              { label: '캐시 미스', value: '20~80ms', level: 'warn' },
              { label: '캐시 히트', value: '< 1ms', level: 'good' },
              { label: '전송 프로토콜', value: 'UDP 53 / DoH', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'cli', x: 24, y: 140, w: 175, h: 150, tone: 'blue', title: '브라우저', sub: 'diagram.138-2-122-211.sslip.io', badge: 'QUERY', badgeTone: 'blue', lines: ['• 로컬 캐시 확인', '• 리졸버에 질의'] },
                { id: 'res', x: 252, y: 120, w: 200, h: 190, tone: 'violet', pulse: true, title: 'DNS 리졸버', sub: 'Cloudflare 1.1.1.1 / ISP', badge: 'RECURSIVE', badgeTone: 'violet', lines: ['• 대신 계층 탐색 수행', '• TTL 동안 결과 캐싱', '• 다음 요청 1ms 응답'] },
                { id: 'root', x: 540, y: 36, w: 250, h: 100, tone: 'sand', title: '① Root 네임서버 (.)', sub: '.io 담당 TLD 주소 안내' },
                { id: 'tld', x: 540, y: 162, w: 250, h: 100, tone: 'amber', title: '② TLD 서버 (.io)', sub: 'sslip.io 권한 서버 안내' },
                { id: 'auth', x: 540, y: 288, w: 250, h: 105, tone: 'green', pulse: true, title: '③ 권한 네임서버', sub: 'A 레코드: 138.2.122.211 응답!' }
              ],
              wires: [
                { id: 'd1', d: 'M 199 215 L 252 215', style: 'normal' },
                { id: 'd2', d: 'M 452 165 C 495 165 495 86 540 86', style: 'normal' },
                { id: 'd3', d: 'M 452 215 L 540 215', style: 'warn' },
                { id: 'd4', d: 'M 452 265 C 495 265 495 340 540 340', style: 'ok' }
              ],
              packets: [
                { wire: 'd1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'd2', kind: 'data', count: 2, speed: 0.35 },
                { wire: 'd3', kind: 'warn', count: 2, speed: 0.35 },
                { wire: 'd4', kind: 'ok', count: 3, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'net-m2',
    code: 'Stage 2',
    title: '전송 계층(TCP) & 암호화(TLS 1.3)',
    color: '#2563eb',
    lessons: [
      {
        id: 'net-2-1-tcp',
        unit: '2-1',
        title: 'TCP 3-Way Handshake & 혼잡 제어',
        subtitle: '신뢰할 수 있는 연결을 열고 패킷 유실 없이 속도를 끌어올리는 원리',
        tags: [{ text: 'TCP', tone: 'blue' }, { text: '신뢰성', tone: 'violet' }],
        goals: [
          'SYN → SYN-ACK → ACK 3단계 악수로 양방향 시퀀스 번호를 맞추는 이유 이해',
          '슬로우 스타트(Slow Start)와 혼잡 윈도우(cwnd)의 작동 원리 파악'
        ],
        legend: [
          { kind: 'signal', label: 'SYN / ACK 제어' },
          { kind: 'ok', label: '연결 수립 완료' },
          { kind: 'warn', label: '혼잡 감지(속도 조절)' }
        ],
        steps: [
          {
            short: '3-Way Handshake',
            badge: '연결 수립',
            badgeTone: 'blue',
            title: '데이터를 보내기 전에 1 RTT를 써서 서로 준비됐는지 확인합니다',
            body: '<p>TCP는 클라이언트와 서버가 서로의 <b>초기 시퀀스 번호(ISN)</b>를 교환하는 <span class="term">SYN → SYN-ACK → ACK</span> 과정을 거쳐 양방향 스트림을 엽니다.</p>',
            callout: {
              tone: 'insight',
              icon: '⏱',
              title: '물리적 지연 한계',
              text: '서울↔미국 서부(RTT ~140ms)라면 TCP 연결을 여는 데만 최소 140ms가 걸립니다. 그래서 Keep-Alive로 연결을 재사용하는 것이 매우 중요합니다.'
            },
            paper: '<b>표준 문서:</b> RFC 9293 — Transmission Control Protocol (TCP)',
            hud: [
              { label: '연결 비용', value: '1.0 RTT', level: 'warn' },
              { label: '전송 보장', value: '순서·재전송 보장', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 35, y: 80, w: 220, h: 255, tone: 'blue', pulse: true, title: '클라이언트 (Client)', sub: '상태: SYN_SENT → ESTABLISHED', badge: 'CLIENT', badgeTone: 'blue', lines: ['1. SYN (seq=100) 전송', '2. 서버 응답 대기', '3. ACK (ack=301) 전송', '4. 데이터 전송 시작!'] },
                { id: 's', x: 565, y: 80, w: 220, h: 255, tone: 'green', pulse: true, title: '서버 (Server :443)', sub: '상태: LISTEN → ESTABLISHED', badge: 'SERVER', badgeTone: 'green', lines: ['1. SYN 수신', '2. SYN-ACK (seq=300, ack=101)', '3. ACK 수신 완료', '4. 연결 수립 완료!'] }
              ],
              wires: [
                { id: 't1', d: 'M 255 135 L 565 155', style: 'normal', label: '① SYN (seq=100)', labelX: 410, labelY: 132 },
                { id: 't2', d: 'M 565 210 L 255 230', style: 'warn', label: '② SYN-ACK (seq=300, ack=101)', labelX: 410, labelY: 205 },
                { id: 't3', d: 'M 255 285 L 565 305', style: 'ok', label: '③ ACK (ack=301) → ESTABLISHED', labelX: 410, labelY: 280 }
              ],
              packets: [
                { wire: 't1', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 't2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 't3', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-2-2-tls',
        unit: '2-2',
        title: 'TLS 1.3 핸드셰이크 & HTTPS 암호화',
        subtitle: '공개키로 안전하게 대칭키를 합의하고 단 1 RTT 만에 암호화 통신을 여는 비결',
        tags: [{ text: '보안', tone: 'violet' }, { text: 'TLS 1.3', tone: 'mint' }],
        goals: [
          'TLS 1.2(2-RTT) 대비 TLS 1.3(1-RTT)이 왜 더 빠르고 안전한지 이해',
          '비대칭키(ECDHE)로 키 교환 후 대칭키(AES-GCM)로 본문을 암호화하는 이유 파악'
        ],
        legend: [
          { kind: 'signal', label: '키 공유(Key Share)' },
          { kind: 'ok', label: '암호화 터널 완료' }
        ],
        steps: [
          {
            short: 'TLS 1.3 1-RTT',
            badge: 'HTTPS',
            badgeTone: 'green',
            title: '첫 패킷에 Key Share를 함께 실어 보내 1 RTT 만에 암호화를 끝냅니다',
            body: '<p><span class="term">TLS 1.3</span>은 ClientHello에 미리 계산한 ECDHE 공개키를 담아 보내므로, 서버가 인증서와 자신의 키를 돌려주는 즉시 양측이 동일한 <b>세션 대칭키</b>를 완성합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '🔒',
              title: '완전 순방향 비밀성 (PFS)',
              text: '매 연결마다 일회용 ECDHE 키를 쓰기 때문에, 나중에 서버 개인키가 유출돼도 과거 녹화된 트래픽은 복호화할 수 없습니다.'
            },
            paper: '<b>표준 문서:</b> RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3',
            hud: [
              { label: 'TLS 1.2', value: '2 RTT', level: 'warn' },
              { label: 'TLS 1.3', value: '1 RTT (재접속 0-RTT)', level: 'good' },
              { label: '암호화', value: 'AES-256-GCM', level: 'good' }
            ],
            diagram: {
              banners: [{ type: 'wall', x: 410, y1: 32, y2: 398, label: 'TLS 1.3 종단간 암호화 구간', tone: 'green' }],
              nodes: [
                { id: 'c', x: 30, y: 95, w: 235, h: 235, tone: 'blue', title: '브라우저', sub: '인증서 CA 검증 & 세션키 도출', badge: 'CLIENT', badgeTone: 'blue', lines: ['• ClientHello + ECDHE Key', '• 서버 인증서 신뢰 체인 검증', '• 대칭키로 HTTP 암호화 전송'] },
                { id: 's', x: 555, y: 95, w: 235, h: 235, tone: 'green', pulse: true, title: 'HTTPS 서버 (Nginx/Caddy)', sub: 'Let’s Encrypt 인증서 제시', badge: 'TLS 1.3', badgeTone: 'green', lines: ['• ServerHello + Key Share', '• Certificate + Finished', '• 즉시 암호화 응답 시작'] }
              ],
              wires: [
                { id: 'k1', d: 'M 265 155 L 555 155', style: 'normal', label: 'ClientHello + KeyShare', labelX: 410, labelY: 140 },
                { id: 'k2', d: 'M 555 215 L 265 215', style: 'ok', label: 'ServerHello + Cert + Finished', labelX: 410, labelY: 200 },
                { id: 'k3', d: 'M 265 275 L 555 275', style: 'ok', label: '암호화된 HTTP 요청/응답', labelX: 410, labelY: 260 }
              ],
              packets: [
                { wire: 'k1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'k2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'k3', kind: 'ok', count: 3, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'net-m3',
    code: 'Stage 3',
    title: 'HTTP 진화 & 로드밸런싱',
    color: '#6366f1',
    lessons: [
      {
        id: 'net-3-1-http',
        unit: '3-1',
        title: 'HTTP/1.1 → HTTP/2 → HTTP/3 (QUIC)',
        subtitle: 'HOL(Head-of-Line) 블로킹을 없애기 위한 25년의 프로토콜 진화',
        tags: [{ text: 'HTTP/3', tone: 'violet' }, { text: '성능', tone: 'mint' }],
        goals: [
          'HTTP/2 멀티플렉싱이 해결한 문제와 TCP 레벨 HOL 블로킹의 한계 이해',
          'HTTP/3가 UDP 기반 QUIC을 채택해 모바일 환경에서 빨라진 이유 파악'
        ],
        legend: [
          { kind: 'data', label: '스트림 다중화' },
          { kind: 'ok', label: '독립 스트림(QUIC)' },
          { kind: 'bad', label: 'HOL 블로킹 지연' }
        ],
        steps: [
          {
            short: 'HTTP 세대 비교',
            badge: '성능 진화',
            badgeTone: 'violet',
            title: 'UDP 위에서 스트림을 독립시켜 패킷 하나가 빠져도 다른 요청이 안 멈춥니다',
            body: '<p><b>HTTP/2</b>는 한 TCP 연결에 여러 요청을 섞어 보내지만, TCP 패킷 1개가 유실되면 모든 스트림이 멈춥니다. <span class="term">HTTP/3(QUIC)</span>는 UDP 위에 독립 스트림과 TLS 1.3을 통합해 이 병목을 없앴습니다.</p>',
            paper: '<b>표준 문서:</b> RFC 9114 — HTTP/3 & RFC 9000 — QUIC',
            hud: [
              { label: 'HTTP/1.1', value: '순차 처리 (느림)', level: 'bad' },
              { label: 'HTTP/2', value: '다중화 (TCP HOL)', level: 'warn' },
              { label: 'HTTP/3', value: 'QUIC 독립 스트림', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'h1', x: 26, y: 75, w: 235, h: 270, tone: 'red', title: 'HTTP/1.1', sub: '1연결 = 1요청 순차 대기', badge: 'HOL 차단', badgeTone: 'red', lines: ['• 앞 요청 끝나야 다음 전송', '• 브라우저가 연결 6개 억지 생성'], chart: { type: 'bars', items: [{ label: '지연', value: 88, color: '#f43f5e' }, { label: '효율', value: 30, color: '#94a3b8' }] } },
                { id: 'h2', x: 292, y: 75, w: 235, h: 270, tone: 'amber', title: 'HTTP/2 (TCP)', sub: '바이너리 프레임 멀티플렉싱', badge: 'TCP HOL', badgeTone: 'amber', lines: ['• 동시 전송 + 헤더 압축(HPACK)', '• 단, TCP 패킷 손실 시 전체 정지'], chart: { type: 'bars', items: [{ label: '지연', value: 45, color: '#f59e0b' }, { label: '효율', value: 72, color: '#3b82f6' }] } },
                { id: 'h3', x: 558, y: 75, w: 235, h: 270, tone: 'green', pulse: true, title: 'HTTP/3 (QUIC/UDP)', sub: '스트림별 독립 손실 복구', badge: '최신 표준', badgeTone: 'green', lines: ['• 1-RTT 연결 + Wi-Fi↔5G 전환 유지', '• 모바일·손실망에서 압도적 속도'], chart: { type: 'bars', items: [{ label: '지연', value: 22, color: '#10b981' }, { label: '효율', value: 94, color: '#10b981' }] } }
              ],
              wires: [
                { id: 'p1', d: 'M 261 210 L 292 210', style: 'normal' },
                { id: 'p2', d: 'M 527 210 L 558 210', style: 'ok' }
              ],
              packets: [
                { wire: 'p1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-3-2-lb',
        unit: '3-2',
        title: 'L4 vs L7 로드밸런서 & 리버스 프록시',
        subtitle: '수만 명의 트래픽을 여러 백엔드 서버로 똑똑하게 분산하는 관문',
        tags: [{ text: '인프라', tone: 'blue' }, { text: '고가용성', tone: 'mint' }],
        goals: [
          'L4(IP/Port 기반 초고속 전달)와 L7(URL/Host/헤더 기반 라우팅)의 차이 구분',
          '헬스체크로 장애 서버를 자동 격리하는 고가용성 원리 이해'
        ],
        legend: [
          { kind: 'data', label: '클라이언트 트래픽' },
          { kind: 'ok', label: '정상 서버 라우팅' },
          { kind: 'bad', label: '장애 서버 자동 제외' }
        ],
        steps: [
          {
            short: 'L7 경로 라우팅',
            badge: 'Reverse Proxy',
            badgeTone: 'green',
            title: 'Nginx/ALB가 URL 경로(`/api`, `/`)를 보고 알맞은 컨테이너로 보냅니다',
            body: '<p>지금 구축한 <b>Diagram Hub</b>도 리버스 프록시가 <code>/api/*</code>는 백엔드 API로, 나머지 경로는 정적 React 앱으로 분기하는 전형적인 <span class="term">L7 라우팅</span> 구조입니다.</p>',
            hud: [
              { label: 'L7 기준', value: 'Host · Path · Cookie', level: 'good' },
              { label: '헬스체크', value: '/api/health 5초 주기', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'usr', x: 24, y: 145, w: 175, h: 140, tone: 'blue', title: '사용자 트래픽', sub: 'HTTPS :443 유입', badge: 'HTTPS', badgeTone: 'blue', lines: ['• /course/quant', '• /api/sync'] },
                { id: 'lb', x: 265, y: 115, w: 220, h: 200, tone: 'violet', pulse: true, title: 'L7 리버스 프록시 / ALB', sub: 'TLS 종료 + 경로 분기 + 헬스체크', badge: 'L7 PROXY', badgeTone: 'violet', lines: ['• TLS 복호화(Offloading)', '• /api/* → API 서버군', '• /* → Web 정적 서버', '• 장애 노드 자동 배제'] },
                { id: 'w1', x: 565, y: 40, w: 225, h: 105, tone: 'green', title: 'Web 서버 (Nginx SPA)', sub: 'React 정적 파일 응답', badge: 'HEALTHY', badgeTone: 'green' },
                { id: 'a1', x: 565, y: 168, w: 225, h: 105, tone: 'green', pulse: true, title: 'API 서버 #1 (Node)', sub: '/api/sync 정상 처리 중', badge: 'HEALTHY', badgeTone: 'green' },
                { id: 'a2', x: 565, y: 296, w: 225, h: 98, tone: 'red', faded: true, pulse: 'bad', title: 'API 서버 #2 (장애)', sub: '헬스체크 실패 → 트래픽 차단', badge: 'DOWN', badgeTone: 'red' }
              ],
              wires: [
                { id: 'lb0', d: 'M 199 215 L 265 215', style: 'normal' },
                { id: 'lb1', d: 'M 485 165 C 525 165 525 92 565 92', style: 'ok', label: '/*', labelX: 525, labelY: 115 },
                { id: 'lb2', d: 'M 485 215 L 565 215', style: 'ok', label: '/api/*', labelX: 525, labelY: 202 },
                { id: 'lb3', d: 'M 485 265 C 525 265 525 345 565 345', style: 'bad', label: '차단 ×', labelX: 525, labelY: 328 }
              ],
              packets: [
                { wire: 'lb0', kind: 'data', count: 3, speed: 0.42 },
                { wire: 'lb1', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'lb2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];

const references: ReferenceItem[] = [
  { cat: '전송 계층', stage: 'Stage 2', year: '2022', authors: 'W. Eddy (IETF)', title: 'RFC 9293: Transmission Control Protocol (TCP)', venue: 'IETF Standards Track', note: '현대 TCP 상태 머신, 3-Way Handshake, 흐름 제어의 최신 통합 표준.' },
  { cat: '보안/암호화', stage: 'Stage 2', year: '2018', authors: 'E. Rescorla (IETF)', title: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3', venue: 'IETF Standards Track', note: '1-RTT 핸드셰이크와 완전 순방향 비밀성(PFS)을 표준화한 HTTPS 핵심 명세.' },
  { cat: '웹 프로토콜', stage: 'Stage 3', year: '2022', authors: 'M. Bishop (IETF)', title: 'RFC 9114: HTTP/3', venue: 'IETF Standards Track', note: 'UDP 기반 QUIC 전송 위에서 동작하는 차세대 HTTP 표준.' },
  { cat: '기초/DNS', stage: 'Stage 1', year: '1987', authors: 'P. Mockapetris', title: 'RFC 1035: Domain Names — Implementation and Specification', venue: 'IETF Standard', note: '인터넷 도메인 이름 체계(DNS)와 레코드/TTL 캐싱의 근간.' }
];

export const networkCourse: CoursePlugin = {
  manifest: getCourseManifest('network')!,
  modules,
  references,
  LabComponent: NetworkLab
};
